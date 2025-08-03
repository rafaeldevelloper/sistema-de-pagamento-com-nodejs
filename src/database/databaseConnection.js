const { Pool } = require('pg');
const { databaseUrl } = require('../config/env');

const pool = new Pool({ connectionString: databaseUrl });

pool.on('connect', () => console.log('✅ Banco de dados conectado'));
pool.on('error', err => {
  console.error('❌ Erro na conexão com o banco:', err);
  process.exit(1);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};