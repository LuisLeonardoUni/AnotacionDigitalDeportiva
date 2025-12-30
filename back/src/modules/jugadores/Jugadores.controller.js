// src/modules/jugadores/jugadores.controller.js

import jugadorService from './jugadores.service.js'; 
import { ErrorWithStatus } from '../../utils/errorTypes.js';
import { z } from 'zod'; // No usada en este fragmento, pero se mantiene.

// POST /api/jugadores
const createJugador = async (req, res, next) => {
    try {
        const nuevoJugador = await jugadorService.createNewJugador(req.body); 
        
        res.status(201).json({
            message: 'Jugador creado con éxito ✅',
            data: nuevoJugador 
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/jugadores
const getJugadores = async (req, res, next) => {
    try {
        const jugadores = await jugadorService.getAllJugadores();
        res.status(200).json(jugadores);
    } catch (error) {
        next(error);
    }
};

// GET /api/jugadores/:id
const getJugadorById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const jugador = await jugadorService.getJugadorById(id);
        res.status(200).json(jugador);
    } catch (error) {
        next(error);
    }
};

// PUT /api/jugadores/:id
const updateJugador = async (req, res, next) => {
    try {
        const { id } = req.params;
        const jugadorActualizado = await jugadorService.updateExistingJugador(id, req.body);
        
        res.status(200).json({
            message: 'Jugador actualizado con éxito ✅',
            data: jugadorActualizado
        });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/jugadores/:id
const deleteJugador = async (req, res, next) => {
    try {
        const { id } = req.params;
        const jugadorEliminado = await jugadorService.deleteJugador(id);

        res.status(200).json({
            message: 'Jugador eliminado con éxito ✅',
            data: jugadorEliminado
        });
    } catch (error) {
        next(error);
    }
};
const jugadoresController = { 
    createJugador, 
    getJugadores, 
    getJugadorById,
    updateJugador, 
    deleteJugador
};

// ✅ CORRECCIÓN: Exportar el objeto definido con el nombre correcto.
export default jugadoresController;