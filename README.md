# Dashboard de Análisis de Datos Empresariales - PERHUSA S.A.C.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Dashboard profesional de análisis de datos para visualización de KPIs y métricas de exportación de café de PERHUSA S.A.C.

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Arquitectura](#-arquitectura)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API Endpoints](#-api-endpoints)
- [Base de Datos](#-base-de-datos)
- [Scripts Disponibles](#-scripts-disponibles)
- [Deployment](#-deployment)
- [Optimizaciones Implementadas](#-optimizaciones-implementadas)
- [Seguridad](#-seguridad)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

---

## 🎯 Descripción

Sistema de análisis de datos empresariales diseñado para PERHUSA S.A.C., una empresa exportadora de café peruana. El dashboard permite visualizar indicadores clave de rendimiento (KPIs), analizar tendencias de exportación y filtrar datos por región, destino y fechas.

### Funcionalidades Principales

- 📊 **Dashboard Interactivo**: Visualización en tiempo real de KPIs y métricas de negocio
- 🔍 **Filtros Avanzados**: Por fecha, región (Cusco/Puno) y destino (USA/Alemania)
- 📈 **Gráficos de Tendencias**: Análisis visual de exportaciones por año
- 🎨 **UI Responsive**: Diseño adaptativo para desktop, tablet y mobile
- ⚡ **Alto Rendimiento**: Optimizado con React.memo, useMemo y useCallback
- 🔒 **Seguro**: Validaciones estrictas, CORS configurado y protección SQL injection

---

## ✨ Características

### KPIs Disponibles

1. **Ingresos Totales (USD)** - Suma de ventas de exportación
2. **Volumen Total Exportado (kg)** - Total de café exportado
3. **Precio Promedio por kg (USD)** - Promedio de precio de venta
4. **Eficiencia Promedio de Producción (%)** - Eficiencia del proceso
5. **Puntuación de Sostenibilidad** - Métricas ambientales y sociales

### Filtros

- **Rango de Fechas**: Filtra datos entre fechas específicas
- **Región**: Cusco o Puno
- **Destino**: USA o Alemania
- **Limpiar**: Resetea todos los filtros

---

## 🛠 Tecnologías

### Frontend

- **React 18.2** - Librería UI
- **TypeScript 5.9** - Tipado estático
- **Vite 5.2** - Build tool y dev server
- **Tailwind CSS 4.1** - Framework CSS utility-first
- **Recharts 3.6** - Librería de gráficos
- **React Icons 5.5** - Iconos
- **Prettier 3.1** - Formateo de código

### Backend

- **Node.js 18+** - Runtime
- **Express 5.2** - Framework web
- **TypeScript 5.9** - Tipado estático
- **better-sqlite3 11.8** - Base de datos SQLite
- **Express Validator 7.3** - Validación de requests
- **CORS 2.8** - Manejo de Cross-Origin Resource Sharing
- **Dotenv 17.2** - Variables de entorno

---

## 🏗 Arquitectura

El proyecto sigue una arquitectura en capas limpia (Clean Architecture):

```
┌──────────────┐
│   Frontend   │  React + TypeScript
│  (Cliente)   │  Components, Contexts, Services
└──────┬───────┘
       │ HTTP/JSON
┌──────▼───────┐
│   Backend    │  Express + TypeScript
│  (Servidor)  │  Controllers → Services → Database
└──────┬───────┘
       │
┌──────▼───────┐
│   Database   │  SQLite
│              │  Tablas: produccion, exportaciones, sostenibilidad
└──────────────┘
```

### Patrón de Diseño

- **Backend**: MVC con capa de servicios
  - **Controllers**: Manejo de HTTP requests/responses
  - **Services**: Lógica de negocio
  - **Repositories**: Acceso a datos (queries SQL)
  - **Validators**: Validación de entrada

- **Frontend**: Component-based con Context API
  - **Components**: Componentes React reutilizables
  - **Contexts**: Estado global con FilterContext
  - **Services**: Comunicación con API
  - **Types**: Definiciones TypeScript compartidas

---

## 📦 Requisitos Previos

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 o **yarn** >= 1.22.0
- **Git** (opcional, para clonar el repositorio)

---

## 🚀 Instalación

### 1. Clonar el Repositorio

```bash
git clone <repository-url>
cd "ANALIDIS DE DATOS EPRESARIALES"
```

### 2. Instalar Dependencias del Backend

```bash
cd server
npm install
```

### 3. Instalar Dependencias del Frontend

```bash
cd ../client
npm install
```

---

## ⚙️ Configuración

### Backend (.env)

Crear o verificar el archivo `server/.env`:

```env
# Entorno de ejecución
NODE_ENV=development

# Puerto del servidor
PORT=3000

# CORS - Orígenes permitidos (separados por comas)
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:5174

# Base de datos SQLite (se crea automáticamente)
# No requiere configuración adicional
```

### Frontend (.env)

Crear o verificar el archivo `client/.env`:

```env
# URL base de la API del backend
VITE_API_BASE_URL=http://localhost:3000/api
```

### Base de Datos

La base de datos SQLite se crea automáticamente al iniciar el servidor por primera vez. El script `server/sql/init-sqlite.sql` contiene:

- Esquemas de tablas
- Datos de muestra (años 2021-2023)
- Índices optimizados

**Ubicación**: `server/perhusa_db.sqlite` (se genera automáticamente)

---

## 🎮 Uso

### Modo Desarrollo

#### 1. Iniciar el Backend

```bash
cd server
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

#### 2. Iniciar el Frontend

En otra terminal:

```bash
cd client
npm run dev
```

El cliente estará disponible en `http://localhost:5173`

### Acceder a la Aplicación

Abre tu navegador y visita: **http://localhost:5173**

---

## 📁 Estructura del Proyecto

```
ANALIDIS DE DATOS EPRESARIALES/
├── client/                          # Aplicación Frontend
│   ├── src/
│   │   ├── components/             # Componentes React
│   │   │   ├── ExportTrendChart.tsx
│   │   │   ├── KPICard.tsx
│   │   │   └── Layout.tsx
│   │   ├── contexts/               # React Contexts
│   │   │   └── FilterContext.tsx
│   │   ├── services/               # Servicios API
│   │   │   └── api.ts
│   │   ├── App.tsx                # Componente principal
│   │   ├── main.tsx               # Entry point
│   │   ├── types.ts               # Tipos TypeScript
│   │   └── index.css              # Estilos globales
│   ├── .env                       # Variables de entorno
│   ├── .prettierrc                # Configuración Prettier
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/                         # Aplicación Backend
│   ├── src/
│   │   ├── controllers/           # Controladores HTTP
│   │   │   ├── export.controller.ts
│   │   │   └── kpi.controller.ts
│   │   ├── middleware/            # Middlewares Express
│   │   │   └── validators.ts
│   │   ├── routes/                # Definición de rutas
│   │   │   └── index.routes.ts
│   │   ├── services/              # Lógica de negocio
│   │   │   ├── export.service.ts
│   │   │   ├── kpi.service.ts
│   │   │   └── query.service.ts
│   │   ├── types/                 # Tipos TypeScript
│   │   │   └── index.ts
│   │   ├── db.ts                  # Configuración BD
│   │   └── index.ts               # Entry point
│   ├── sql/
│   │   └── init-sqlite.sql        # Script de inicialización BD
│   ├── .env                       # Variables de entorno
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore                     # Archivos ignorados por Git
└── README.md                      # Este archivo
```

---

## 🔌 API Endpoints

### Base URL

```
http://localhost:3000/api
```

### 1. Obtener KPIs

**GET** `/kpis`

Retorna los indicadores clave de rendimiento.

**Query Parameters:**

| Parámetro | Tipo | Requerido | Descripción |
|-----------|------|-----------|-------------|
| `startDate` | string (YYYY-MM-DD) | No | Fecha inicio |
| `endDate` | string (YYYY-MM-DD) | No | Fecha fin |
| `region` | string | No | `Cusco` o `Puno` |
| `destino` | string | No | `USA` o `Alemania` |

**Ejemplo Request:**

```bash
GET /api/kpis?startDate=2021-01-01&endDate=2023-12-31&region=Cusco
```

**Ejemplo Response:**

```json
{
  "success": true,
  "data": {
    "ingresos_totales_usd": {
      "valor": 125000.50,
      "descripcion": "Suma total de los ingresos por ventas de exportación."
    },
    "volumen_total_exportado_kg": {
      "valor": 45000.00,
      "descripcion": "Suma total del volumen de café exportado en kilogramos."
    },
    ...
  }
}
```

### 2. Obtener Exportaciones

**GET** `/exports`

Retorna datos detallados de exportaciones.

**Query Parameters:** (Mismos que `/kpis`)

**Ejemplo Request:**

```bash
GET /api/exports?destino=USA
```

**Ejemplo Response:**

```json
{
  "success": true,
  "count": 15,
  "data": [
    {
      "id_exportacion": 1,
      "fecha_exportacion": "2021-04-01",
      "destino": "USA",
      "volumen_exportado_kg": 3400.00,
      "valor_venta_usd": 11900.00,
      "region": "Cusco",
      "producto": "Café",
      "fecha_produccion": "2021-03-15"
    },
    ...
  ]
}
```

---

## 🗄 Base de Datos

### Esquema

#### Tabla: `produccion`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id_produccion | INTEGER PK | ID único |
| fecha_produccion | DATE | Fecha de producción |
| region | TEXT | Cusco o Puno |
| producto | TEXT | Tipo de producto (Café) |
| cantidad_kg | REAL | Cantidad en kg |
| eficiencia_porcentaje | REAL | Eficiencia (20-70%) |
| costo_produccion_usd | REAL | Costo en USD |

#### Tabla: `exportaciones`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id_exportacion | INTEGER PK | ID único |
| id_produccion | INTEGER FK | Referencia a producción |
| fecha_exportacion | DATE | Fecha de exportación |
| destino | TEXT | USA o Alemania |
| volumen_exportado_kg | REAL | Volumen en kg |
| valor_venta_usd | REAL | Valor en USD |

#### Tabla: `sostenibilidad`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id_sostenibilidad | INTEGER PK | ID único |
| id_produccion | INTEGER FK | Referencia a producción |
| fecha_evaluacion | DATE | Fecha de evaluación |
| puntuacion_general | REAL | Puntuación 1-5 |
| indicador_agua | REAL | Uso de agua (m³/kg) |
| indicador_social | REAL | Impacto social 1-5 |

### Índices

Se han creado 9 índices para optimizar consultas:

- `idx_produccion_fecha`
- `idx_produccion_region`
- `idx_produccion_fecha_region` (compuesto)
- `idx_exportaciones_fecha`
- `idx_exportaciones_destino`
- `idx_exportaciones_id_produccion`
- `idx_sostenibilidad_fecha`
- `idx_sostenibilidad_id_produccion`

---

## 📜 Scripts Disponibles

### Backend

```bash
npm run dev      # Iniciar en modo desarrollo
npm run build    # Compilar TypeScript
npm start        # Iniciar versión compilada
```

### Frontend

```bash
npm run dev             # Servidor de desarrollo
npm run build           # Compilar para producción
npm run preview         # Previsualizar build
npm run lint            # Ejecutar ESLint
npm run lint:fix        # Corregir errores de ESLint
npm run format          # Formatear código con Prettier
npm run format:check    # Verificar formateo
```

---

## 🚢 Deployment

### Opción 1: VPS (DigitalOcean, AWS EC2, Linode)

1. **Compilar el proyecto**

```bash
# Backend
cd server
npm run build

# Frontend
cd ../client
npm run build
```

2. **Configurar Nginx**

```nginx
server {
    listen 80;
    server_name tudominio.com;

    location / {
        root /path/to/client/dist;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

3. **Usar PM2 para el backend**

```bash
npm install -g pm2
pm2 start dist/index.js --name perhusa-api
pm2 save
pm2 startup
```

### Opción 2: Plataformas Cloud

- **Frontend**: Vercel, Netlify, AWS S3 + CloudFront
- **Backend**: Railway, Render, Heroku
- **Database**: Incluida en el backend (SQLite)

---

## ⚡ Optimizaciones Implementadas

### Backend

- ✅ **Arquitectura en Capas**: Controllers → Services → Database
- ✅ **9 Índices en BD**: Mejora significativa en queries
- ✅ **Tipos TypeScript Completos**: Eliminado uso de `any`
- ✅ **Validaciones Estrictas**: Whitelist para región y destino
- ✅ **CORS Configurado**: Whitelist de orígenes permitidos
- ✅ **Queries Optimizadas**: Prepared statements y prevención SQL injection
- ✅ **Código DRY**: Lógica centralizada en servicios

### Frontend

- ✅ **React.memo**: Componentes memoizados (KPICard, ExportTrendChart)
- ✅ **useMemo/useCallback**: Context optimizado
- ✅ **Estados de Carga**: Spinners y feedback visual
- ✅ **Manejo de Errores**: Mensajes amigables y botón retry
- ✅ **Responsive**: Mobile-first design con Tailwind
- ✅ **Code Splitting**: Vite con lazy loading
- ✅ **Variables de Entorno**: URL de API configurable

---

## 🔒 Seguridad

### Implementaciones de Seguridad

1. **CORS Configurado**: Solo permite orígenes específicos
2. **Validación de Entrada**: Express Validator con whitelists
3. **SQL Injection Prevention**: Prepared statements
4. **Sanitización**: Escape de inputs peligrosos
5. **Límite de Payload**: Max 10mb
6. **Verbose Mode OFF**: En producción no expone queries
7. **Error Handling**: Sin stack traces en producción
8. **TypeScript**: Type safety en toda la aplicación

### Próximas Mejoras de Seguridad

- [ ] Autenticación JWT
- [ ] Rate Limiting
- [ ] Helmet.js para headers HTTP seguros
- [ ] HTTPS/TLS en producción
- [ ] Input sanitization adicional

---

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor sigue estos pasos:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Estándares de Código

- Usar Prettier para formateo
- Seguir convenciones de TypeScript
- Escribir comentarios JSDoc en funciones públicas
- Mantener cobertura de tipos al 100%

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 👥 Autores

- **Emerson** - Desarrollador Principal
- **Claude (Anthropic)** - Asistente de Desarrollo IA

---

## 🙏 Agradecimientos

- PERHUSA S.A.C. por la oportunidad
- Comunidad de React y Node.js
- Contribuidores de librerías open source utilizadas

---

## 📞 Contacto

Para preguntas o soporte, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ para PERHUSA S.A.C.**
