import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync("clinica.db");

export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS especialidades (
      id INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS medicos (
      matricula INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL,
      especialidad_id INTEGER NOT NULL,
      FOREIGN KEY (especialidad_id) REFERENCES especialidades(id)
    );

    INSERT OR IGNORE INTO usuarios (username, password) VALUES ('admin', '123');
  `);
};

