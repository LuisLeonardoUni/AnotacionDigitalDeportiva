// src/modules/partidos/partidos.routes.js
import { Router } from 'express';
import * as PartidoController from './partidos.controller.js';
// Asumo que quieres proteger estas rutas como las de 'contacts'
import { authenticateUser } from '../auth/auth.middlewares.js'; 

const router = Router();

// Todas las rutas de Partidos están protegidas por autenticación
router.use(authenticateUser);

// Rutas RESTful para /api/partidos
router.get('/', PartidoController.getPartidos);        // Listar todos (con filtro opcional)
router.post('/', PartidoController.createPartido);      // Crear uno nuevo
router.get('/:id', PartidoController.getPartidoById);  // Obtener por ID
router.put('/:id', PartidoController.updatePartido);    // Actualizar por ID
router.delete('/:id', PartidoController.deletePartido); // Eliminar por ID

export default router;