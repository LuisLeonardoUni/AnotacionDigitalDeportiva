// src/modules/plays/plays.routes.js

import { Router } from 'express';
import { playsController } from './plays.controller.js'; 

const router = Router();

// Rutas GET
router.get('/stats', playsController.getStats); 
router.get('/stats/:playerName', playsController.getStatsByPlayer); 
router.get('/:id', playsController.getPlayById); // 🛑 Nueva: Obtener una jugada por ID

// Ruta POST
router.post('/', playsController.savePlay);

// Rutas de modificación (usando :id)
router.put('/:id', playsController.updatePlay); // 🛑 Nueva: Actualizar por ID
router.delete('/:id', playsController.removePlay); // ✅ Habilitada: Eliminar por ID

export default router;