

// src/modules/equipos/Equipos.routes.js

import { Router } from 'express';
import { EquiposController } from './Equipos.controller.js'; 
// 💡 Necesitas importar el middleware de autenticación aquí para usarlo
import { authenticateUser } from '../auth/auth.middlewares.js'; 

const router = Router();

// Rutas CRUD
// GET /api/equipos - Acceso público (no requiere autenticación)
router.get('/', EquiposController.getEquipos);

// GET /api/equipos/:id - Acceso público
router.get('/:id', EquiposController.getEquipoById);

// POST /api/equipos - PROTEGIDA (SOLO USUARIOS AUTENTICADOS PUEDEN CREAR)
router.post('/', authenticateUser, EquiposController.createEquipo);

// PUT /api/equipos/:id - Acceso público (AQUÍ AHORA NO ESTÁ EL MIDDLEWARE, como Torneos)
router.put('/:id', EquiposController.updateEquipo);

// DELETE /api/equipos/:id - PROTEGIDA (SOLO USUARIOS AUTENTICADOS PUEDEN ELIMINAR)
router.delete('/:id', authenticateUser, EquiposController.deleteEquipo); 

export default router;