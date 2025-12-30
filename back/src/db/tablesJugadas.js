import db from './index.js';
const createJugadasTable = async () => {
  await db.query(`
    CREATE TABLE jugadas (
      id SERIAL PRIMARY KEY,
      playerName TEXT NOT NULL,
      playType TEXT NOT NULL,
      inning INT NOT NULL,
      hitLocation TEXT,
      hitType TEXT
  )
  `);
  console.log('Tabla de JUGADAS creada');
};

const deleteAllTables = async () => {
await db.query('DROP TABLE IF EXISTS jugadas'); 
};

const createTablesJugadas = async () => {
await deleteAllTables();
await createJugadasTable(); 
console.log('Tabla creada correctamente');
process.exit();
};

createTablesJugadas();