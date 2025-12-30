// src/modules/plays/plays.controller.js

import playsRepository from './plays.repository.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js';

/**
 * Guarda una jugada (POST /api/plays)
 */
const savePlay = async (req, res, next) => {
    try {
        const { playerName, playType, inning, hitLocation, hitType } = req.body;
        
        if (!playerName || !playType || !inning) {
            return next(new ErrorWithStatus(400, 'Datos de jugada incompletos. Se requieren Nombre, Tipo e Inning.'));
        }

        const newPlay = await playsRepository.addOne({
            playerName,
            playType,
            inning,
            hitLocation,
            hitType,
        });

        res.status(201).json({
            message: 'Jugada guardada con éxito',
            data: newPlay,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Obtiene las estadísticas consolidadas (GET /api/plays/stats)
 */
const getStats = async (req, res, next) => {
    try {
        const stats = await playsRepository.getAllStats();
        res.status(200).json(stats);
    } catch (error) {
        next(error);
    }
};

/**
 * Obtiene las estadísticas de un solo jugador (GET /api/plays/stats/:playerName)
 */
const getStatsByPlayer = async (req, res, next) => {
    try {
        const { playerName } = req.params;
        const stats = await playsRepository.getStatsByName(playerName);
        
        if (!stats) {
            return next(new ErrorWithStatus(404, `Estadísticas no encontradas para el jugador: ${playerName}`));
        }
        
        res.status(200).json(stats); 
    } catch (error) {
        next(error);
    }
};

/**
 * Elimina una jugada (DELETE /api/plays/:id)
 */
const removePlay = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedPlay = await playsRepository.removeOne(id);
        res.status(200).json({
            message: `Jugada con ID ${id} eliminada con éxito`,
            data: deletedPlay,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Actualiza una jugada (PUT /api/plays/:id)
 */
const updatePlay = async (req, res, next) => {
    try {
        const { id } = req.params;
        const payload = req.body;

        const updatedPlay = await playsRepository.updateOne(id, payload);
        
        res.status(200).json({
            message: `Jugada con ID ${id} actualizada con éxito`,
            data: updatedPlay,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * Obtiene una jugada por ID (GET /api/plays/:id)
 */
const getPlayById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const play = await playsRepository.getOne(id);

        if (!play) {
            return next(new ErrorWithStatus(404, `Jugada con ID ${id} no encontrada.`));
        }

        res.status(200).json(play);
    } catch (error) {
        next(error);
    }
};


export const playsController = { 
    savePlay, 
    getStats, 
    getStatsByPlayer, 
    removePlay, 
    updatePlay, 
    getPlayById // Exportamos todas las funciones
};