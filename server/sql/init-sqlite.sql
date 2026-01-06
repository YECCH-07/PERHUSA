-- =================================================================
-- Script de Inicialización para la Base de Datos SQLite de PERHUSA S.A.C.
-- =================================================================

-- 1. Eliminación de Tablas Existentes (para permitir la re-ejecución del script)
DROP TABLE IF EXISTS exportaciones;
DROP TABLE IF EXISTS sostenibilidad;
DROP TABLE IF EXISTS produccion;

-- 2. Creación de la Tabla `produccion`
-- Almacena datos sobre los lotes de producción de café.
CREATE TABLE produccion (
    id_produccion INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha_produccion DATE NOT NULL,
    region TEXT NOT NULL, -- Región de origen del café (e.g., Cusco, Puno)
    producto TEXT DEFAULT 'Café',
    cantidad_kg REAL NOT NULL, -- Cantidad producida en kilogramos
    eficiencia_porcentaje REAL NOT NULL, -- Eficiencia del proceso de producción (20-70%)
    costo_produccion_usd REAL NOT NULL -- Costo total de la producción del lote
);

-- 3. Creación de la Tabla `exportaciones`
-- Registra los envíos de café a destinos internacionales.
CREATE TABLE exportaciones (
    id_exportacion INTEGER PRIMARY KEY AUTOINCREMENT,
    id_produccion INTEGER NOT NULL,
    fecha_exportacion DATE NOT NULL,
    destino TEXT NOT NULL, -- País de destino (e.g., Alemania, USA)
    volumen_exportado_kg REAL NOT NULL,
    valor_venta_usd REAL NOT NULL,
    FOREIGN KEY (id_produccion) REFERENCES produccion(id_produccion) ON DELETE CASCADE
);

-- 4. Creación de la Tabla `sostenibilidad`
-- Mide el impacto y la sostenibilidad de cada lote de producción.
CREATE TABLE sostenibilidad (
    id_sostenibilidad INTEGER PRIMARY KEY AUTOINCREMENT,
    id_produccion INTEGER NOT NULL,
    fecha_evaluacion DATE NOT NULL,
    puntuacion_general REAL NOT NULL, -- Puntuación de sostenibilidad (escala 1-5)
    indicador_agua REAL, -- Uso de agua (e.g., m³/kg)
    indicador_social REAL, -- Puntuación de impacto social (1-5)
    FOREIGN KEY (id_produccion) REFERENCES produccion(id_produccion) ON DELETE CASCADE
);

-- 5. Inserción de Datos de Muestra (Dummy Data)

-- Año 2021
INSERT INTO produccion (fecha_produccion, region, cantidad_kg, eficiencia_porcentaje, costo_produccion_usd) VALUES
('2021-03-15', 'Cusco', 3500.00, 45.50, 6300.00),
('2021-05-20', 'Puno', 2800.00, 33.20, 5500.00),
('2021-07-25', 'Cusco', 4200.00, 68.70, 7140.00),
('2021-09-10', 'Puno', 3100.00, 55.00, 6000.00),
('2021-11-05', 'Cusco', 3800.00, 61.30, 6840.00);

INSERT INTO exportaciones (id_produccion, fecha_exportacion, destino, volumen_exportado_kg, valor_venta_usd) VALUES
(1, '2021-04-01', 'Alemania', 3400.00, 11900.00),
(2, '2021-06-05', 'USA', 2750.00, 9625.00),
(3, '2021-08-10', 'Alemania', 4100.00, 15580.00),
(4, '2021-09-25', 'USA', 3000.00, 11100.00),
(5, '2021-11-20', 'Alemania', 3700.00, 14060.00);

INSERT INTO sostenibilidad (id_produccion, fecha_evaluacion, puntuacion_general, indicador_agua, indicador_social) VALUES
(1, '2021-03-20', 3.8, 1.5, 4.2),
(2, '2021-05-25', 3.2, 1.8, 3.5),
(3, '2021-07-30', 4.5, 1.2, 4.8),
(4, '2021-09-15', 4.1, 1.4, 4.0),
(5, '2021-11-10', 4.3, 1.3, 4.5);

-- Año 2022
INSERT INTO produccion (fecha_produccion, region, cantidad_kg, eficiencia_porcentaje, costo_produccion_usd) VALUES
('2022-03-22', 'Puno', 3600.00, 29.80, 7200.00),
('2022-05-18', 'Cusco', 4500.00, 65.20, 8100.00),
('2022-07-30', 'Puno', 3300.00, 58.10, 6300.00),
('2022-09-14', 'Cusco', 4800.00, 69.50, 8640.00),
('2022-11-08', 'Puno', 3900.00, 42.00, 7800.00);

INSERT INTO exportaciones (id_produccion, fecha_exportacion, destino, volumen_exportado_kg, valor_venta_usd) VALUES
(6, '2022-04-08', 'USA', 3500.00, 13300.00),
(7, '2022-06-02', 'Alemania', 4400.00, 17600.00),
(8, '2022-08-15', 'USA', 3200.00, 12160.00),
(9, '2022-09-29', 'Alemania', 4700.00, 19270.00),
(10, '2022-11-23', 'USA', 3800.00, 14820.00);

INSERT INTO sostenibilidad (id_produccion, fecha_evaluacion, puntuacion_general, indicador_agua, indicador_social) VALUES
(6, '2022-03-28', 3.1, 1.9, 3.3),
(7, '2022-05-24', 4.6, 1.1, 4.9),
(8, '2022-08-05', 4.2, 1.3, 4.1),
(9, '2022-09-20', 4.8, 1.0, 5.0),
(10, '2022-11-14', 3.5, 1.7, 3.8);

-- Año 2023
INSERT INTO produccion (fecha_produccion, region, cantidad_kg, eficiencia_porcentaje, costo_produccion_usd) VALUES
('2023-03-10', 'Cusco', 5100.00, 68.00, 9690.00),
('2023-05-25', 'Puno', 3400.00, 35.50, 7140.00),
('2023-07-19', 'Cusco', 5300.00, 70.00, 10070.00),
('2023-09-01', 'Puno', 3750.00, 48.90, 7875.00),
('2023-11-11', 'Cusco', 5500.00, 66.80, 11550.00);

INSERT INTO exportaciones (id_produccion, fecha_exportacion, destino, volumen_exportado_kg, valor_venta_usd) VALUES
(11, '2023-03-25', 'Alemania', 5000.00, 22500.00),
(12, '2023-06-10', 'USA', 3300.00, 13860.00),
(13, '2023-08-02', 'Alemania', 5200.00, 24440.00),
(14, '2023-09-16', 'USA', 3650.00, 15330.00),
(15, '2023-11-26', 'Alemania', 5400.00, 25920.00);

INSERT INTO sostenibilidad (id_produccion, fecha_evaluacion, puntuacion_general, indicador_agua, indicador_social) VALUES
(11, '2023-03-15', 4.7, 1.1, 4.8),
(12, '2023-05-30', 3.4, 1.8, 3.6),
(13, '2023-07-24', 4.9, 1.0, 5.0),
(14, '2023-09-06', 3.9, 1.5, 4.1),
(15, '2023-11-16', 4.6, 1.2, 4.7);

-- =================================================================
-- 7. Creación de Índices para Optimización de Consultas
-- =================================================================

-- Índice en fecha_produccion para filtros de rango de fechas
CREATE INDEX IF NOT EXISTS idx_produccion_fecha ON produccion(fecha_produccion);

-- Índice en region para filtros por región (Cusco, Puno)
CREATE INDEX IF NOT EXISTS idx_produccion_region ON produccion(region);

-- Índice compuesto en fecha y región para consultas combinadas
CREATE INDEX IF NOT EXISTS idx_produccion_fecha_region ON produccion(fecha_produccion, region);

-- Índice en fecha_exportacion para filtros de rango de fechas
CREATE INDEX IF NOT EXISTS idx_exportaciones_fecha ON exportaciones(fecha_exportacion);

-- Índice en destino para filtros por país (USA, Alemania)
CREATE INDEX IF NOT EXISTS idx_exportaciones_destino ON exportaciones(destino);

-- Índice en id_produccion para JOINs más rápidos (además del FK automático)
CREATE INDEX IF NOT EXISTS idx_exportaciones_id_produccion ON exportaciones(id_produccion);

-- Índice en fecha_evaluacion para filtros de fecha en sostenibilidad
CREATE INDEX IF NOT EXISTS idx_sostenibilidad_fecha ON sostenibilidad(fecha_evaluacion);

-- Índice en id_produccion para JOINs con sostenibilidad
CREATE INDEX IF NOT EXISTS idx_sostenibilidad_id_produccion ON sostenibilidad(id_produccion);

-- =================================================================
-- Fin del Script
-- =================================================================
