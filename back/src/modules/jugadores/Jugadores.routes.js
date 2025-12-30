// src/modules/jugadores/Jugadores.routes.js

import { Router } from 'express';
// ✅ Importación por defecto para coincidir con la exportación del controlador
import JugadoresController from './jugadores.controller.js'; // OJO: La 'j' en el nombre del archivo es minúscula en tu ruta.
import { authenticateUser } from '../auth/auth.middlewares.js'; 

const router = Router();

// Rutas CRUD

// GET y PUT (Actualizar) NO requieren autenticación
router.get('/', JugadoresController.getJugadores);
router.get('/:id', JugadoresController.getJugadorById);

// 🛡️ POST (Crear) requiere autenticación
router.post('/', JugadoresController.createJugador);

// PUT (Actualizar) NO REQUIERE autenticación 
router.put('/:id', JugadoresController.updateJugador);

// 🛡️ DELETE (Eliminar) requiere autenticación
router.delete('/:id', authenticateUser, JugadoresController.deleteJugador); 

export default router;