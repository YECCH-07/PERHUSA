import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Ruta al archivo de la base de datos SQLite
const dbPath = path.join(__dirname, '..', 'perhusa_db.sqlite');

// Determinar el modo de ejecución
const isDevelopment = process.env.NODE_ENV !== 'production';

// Crear la base de datos SQLite
// Solo habilitar verbose en desarrollo para debugging
export const db = new Database(dbPath, {
    verbose: isDevelopment ? console.log : undefined
});

// Habilitar foreign keys
db.pragma('foreign_keys = ON');

// Inicializar la base de datos si está vacía
export const initializeDatabase = () => {
    try {
        // Verificar si las tablas existen
        const tables = db.prepare(
            "SELECT name FROM sqlite_master WHERE type='table' AND name='produccion'"
        ).get();

        if (!tables) {
            console.log('Inicializando base de datos...');

            // Leer el script SQL
            const sqlPath = path.join(__dirname, '..', 'sql', 'init-sqlite.sql');
            const sql = fs.readFileSync(sqlPath, 'utf-8');

            // Ejecutar el script SQL
            db.exec(sql);

            console.log('Base de datos inicializada correctamente.');
        } else {
            console.log('Base de datos ya existe.');
        }
    } catch (error) {
        console.error('Error al inicializar la base de datos:', error);
        throw error;
    }
};

// Cerrar la base de datos cuando la aplicación se cierra
process.on('SIGINT', () => {
    db.close();
    console.log('Base de datos cerrada correctamente');
    process.exit(0);
});

process.on('SIGTERM', () => {
    db.close();
    console.log('Base de datos cerrada correctamente');
    process.exit(0);
});
