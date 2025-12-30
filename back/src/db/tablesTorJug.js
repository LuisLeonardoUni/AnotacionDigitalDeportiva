// [ARCHIVO]: tablesTorJug.js (COMPLETO)

import db from './index.js'; // Asumiendo que esta es su conexión a PostgreSQL

// ------------------- DEFINICIÓN DE TABLAS PRINCIPALES -------------------

const createUsersTable = async () => {
  await db.query(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      verify_email BOOLEAN DEFAULT false
    )
  `);
  console.log('Tabla de USUARIOS creada');
};

const createTorneosTable = async () => {
  await db.query(`
    CREATE TABLE torneos (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      nombre TEXT NOT NULL,
      fecha_inicio DATE NOT NULL,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Tabla de TORNEOS creada con clave foránea de USUARIO.');
};

const createEquiposTable = async () => {
  await db.query(`
    CREATE TABLE equipos (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      torneo_id UUID REFERENCES torneos(id) ON DELETE CASCADE,
      nombre TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Tabla de EQUIPOS creada');
};

const createJugadoresTable = async () => {
  await db.query(`
    CREATE TABLE jugadores (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      equipo_id UUID REFERENCES equipos(id) ON DELETE CASCADE,
      nombre_apellido TEXT NOT NULL,
      cedula TEXT UNIQUE NOT NULL, 
      fecha_nacimiento DATE NOT NULL,
      categoria TEXT NOT NULL CHECK (categoria IN ('bola lenta', 'modificado', 'fueteado')),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Tabla de JUGADORES creada');
};

const createAlineacionesTable = async () => {
    await db.query(`
        CREATE TABLE alineaciones (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            partido_id UUID NOT NULL, 
            jugador_id UUID REFERENCES jugadores(id) ON DELETE CASCADE,
            posicion TEXT NOT NULL, 
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
            UNIQUE (partido_id, jugador_id) 
        )
    `);
    console.log('Tabla de ALINEACIONES creada');
};


// ----------------- Funciones de Gestión -----------------

const deleteAllTables = async () => {
  // Eliminamos con CASCADE para asegurar la limpieza de todas las dependencias
  await db.query('DROP TABLE IF EXISTS alineaciones CASCADE');
  await db.query('DROP TABLE IF EXISTS jugadores CASCADE');
  await db.query('DROP TABLE IF EXISTS equipos CASCADE');
  await db.query('DROP TABLE IF EXISTS torneos CASCADE');
  await db.query('DROP TABLE IF EXISTS users CASCADE'); // Eliminar users al final
  
  console.log('Tablas antiguas eliminadas (si existían).');
};

const createAllTables = async () => {
  await deleteAllTables();
  
  // 🔑 ORDEN CRÍTICO: users DEBE ir primero que torneos.
  await createUsersTable(); 
  await createTorneosTable(); 
  
  await createEquiposTable();
  await createJugadoresTable();
  await createAlineacionesTable(); 
  
  console.log('Todas las tablas del gestor de torneos han sido creadas correctamente.');
  process.exit();
};

createAllTables();