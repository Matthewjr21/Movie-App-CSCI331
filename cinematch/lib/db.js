import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'user51',
  password: '51heed',
  database: 'db51',
  waitForConnections: true,
  connectionLimit: 10
});

export default pool;