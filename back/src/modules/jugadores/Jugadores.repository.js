// src/modules/jugadores/jugadores.repository.js (CORREGIDO)

import db from '../../db/index.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js';

// --- Funciones CRUD ---

// Crea un nuevo jugador (CREATE)
const addOne = async (payload) => {
    try {
        // ✅ CORREGIDO: Extracción de todos los campos según el esquema Zod
        const { nombre_apellido, equipo_id, cedula, fecha_nacimiento, categoria } = payload; 
        
        // ✅ CORREGIDO: Inserción de todos los campos
        const query = `INSERT INTO jugadores (nombre_apellido, equipo_id, cedula, fecha_nacimiento, categoria) 
                       VALUES ($1, $2, $3, $4, $5) RETURNING *;`;
        const values = [nombre_apellido, equipo_id, cedula, fecha_nacimiento, categoria];

        const response = await db.query(query, values);
        return response.rows[0];
    } catch (error) {
        console.error('Error al agregar jugador a la base de datos:', error);
        // El mensaje de error es adecuado para la clave foránea
        throw new ErrorWithStatus(500, 'Error al guardar el jugador. Verifique el ID del equipo.');
    }
};

// Obtiene todos los jugadores (READ ALL)
const getAll = async () => {
    try {
        // ✅ CORREGIDO: Usamos nombre_apellido para ordenar
        const query = 'SELECT * FROM jugadores ORDER BY nombre_apellido;';
        const response = await db.query(query);
        return response.rows;
    } catch (error) {
        console.error('Error al obtener todos los jugadores:', error);
        throw new ErrorWithStatus(500, 'Error al obtener la lista de jugadores.');
    }
};

// Obtiene un jugador por ID (READ ONE)
const getOne = async (id) => {
    try {
        const query = 'SELECT * FROM jugadores WHERE id = $1;';
        const response = await db.query(query, [id]);
        return response.rows[0] || null;
    } catch (error) {
        console.error('Error al obtener jugador por ID:', error);
        throw new ErrorWithStatus(500, 'Error al obtener el jugador.');
    }
};

// Actualiza un jugador (UPDATE)
const updateOne = async (id, payload) => {
    try {
        // ✅ CORREGIDO: Extracción de los campos que pueden actualizarse (sin equipo_id)
        const { nombre_apellido, cedula, fecha_nacimiento, categoria } = payload;
        
        // ✅ CORREGIDO: Query para actualizar todos los campos relevantes
        const query = `
            UPDATE jugadores
            SET 
                nombre_apellido = COALESCE($1, nombre_apellido),
                cedula = COALESCE($2, cedula),
                fecha_nacimiento = COALESCE($3, fecha_nacimiento),
                categoria = COALESCE($4, categoria)
            WHERE id = $5
            RETURNING *;
        `;
        const values = [
            nombre_apellido || null, 
            cedula || null, 
            fecha_nacimiento || null,
            categoria || null,
            id,
        ];

        const response = await db.query(query, values);
        
        if (response.rowCount === 0) {
            throw new ErrorWithStatus(404, `Jugador con ID ${id} no encontrado para actualizar.`);
        }
        
        return response.rows[0];
    } catch (error) {
        if (error instanceof ErrorWithStatus) throw error;
        console.error('Error al actualizar jugador:', error);
        throw new ErrorWithStatus(500, 'Error al actualizar el jugador.');
    }
};

// Elimina un jugador (DELETE)
const removeOne = async (id) => {
    try {
        const query = `DELETE FROM jugadores WHERE id = $1 RETURNING *;`;
        const response = await db.query(query, [id]);
        
        if (response.rowCount === 0) {
            throw new ErrorWithStatus(404, `Jugador con ID ${id} no encontrado para eliminar.`);
        }

        return response.rows[0]; 
    } catch (error) {
        if (error instanceof ErrorWithStatus) throw error;
        console.error('Error al eliminar jugador de la base de datos:', error);
        throw new ErrorWithStatus(500, 'Error al eliminar el jugador.');
    }
};

const jugadoresRepository = { addOne, getAll, getOne, updateOne, removeOne }; 
export default jugadoresRepository;