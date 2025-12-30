// src/modules/equipos/Equipos.controller.js

import EquiposRepository from './Equipos.repository.js'; 
import { ErrorWithStatus } from '../../utils/errorTypes.js';

// --- Funciones de Manejo de Peticiones ---

// POST /api/equipos
const createEquipo = async (req, res, next) => {
    try {
        const { nombre, torneo_id } = req.body;
        
        // ✅ VALIDACIÓN: Asegurar que se envíen los campos NOT NULL
        if (!nombre || !torneo_id) {
            return next(new ErrorWithStatus(400, 'Datos de equipo incompletos. Se requieren nombre y torneo_id.'));
        }

        const nuevoEquipo = await EquiposRepository.addOne({ nombre, torneo_id }); 
        
        res.status(201).json({
            message: 'Equipo creado con éxito ✅',
            data: nuevoEquipo 
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/equipos
const getEquipos = async (req, res, next) => {
    try {
        const equipos = await EquiposRepository.getAll();
        res.status(200).json(equipos);
    } catch (error) {
        next(error);
    }
};

// GET /api/equipos/:id
const getEquipoById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const equipo = await EquiposRepository.getOne(id);

        if (!equipo) {
            return next(new ErrorWithStatus(404, `Equipo con ID ${id} no encontrado.`));
        }

        res.status(200).json(equipo);
    } catch (error) {
        next(error);
    }
};

// PUT /api/equipos/:id
const updateEquipo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const payload = req.body;

        const equipoActualizado = await EquiposRepository.updateOne(id, payload);
        
        res.status(200).json({
            message: 'Equipo actualizado con éxito ✅',
            data: equipoActualizado
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/equipos/:id
const deleteEquipo = async (req, res, next) => {
    try {
        const { id } = req.params;
        const equipoEliminado = await EquiposRepository.removeOne(id);

        res.status(200).json({
            message: 'Equipo eliminado con éxito ✅',
            data: equipoEliminado
        });
    } catch (error) {
        next(error);
    }
};





export const EquiposController = { 
    createEquipo, 
    getEquipos, 
    getEquipoById,
    updateEquipo, 
    deleteEquipo
};