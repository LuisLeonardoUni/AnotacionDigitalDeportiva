// [ARCHIVO]: src/modules/torneos/torneos.routes.js (EJEMPLO - Asegúrate de adaptarlo)

import express from 'express';
import { authenticateUser } from '../auth/auth.middlewares.js';
import torneosRepository from './torneos.repository.js'; 
import * as torneosController from './torneos.controller.js'; // Importa todas las funciones del controller
// import { createTorneoSchema } from './torneos.schemas.js'; // Si usas validación

const torneosRouter = express.Router();

// ---------------------------------------------
// POST /api/torneos (Crear Torneo)
// ---------------------------------------------
torneosRouter.post('/', authenticateUser, async (req, res, next) => {
    try {
        const userId = req.user.id; 
        
        // Extraer todos los campos necesarios del body
        const { nombre, fecha_inicio, categoria } = req.body;
        
        // 🚨 CRÍTICO: Construir el objeto de datos con el user_id
        const data = { nombre, fecha_inicio, categoria, user_id: userId };
        
        // Opcional: Validar aquí con Zod, si lo tienes.

        const nuevoTorneo = await torneosRepository.create(data);
        
        res.status(201).json(nuevoTorneo); // 201 Created
    } catch (error) {
        next(error);
    }
});

// ---------------------------------------------
// RUTAS PROTEGIDAS CON CONTROLLER
// ---------------------------------------------
torneosRouter.get('/', authenticateUser, torneosController.getTorneos);
torneosRouter.get('/:id', authenticateUser, torneosController.getTorneoById);
torneosRouter.put('/:id', authenticateUser, torneosController.updateTorneo);
torneosRouter.delete('/:id', authenticateUser, torneosController.deleteTorneo);


export default torneosRouter;