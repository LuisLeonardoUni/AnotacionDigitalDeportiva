// src/modules/partidos/partidos.repository.js
import db from '../../db/index.js'; // Ajusta la ruta a tu conexión a PostgreSQL

/**
 * Obtiene todos los partidos, opcionalmente filtrados por torneo.
 */
export const findAll = async (torneoId = null) => {
  let query = 'SELECT id, torneo_id, fecha, created_at FROM partidos';
  const values = [];

  if (torneoId) {
    query += ' WHERE torneo_id = $1';
    values.push(torneoId);
  }

  query += ' ORDER BY fecha DESC';
  const result = await db.query(query, values);
  return result.rows;
};

/**
 * Obtiene un partido por su ID.
 */
export const findById = async (id) => {
  const result = await db.query('SELECT id, torneo_id, fecha FROM partidos WHERE id = $1', [id]);
  return result.rows[0];
};

/**
 * Crea un nuevo partido.
 */
export const create = async (data) => {
  const { torneo_id, fecha } = data;
  const result = await db.query(
    'INSERT INTO partidos (torneo_id, fecha) VALUES ($1, $2) RETURNING id, torneo_id, fecha, created_at',
    [torneo_id, fecha]
  );
  return result.rows[0];
};

/**
 * Actualiza un partido existente.
 */
export const update = async (id, data) => {
  const fields = Object.keys(data);
  const values = Object.values(data);
  
  // Construcción de la cláusula SET dinámica
  const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(', ');
  
  if (fields.length === 0) {
    return null; 
  }

  const query = `
    UPDATE partidos 
    SET ${setClause} 
    WHERE id = $1 
    RETURNING id, torneo_id, fecha, created_at
  `;
  
  const result = await db.query(query, [id, ...values]);
  return result.rows[0];
};

/**
 * Elimina un partido por su ID.
 */
export const remove = async (id) => {
  const result = await db.query('DELETE FROM partidos WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};