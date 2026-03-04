require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function verificarConexion() {
  try {

    const client = await pool.connect();

    console.log('Conexión exitosa a PostgreSQL');

    client.release();

  } catch (err) {
    console.error('Error al conectar a la base de datos');
    console.error(err);
  }
}

verificarConexion();