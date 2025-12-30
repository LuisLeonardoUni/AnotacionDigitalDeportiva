import db from './src/db/index.js'; 
import express from 'express';
import cors from 'cors';
import contactsRouter from './src/modules/contacts/contacts.routes.js';
import { ZodError } from 'zod'; 
import { ErrorWithStatus } from './src/utils/errorTypes.js';
import { DatabaseError } from 'pg';
import usersRouter from './src/modules/users/users.routes.js';
import jwt from 'jsonwebtoken'; 
import cookieParser from 'cookie-parser';
import { authenticateUser } from './src/modules/auth/auth.middlewares.js'; 
import authRouter from './src/modules/auth/auth.routes.js';
// ⚠️ IMPORTACIONES DE RUTAS ADICIONALES (Asegúrate de que existan)
import torneosRoutes from './src/modules/torneos/torneos.routes.js'; 
import playsRouter from './src/modules/plays/plays.routes.js';
import equiposRouter from './src/modules/equipos/Equipos.routes.js'; 
import jugadoresRouter from './src/modules/jugadores/Jugadores.routes.js'; 
import partidosRouter from './src/modules/partidos/partidos.routes.js'; 


const app = express();

// ---------------------------
// 🛑 MIDDLEWARE GENERAL
// ---------------------------
const corsOptions = {
    // CRÍTICO: Permitir solo tu frontend
    origin: 'http://localhost:4321', 
    // Asegura que todos los métodos necesarios (incluyendo OPTIONS y PATCH para verificación/edición) estén permitidos
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'], 
    // ESENCIAL: Necesario para que el frontend de Astro pueda enviar y recibir cookies (sesión/JWT)
    credentials: true, 
};

app.use(cors(corsOptions));
// ✅ Esencial para leer req.body como JSON (necesario para login y registro)
app.use(express.json());
// Middleware para leer cookies
app.use(cookieParser());

// ---------------------------
// 🎯 MONTAJE DE RUTAS
// ---------------------------
app.get('/', (req, res) => {
    res.json({ message: 'Servidor Express de ESDEPORTES.NET funcionando.' });
});

// Rutas sin protección (o con autenticación interna)
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter); // Incluye POST (Registro) y PATCH (Verificación)
app.use('/api/torneos', torneosRoutes);
app.use('/api/plays', playsRouter); 
app.use('/api/equipos', equiposRouter);
app.use('/api/jugadores', jugadoresRouter);

// Rutas protegidas (con authenticateUser)
app.use('/api/contacts', authenticateUser, contactsRouter);
app.use('/api/partidos', authenticateUser, partidosRouter);

// Rutas anidadas
app.use('/api/torneos/:torneoId/equipos', equiposRouter);
app.use('/api/equipos/:equipoId/jugadores', jugadoresRouter);


// -----------------------------------------------------------------
// Middleware para el manejo de errores (FINAL y ÚNICO)
// -----------------------------------------------------------------
app.use((err, req, res, _next) => {
    // Paso 1: Loguear el error completo para diagnóstico
    console.error('--- ERROR DETALLADO DEL SERVIDOR ---');
    console.error(err); 
    console.error('------------------------------------');

    // Paso 2: Manejo de errores de Zod (Validación de esquema)
    if (err instanceof ZodError) {
        const messages = err.issues.map((zodError) => `Campo ${zodError.path.join('.')}: ${zodError.message}`);
        const message = messages.join(', ');
        return res.status(400).json({ error: 'Datos de entrada inválidos.', details: message });
    }

    // Paso 3: Manejo de errores de negocio con estado personalizado (404, 403, etc.)
    if (err instanceof ErrorWithStatus) {
        return res.status(err.status).json({ error: err.message });
    }

    // Paso 4: Manejo de errores de Base de Datos (PostgreSQL)
    if (err instanceof DatabaseError) {
        // 22P02: error de tipo de dato (ej. ID no numérico)
        if (err.code === '22P02') {
            return res.status(400).json({ error: 'Error de formato de datos (ID o valor incorrecto).' });
        }
        // 23505: Violación de unicidad (ej. email ya existe)
        if (err.code === '23505') {
            return res
              .status(400)
              .json({ error: 'El registro ya existe. Revise el correo electrónico o clave única.' });
        }
    }

    // Paso 5: Manejo de errores de JWT (Autenticación)
    if (err instanceof jwt.TokenExpiredError) { 
        return res.status(401).json({ error: 'La sesión o el token ha expirado.' });
    }
    if (err.name === 'JsonWebTokenError') {
        return res.status(401).json({ error: 'Token de autenticación inválido.' });
    }

    // Paso 6: Error Genérico 500 (Cualquier otro fallo no capturado)
    res.status(500).json({ error: 'HUBO UN ERROR DE SERVIDOR INESPERADO' });
});


// -----------------------------------------------------------------
// Prueba de Conexión a PostgreSQL (Se mantiene al final)
// -----------------------------------------------------------------
console.log('--- Iniciando prueba de conexión a la base de datos ---');

db.query('SELECT NOW()')
    .then(res => console.log('✅✅✅✅✅✅✅ ESTA CONECTADO A LA BASE DE DATOS EXITOSAMENTE. Hora actual del servidor DB:', res.rows[0].now))
    .catch(err => {
        console.error('❌ ERROR CRÍTICO: Fallo en la conexión a la DB.');
        console.error('Detalles del error:', err.message);
    });


export default app;