import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/index.routes';
import { initializeDatabase } from './db';

// Inicializar base de datos
initializeDatabase();

// Initial App Configuration
const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// CORS Configuration - Security Best Practice
const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:5173', 'http://localhost:5174'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    maxAge: 86400 // 24 hours
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' })); // Limit payload size
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API Routes
app.use('/api', apiRoutes);

// Root Endpoint
app.get('/', (req, res) => {
    res.send('<h1>API del Dashboard de PERHUSA S.A.C.</h1><p>El servidor está funcionando. Prueba los endpoints en /api/...</p>');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Servidor iniciado y escuchando en el puerto ${PORT}`);
    console.log(`Prueba la API en http://localhost:${PORT}/api/kpis`);
});
