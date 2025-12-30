
// torneos.routes.js

import { Router } from 'express';
import * as TorneoController from './torneos.controller.js';
import { authenticateUser } from '../auth/auth.middlewares.js'; 

const router = Router();

// Rutas RESTful para /api/torneos
// Nota: Las acciones que modifican datos (POST, PUT, DELETE) deben ir autenticadas.

// POST /api/torneos - Crear uno nuevo
router.post('/', authenticateUser, TorneoController.createTorneo); 

// GET /api/torneos - Listar todos (No requiere autenticación, público)
router.get('/', TorneoController.getTorneos);        

// GET /api/torneos/:id - Obtener por ID (No requiere autenticación)
router.get('/:id', TorneoController.getTorneoById);  

// PUT /api/torneos/:id - Actualizar por ID (Requiere autenticación)
router.put('/:id', authenticateUser, TorneoController.updateTorneo);    

// DELETE /api/torneos/:id - Eliminar por ID (Requiere autenticación)
router.delete('/:id', authenticateUser, TorneoController.deleteTorneo);

export default router;