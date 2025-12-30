// src/modules/plays/plays.repository.js

import db from '../../db/index.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js';

// Función para agregar una nueva jugada
const addOne = async (payload) => {
  try {
    const { playerName, playType, inning, hitLocation, hitType } = payload;
    const hitLocationString = hitLocation ? JSON.stringify(hitLocation) : null; 
    const query = `INSERT INTO jugadas (playerName, playType, inning, hitLocation, hitType) VALUES ($1, $2, $3, $4::TEXT, $5) RETURNING *;`;
    const values = [playerName, playType, inning, hitLocationString, hitType];
    const response = await db.query(query, values);
    return response.rows[0];
  } catch (error) {
    console.error('Error al agregar jugada a la base de datos:', error);
    throw new ErrorWithStatus(500, 'Error al guardar la jugada.');
  }
};

// Función para obtener las estadísticas consolidadas (TODOS LOS JUGADORES)
const getAllStats = async () => {
    try {
        // Consulta en una sola línea (segura contra error 42601)
        const query = `SELECT playername, COUNT(*) AS total_plays, COUNT(CASE WHEN playType = 'hit' THEN 1 END) AS hit, COUNT(CASE WHEN playType = 'dobe' THEN 1 END) AS dobe, COUNT(CASE WHEN playType = 'triple' THEN 1 END) AS triple, COUNT(CASE WHEN playType = 'hr' THEN 1 END) AS hr, COUNT(CASE WHEN playType = 'JugadaSeleccion' THEN 1 END) AS jugada_seleccion, COUNT(CASE WHEN playType = 'infield_hit' THEN 1 END) AS infield_hit, COUNT(CASE WHEN playType = 'error' THEN 1 END) AS error, COUNT(CASE WHEN playType = 'otro' THEN 1 END) AS otro, COUNT(CASE WHEN playType = 'walk' THEN 1 END) AS walk, COUNT(CASE WHEN playType = 'foulstrikeout' THEN 1 END) AS foulstrikeout, COUNT(CASE WHEN playType = 'strikeout' THEN 1 END) AS strikeout, COUNT(CASE WHEN playType = 'out' THEN 1 END) AS out, COUNT(CASE WHEN hitType = 'rolin' THEN 1 END) AS rolin, COUNT(CASE WHEN hitType = 'linea' THEN 1 END) AS linea, COUNT(CASE WHEN hitType = 'fly' THEN 1 END) AS fly FROM jugadas GROUP BY playername ORDER BY playername;`;
        
        const response = await db.query(query);
        const stats = {};
        response.rows.forEach(row => {
            const { playername, ...rest } = row; 
            stats[playername] = rest;
        });
        return stats;
    } catch (error) {
        console.error('Error al obtener todas las estadísticas:', error); 
        throw new ErrorWithStatus(500, 'Error al obtener las estadísticas.');
    }
};

// Función para obtener las estadísticas de un jugador por nombre
const getStatsByName = async (playerName) => {
    try {
        // Consulta multi-línea (agregando la sintaxis del WHERE)
        const query = `
            SELECT 
                playername,
                COUNT(*) AS total_plays,
                COUNT(CASE WHEN playType = 'hit' THEN 1 END) AS hit,
                COUNT(CASE WHEN playType = 'dobe' THEN 1 END) AS dobe,
                COUNT(CASE WHEN playType = 'triple' THEN 1 END) AS triple,
                COUNT(CASE WHEN playType = 'hr' THEN 1 END) AS hr,
                COUNT(CASE WHEN playType = 'JugadaSeleccion' THEN 1 END) AS jugada_seleccion,
                COUNT(CASE WHEN playType = 'infield_hit' THEN 1 END) AS infield_hit,
                COUNT(CASE WHEN playType = 'error' THEN 1 END) AS error,
                COUNT(CASE WHEN playType = 'otro' THEN 1 END) AS otro,
                COUNT(CASE WHEN playType = 'walk' THEN 1 END) AS walk,
                COUNT(CASE WHEN playType = 'foulstrikeout' THEN 1 END) AS foulstrikeout,
                COUNT(CASE WHEN playType = 'strikeout' THEN 1 END) AS strikeout,
                COUNT(CASE WHEN playType = 'out' THEN 1 END) AS out,
                COUNT(CASE WHEN hitType = 'rolin' THEN 1 END) AS rolin,
                COUNT(CASE WHEN hitType = 'linea' THEN 1 END) AS linea,
                COUNT(CASE WHEN hitType = 'fly' THEN 1 END) AS fly 
            FROM jugadas
            WHERE playername = $1 
            GROUP BY playername;
        `;
        const response = await db.query(query, [playerName]);
        
        return response.rows.length > 0 ? response.rows[0] : null;
        
    } catch (error) {
        console.error('Error al obtener las estadísticas del jugador por nombre:', error); 
        throw new ErrorWithStatus(500, 'Error al obtener las estadísticas del jugador.');
    }
};

// Función para eliminar una jugada
const removeOne = async (id) => {
  try {
    const query = `DELETE FROM jugadas WHERE id = $1 RETURNING *;`;
    const response = await db.query(query, [id]);
    
    if (response.rowCount === 0) {
      throw new ErrorWithStatus(404, `Jugada con ID ${id} no encontrada.`);
    }

    return response.rows[0]; 
  } catch (error) {
    if (error instanceof ErrorWithStatus) throw error;
    console.error('Error al eliminar jugada de la base de datos:', error);
    throw new ErrorWithStatus(500, 'Error al eliminar la jugada.');
  }
};

// 🛑 AÑADIDO: Función para actualizar una jugada
const updateOne = async (id, payload) => {
    try {
        const { playerName, playType, inning, hitLocation, hitType } = payload;
        const hitLocationString = hitLocation ? JSON.stringify(hitLocation) : null; 
        
        const query = `
            UPDATE jugadas
            SET 
                playerName = COALESCE($1, playerName),
                playType = COALESCE($2, playType),
                inning = COALESCE($3, inning),
                hitLocation = COALESCE($4::TEXT, hitLocation),
                hitType = COALESCE($5, hitType)
            WHERE id = $6
            RETURNING *;
        `;
        // Usamos COALESCE para solo actualizar los campos que se envían en el payload, manteniendo los existentes si son nulos.
        const values = [
            playerName || null, // Si es undefined/vacío, pasa null
            playType || null,
            inning || null,
            hitLocationString || null,
            hitType || null,
            id,
        ];

        const response = await db.query(query, values);
        
        if (response.rowCount === 0) {
            throw new ErrorWithStatus(404, `Jugada con ID ${id} no encontrada para actualizar.`);
        }
        
        return response.rows[0];
    } catch (error) {
        if (error instanceof ErrorWithStatus) throw error;
        console.error('Error al actualizar jugada:', error);
        throw new ErrorWithStatus(500, 'Error al actualizar la jugada.');
    }
};

// 🛑 AÑADIDO: Función para obtener una jugada por ID
const getOne = async (id) => {
    try {
        const query = 'SELECT * FROM jugadas WHERE id = $1;';
        const response = await db.query(query, [id]);
        return response.rows[0] || null;
    } catch (error) {
        console.error('Error al obtener jugada por ID:', error);
        throw new ErrorWithStatus(500, 'Error al obtener la jugada.');
    }
};


// Exportamos todas las funciones (CRUD y estadísticas)
const playsRepository = { addOne, getAllStats, getStatsByName, removeOne, updateOne, getOne }; 
export default playsRepository;