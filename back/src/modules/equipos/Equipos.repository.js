// [ARCHIVO]: src/modules/equipos/Equipos.repository.js

import db from '../../db/index.js';
import { ErrorWithStatus } from '../../utils/errorTypes.js';

// --- Funciones CRUD ---

// Crea un nuevo equipo (CREATE)
const addOne = async (payload) => {
    try {
        const { nombre, torneo_id } = payload; 
        
        const query = `INSERT INTO equipos (nombre, torneo_id) VALUES ($1, $2) RETURNING *;`;
        const values = [nombre, torneo_id];

        const response = await db.query(query, values);
        return response.rows[0];
    } catch (error) {
        console.error('Error al agregar equipo a la base de datos:', error);
        throw new ErrorWithStatus(500, 'Error al guardar el equipo.');
    }
};

// Obtiene todos los equipos (READ ALL)
const getAll = async () => {
    try {
        const query = 'SELECT * FROM equipos ORDER BY nombre;';
        const response = await db.query(query);
        return response.rows;
    } catch (error) {
        console.error('Error al obtener todos los equipos:', error);
        throw new ErrorWithStatus(500, 'Error al obtener la lista de equipos.');
    }
};

// Obtiene un equipo por ID (READ ONE)
const getOne = async (id) => {
    try {
        const query = 'SELECT * FROM equipos WHERE id = $1;';
        const response = await db.query(query, [id]);
        return response.rows[0] || null;
    } catch (error) {
        console.error('Error al obtener equipo por ID:', error);
        throw new ErrorWithStatus(500, 'Error al obtener el equipo.');
    }
};

// Actualiza un equipo (UPDATE)
const updateOne = async (id, payload) => {
    try {
        const { nombre } = payload;
        
        if (!nombre || nombre.trim() === '') {
            throw new ErrorWithStatus(400, 'El nombre del equipo no puede estar vacío.');
        }

        // ✅ CORRECCIÓN: Consulta en una sola línea para evitar caracteres ocultos
        const query = `UPDATE equipos SET nombre = $1 WHERE id = $2 RETURNING *;`; 
        
        const values = [nombre, id];
        const response = await db.query(query, values);
        
        if (response.rowCount === 0) {
            throw new ErrorWithStatus(404, `Equipo con ID ${id} no encontrado para actualizar.`);
        }
        
        return response.rows[0];
    } catch (error) {
        if (error instanceof ErrorWithStatus) throw error;
        console.error('Error al actualizar equipo:', error);
        throw new ErrorWithStatus(500, 'Error al actualizar el equipo.');
    }
};

// Elimina un equipo (DELETE)
const removeOne = async (id) => {
    try {
        const query = `DELETE FROM equipos WHERE id = $1 RETURNING *;`;
        const response = await db.query(query, [id]);
        
        if (response.rowCount === 0) {
            throw new ErrorWithStatus(404, `Equipo con ID ${id} no encontrado para eliminar.`);
        }

        return response.rows[0]; 
    } catch (error) {
        if (error instanceof ErrorWithStatus) throw error;
        console.error('Error al eliminar equipo de la base de datos:', error);
        throw new ErrorWithStatus(500, 'Error al eliminar el equipo.');
    }
};

const equiposRepository = { addOne, getAll, getOne, updateOne, removeOne }; 
export default equiposRepository;