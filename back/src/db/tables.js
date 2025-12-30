import db from './index.js';

const createUsersTable = async () => {
  await db.query(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      verify_email BOOLEAN DEFAULT false
    )
  `);
  console.log('Tabla de usuarios creada');
};

const deleteAllTables = async () => {
   await db.query('DROP TABLE IF EXISTS users');
};

const createTables = async () => {
  await deleteAllTables();
  await createUsersTable();
  console.log('Tablas creadas correctamenteeeeeeeeee');
  process.exit();
};
createTables();