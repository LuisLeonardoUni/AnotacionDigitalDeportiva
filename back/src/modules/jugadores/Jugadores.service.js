// src/modules/jugadores/jugadores.service.js

import jugadoresRepository from './jugadores.repository.js';
import { createJugadorSchema, updateJugadorSchema, idJugadorSchema } from './jugadores.zod.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js';

// Función auxiliar para manejar la validación de ID
const validateUUID = (id) => {
    try {
        idJugadorSchema.parse({ id }); 
        return true;
    } catch (error) {
        // ZodError es capturado por el middleware global (o debería serlo)
        throw new ErrorWithStatus(400, 'ID del jugador inválido o UUID incorrecto.');
    }
};

const createNewJugador = async (payload) => {
    // 1. Validar los datos con Zod
    const validatedData = createJugadorSchema.parse(payload);
    
    // 2. Llamar al repositorio
    const nuevoJugador = await jugadoresRepository.addOne(validatedData);
    return nuevoJugador;
};

const getAllJugadores = async () => {
    return await jugadoresRepository.getAll();
};

const getJugadorById = async (id) => {
    // 1. Validar ID
    validateUUID(id);
    
    // 2. Llamar al repositorio
    const jugador = await jugadoresRepository.getOne(id);
    if (!jugador) {
        throw new ErrorWithStatus(404, 'Jugador no encontrado.');
    }
    return jugador;
};

const updateExistingJugador = async (id, payload) => {
    // 1. Validar ID
    validateUUID(id);
    
    // 2. Validar los datos del cuerpo con Zod (partial)
    const validatedData = updateJugadorSchema.parse(payload);
    
    // 3. Llamar al repositorio
    const jugadorActualizado = await jugadoresRepository.updateOne(id, validatedData);
    
    return jugadorActualizado;
};

const deleteJugador = async (id) => {
    // 1. Validar ID
    validateUUID(id);
    
    // 2. Llamar al repositorio
    const jugadorEliminado = await jugadoresRepository.removeOne(id);
    
    return jugadorEliminado;
};

const jugadorService = {
    createNewJugador,
    getAllJugadores,
    getJugadorById,
    updateExistingJugador,
    deleteJugador,
};

export default jugadorService;