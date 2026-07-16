const database = require('better-sqlite3');
const db = new database('inventaris-barang.db');

module.exports = db;