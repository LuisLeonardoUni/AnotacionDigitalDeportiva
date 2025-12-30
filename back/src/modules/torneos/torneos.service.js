// [ARCHIVO]: torneos.service.js

import * as TorneoRepository from './torneos.repository.js';
import { TorneoCreateSchema, TorneoUpdateSchema, TorneoIdSchema } from './torneos.zod.js';
import { z } from 'zod'; 
import { ErrorWithStatus } from '../../utils/errorTypes.js'; 
import db from '../../db/index.js'; // Ajusta esta ruta a tu conexión de base de datos

// --- Funciones auxiliares para la anidación (Eager Loading) ---

// Obtiene jugadores por equipo
const getJugadoresByEquipoId = async (equipoId) => {
    const result = await db.query(
        `SELECT 
            id, 
            nombre_apellido, 
            cedula 
        FROM jugadores 
        WHERE equipo_id = $1`, 
        [equipoId]
    );
    return result.rows;
}

// Obtiene equipos por torneo y les adjunta sus jugadores
const getEquiposByTorneoId = async (torneoId) => {
    const { rows: equipos } = await db.query(
        'SELECT id, nombre, torneo_id FROM equipos WHERE torneo_id = $1', 
        [torneoId]
    );

    const equiposConJugadores = await Promise.all(equipos.map(async (equipo) => {
        const jugadores = await getJugadoresByEquipoId(equipo.id);
        
        return {
            ...equipo,
            jugadores: jugadores, 
        };
    }));
    
    return equiposConJugadores;
}

// --- Lógica Principal del Service ---

const TorneoService = {
    
    getAllTorneos: async () => {
        const torneos = await TorneoRepository.findAll();
        
        if (torneos.length === 0) {
            return [];
        }
        
        const torneosCompletos = await Promise.all(torneos.map(async (torneo) => {
            const equiposConJugadores = await getEquiposByTorneoId(torneo.id);
            
            return {
                ...torneo,
                equipos: equiposConJugadores,
            };
        }));

        return torneosCompletos;
    },

    getTorneoById: async (id) => {
        TorneoIdSchema.parse(id);
        const torneo = await TorneoRepository.findById(id);

        if (!torneo) {
            return null; 
        }
        
        return torneo; 
    },

    // Función de Creación (Recibe y pasa el objeto COMPLETO, incluyendo user_id)
    createNewTorneo: async (data) => {
        // La validación de Zod ocurre aquí.
        const validatedData = TorneoCreateSchema.parse(data); 
        
        // ... (Tu lógica de validación de fecha si existe) ...

        // Pasa el objeto validado (que debe incluir user_id) al Repository.
        return TorneoRepository.create(validatedData);
    },

    updateExistingTorneo: async (id, data) => {
        TorneoIdSchema.parse(id);
        const validatedData = TorneoUpdateSchema.parse(data);
        
        // ... (Tu lógica de validación de fecha para actualización) ...

        const torneoActualizado = await TorneoRepository.update(id, validatedData);

        if (!torneoActualizado) {
            throw new ErrorWithStatus('Torneo no encontrado para actualizar.', 404);
        }

        return torneoActualizado;
    },

    deleteTorneo: async (id) => {
        TorneoIdSchema.parse(id);
        const torneoEliminado = await TorneoRepository.remove(id);
        
        if (!torneoEliminado) {
            throw new ErrorWithStatus('Torneo no encontrado para eliminar.', 404);
        }
        
        return torneoEliminado;
    }
};

export default TorneoService;