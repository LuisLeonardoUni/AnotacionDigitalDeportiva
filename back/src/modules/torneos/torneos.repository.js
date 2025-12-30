// [ARCHIVO]: src/modules/torneos/torneos.repository.js
import db from '../../db/index.js';

// 🔑 CAMBIO 1: Agregar 'user_id' a las columnas válidas
const VALID_COLUMNS = ['nombre', 'fecha_inicio', 'user_id']; 

/**
 * Obtiene todos los torneos de la base de datos.
 */
export const findAll = async () => {
  // 🔑 CAMBIO 2: Incluir user_id en el SELECT
  const result = await db.query('SELECT id, nombre, fecha_inicio, user_id, created_at FROM torneos ORDER BY fecha_inicio DESC');
  return result.rows;
};

/**
 * Obtiene un torneo por su ID.
 */
export const findById = async (id) => {
  // 🔑 CAMBIO 3: Incluir user_id en el SELECT
  const result = await db.query('SELECT id, nombre, fecha_inicio, user_id FROM torneos WHERE id = $1', [id]);
  return result.rows[0];
};

/**
 * Crea un nuevo torneo en la base de datos.
 */
export const create = async (data) => {
  // 🔑 CAMBIO CRÍTICO 4: Desestructurar user_id
  const { nombre, fecha_inicio, user_id } = data; 
  
  // 🔑 CAMBIO CRÍTICO 5: Incluir user_id en INSERT, VALUES y RETURNING
  const result = await db.query(
    'INSERT INTO torneos (nombre, fecha_inicio, user_id) VALUES ($1, $2, $3) RETURNING id, nombre, fecha_inicio, user_id, created_at',
    [nombre, fecha_inicio, user_id] // Aquí se pasa el valor al $3
  );
  return result.rows[0];
};

/**
 * Actualiza un torneo existente de forma dinámica.
 */
export const update = async (id, data) => {
  const fields = [];
  const values = [];
  let index = 2;

  for (const key in data) {
    if (VALID_COLUMNS.includes(key)) { 
      fields.push(`${key} = $${index}`);
      values.push(data[key]);
      index++;
    }
  }
  
  if (fields.length === 0) {
    console.warn(`Intento de actualizar torneo ${id} sin campos válidos.`);
    return findById(id); 
  }

  const setClause = fields.join(', ');
  
  const query = `
    UPDATE torneos 
    SET ${setClause} 
    WHERE id = $1 
    RETURNING id, nombre, fecha_inicio, user_id, created_at
  `; // 🔑 CAMBIO 6: Incluir user_id en el RETURNING
  
  const result = await db.query(query, [id, ...values]);
  return result.rows[0];
};

/**
 * Elimina un torneo por su ID.
 */
export const remove = async (id) => {
  const result = await db.query('DELETE FROM torneos WHERE id = $1 RETURNING id', [id]);
  return result.rows[0];
};