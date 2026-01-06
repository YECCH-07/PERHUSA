import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, Radar, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, Treemap, Cell, ComposedChart, PieChart, Pie
} from 'recharts';
import { 
  LayoutDashboard, Map as MapIcon, Ship, Users, Menu, X, 
  TrendingUp, DollarSign, Activity, Leaf, Droplet, Award, Filter, 
  Download, Calendar, ChevronDown, Coffee, Table as TableIcon, Sprout, Heart
} from 'lucide-react';

// --- CONFIGURACIÓN DE ESTILOS Y COLORES ---
const COLORS = {
  primary: '#1B5E20',    // Verde Corporativo Oscuro
  secondary: '#5D4037',  // Café Tostado
  accent: '#FFB300',     // Amarillo/Dorado para acentos (Calidad/Estrellas)
  bg: '#F8F9FA',         // Fondo gris muy claro (Enterprise standard)
  white: '#FFFFFF',
  charts: {
    green: ['#2E7D32', '#43A047', '#66BB6A', '#81C784'],
    brown: ['#5D4037', '#795548', '#8D6E63', '#A1887F'],
    mix: ['#2E7D32', '#5D4037', '#F9A825', '#0277BD', '#C62828']
  }
};

// --- BASE DE DATOS MULTIANUAL (Simulación Profesional) ---
const db = {
  '2021': {
    kpi: [
      { title: "Volumen Exportado", value: "45,000 TM", change: "+5.2% vs 2020", trend: "up", icon: Ship, color: "text-blue-700", bg: "bg-blue-50" },
      { title: "Margen EBITDA", value: "12.5%", change: "+1.2%", trend: "up", icon: DollarSign, color: "text-green-700", bg: "bg-green-50" },
      { title: "Eficiencia Operativa", value: "55.0%", change: "Meta: 60%", trend: "neutral", icon: Activity, color: "text-orange-700", bg: "bg-orange-50" },
      { title: "Familias CEYS", value: "1,200", change: "Inicio prog.", trend: "neutral", icon: Users, color: "text-brown-700", bg: "bg-amber-50" },
    ],
    produccion: [
      { region: 'Cusco', fullName: 'Cusco (La Convención)', volumen: 21000, eficiencia: 65, costo: 115 },
      { region: 'Puno', fullName: 'Puno (Sandia)', volumen: 14000, eficiencia: 60, costo: 128 },
      { region: 'Apurímac', fullName: 'Apurímac', volumen: 9000, eficiencia: 50, costo: 140 },
      { region: 'Norte', fullName: 'Norte (Cajamarca)', volumen: 12000, eficiencia: 65, costo: 120 },
      { region: 'Junín', fullName: 'Junín (Selva Central)', volumen: 8000, eficiencia: 55, costo: 125 },
    ],
    exportaciones: [
      { pais: 'Alemania', valor: 3500000, volumen: 14000, precio_prom: 250 },
      { pais: 'EE.UU.', valor: 2800000, volumen: 11000, precio_prom: 254 },
      { pais: 'Bélgica', valor: 1500000, volumen: 6000, precio_prom: 250 },
      { pais: 'Canadá', valor: 1200000, volumen: 5000, precio_prom: 240 },
      { pais: 'Suecia', valor: 900000, volumen: 3600, precio_prom: 250 },
    ],
    productos: [
      { name: 'Café Oro (Green)', size: 35000, fill: '#2E7D32' },
      { name: 'Café Pergamino', size: 10000, fill: '#5D4037' },
      { name: 'Cafés Especiales', size: 4000, fill: '#F9A825' },
      { name: 'Subproductos', size: 2000, fill: '#9E9E9E' },
    ],
    programas: [
      { programa: 'Asistencia Técnica', beneficiarios: 800, inversion: 100000 },
      { programa: 'Mujeres Cafetaleras', beneficiarios: 250, inversion: 50000 },
      { programa: 'Relevo Generacional', beneficiarios: 100, inversion: 20000 },
      { programa: 'Bioinsumos', beneficiarios: 300, inversion: 15000 },
    ],
    certificaciones: [
      { name: 'Orgánico', value: 35, fill: '#2E7D32' },
      { name: 'Fair Trade', value: 25, fill: '#F9A825' },
      { name: 'Rainforest A.', value: 10, fill: '#5D4037' },
      { name: 'Convencional', value: 30, fill: '#9E9E9E' },
    ],
    impacto: [
       { año: '2020', familias: 900, hectareas: 1800 },
       { año: '2021', familias: 1200, hectareas: 2500 },
    ]
  },
  '2022': {
    kpi: [
      { title: "Volumen Exportado", value: "52,000 TM", change: "+15.5% vs 2021", trend: "up", icon: Ship, color: "text-blue-700", bg: "bg-blue-50" },
      { title: "Margen EBITDA", value: "15.2%", change: "+2.7%", trend: "up", icon: DollarSign, color: "text-green-700", bg: "bg-green-50" },
      { title: "Eficiencia Operativa", value: "62.5%", change: "Meta: 65%", trend: "up", icon: Activity, color: "text-orange-700", bg: "bg-orange-50" },
      { title: "Familias CEYS", value: "1,550", change: "+350 este año", trend: "up", icon: Users, color: "text-brown-700", bg: "bg-amber-50" },
    ],
    produccion: [
      { region: 'Cusco', fullName: 'Cusco (La Convención)', volumen: 24000, eficiencia: 70, costo: 116 },
      { region: 'Puno', fullName: 'Puno (Sandia)', volumen: 17000, eficiencia: 64, costo: 130 },
      { region: 'Apurímac', fullName: 'Apurímac', volumen: 10500, eficiencia: 54, costo: 142 },
      { region: 'Norte', fullName: 'Norte (Cajamarca)', volumen: 14000, eficiencia: 68, costo: 121 },
      { region: 'Junín', fullName: 'Junín (Selva Central)', volumen: 9500, eficiencia: 58, costo: 126 },
    ],
    exportaciones: [
      { pais: 'Alemania', valor: 4100000, volumen: 16500, precio_prom: 248 },
      { pais: 'EE.UU.', valor: 3400000, volumen: 13000, precio_prom: 261 },
      { pais: 'Bélgica', valor: 1800000, volumen: 7500, precio_prom: 240 },
      { pais: 'Canadá', valor: 1500000, volumen: 6000, precio_prom: 250 },
      { pais: 'Suecia', valor: 1200000, volumen: 4500, precio_prom: 266 },
    ],
    productos: [
      { name: 'Café Oro (Green)', size: 40000, fill: '#2E7D32' },
      { name: 'Café Pergamino', size: 11000, fill: '#5D4037' },
      { name: 'Cafés Especiales', size: 6000, fill: '#F9A825' },
      { name: 'Subproductos', size: 2500, fill: '#9E9E9E' },
    ],
    programas: [
      { programa: 'Asistencia Técnica', beneficiarios: 1000, inversion: 120000 },
      { programa: 'Mujeres Cafetaleras', beneficiarios: 350, inversion: 65000 },
      { programa: 'Relevo Generacional', beneficiarios: 180, inversion: 30000 },
      { programa: 'Bioinsumos', beneficiarios: 450, inversion: 22000 },
    ],
    certificaciones: [
      { name: 'Orgánico', value: 40, fill: '#2E7D32' },
      { name: 'Fair Trade', value: 28, fill: '#F9A825' },
      { name: 'Rainforest A.', value: 12, fill: '#5D4037' },
      { name: 'Convencional', value: 20, fill: '#9E9E9E' },
    ],
    impacto: [
       { año: '2020', familias: 900, hectareas: 1800 },
       { año: '2021', familias: 1200, hectareas: 2500 },
       { año: '2022', familias: 1550, hectareas: 3100 },
    ]
  },
  '2023': {
    kpi: [
      { title: "Volumen Exportado", value: "61,450 TM", change: "+17.5%", trend: "up", icon: Ship, color: "text-blue-700", bg: "bg-blue-50" },
      { title: "Margen EBITDA", value: "18.2%", change: "+3.1%", trend: "up", icon: DollarSign, color: "text-green-700", bg: "bg-green-50" },
      { title: "Eficiencia Operativa", value: "69.4%", change: "Meta: 75%", trend: "neutral", icon: Activity, color: "text-orange-700", bg: "bg-orange-50" },
      { title: "Familias CEYS", value: "2,145", change: "+120 este año", trend: "up", icon: Users, color: "text-brown-700", bg: "bg-amber-50" },
    ],
    produccion: [
      { region: 'Cusco', fullName: 'Cusco (La Convención)', volumen: 28000, eficiencia: 74, costo: 118 },
      { region: 'Puno', fullName: 'Puno (Sandia)', volumen: 19500, eficiencia: 68, costo: 132 },
      { region: 'Apurímac', fullName: 'Apurímac', volumen: 12000, eficiencia: 58, costo: 145 },
      { region: 'Norte', fullName: 'Norte (Cajamarca)', volumen: 16000, eficiencia: 71, costo: 122 },
      { region: 'Junín', fullName: 'Junín (Selva Central)', volumen: 11000, eficiencia: 62, costo: 128 },
    ],
    exportaciones: [
      { pais: 'Alemania', valor: 4800000, volumen: 19000, precio_prom: 252 },
      { pais: 'EE.UU.', valor: 3950000, volumen: 15500, precio_prom: 255 },
      { pais: 'Bélgica', valor: 2200000, volumen: 9200, precio_prom: 239 },
      { pais: 'Canadá', valor: 1900000, volumen: 7500, precio_prom: 253 },
      { pais: 'Suecia', valor: 1500000, volumen: 5800, precio_prom: 258 },
    ],
    productos: [
      { name: 'Café Oro (Green)', size: 45000, fill: '#2E7D32' },
      { name: 'Café Pergamino', size: 12000, fill: '#5D4037' },
      { name: 'Cafés Especiales', size: 8000, fill: '#F9A825' },
      { name: 'Subproductos', size: 3000, fill: '#9E9E9E' },
    ],
    programas: [
      { programa: 'Asistencia Técnica', beneficiarios: 1200, inversion: 150000 },
      { programa: 'Mujeres Cafetaleras', beneficiarios: 420, inversion: 80000 },
      { programa: 'Relevo Generacional', beneficiarios: 230, inversion: 45000 },
      { programa: 'Bioinsumos', beneficiarios: 600, inversion: 30000 },
    ],
    certificaciones: [
      { name: 'Orgánico', value: 45, fill: '#2E7D32' },
      { name: 'Fair Trade', value: 30, fill: '#F9A825' },
      { name: 'Rainforest A.', value: 15, fill: '#5D4037' },
      { name: 'Convencional', value: 10, fill: '#9E9E9E' },
    ],
    impacto: [
       { año: '2021', familias: 1200, hectareas: 2500 },
       { año: '2022', familias: 1550, hectareas: 3100 },
       { año: '2023', familias: 2145, hectareas: 4200 },
    ]
  }
};

// Evolución General (Esta se mantiene constante para ver la tendencia histórica)
const dataEvolution = [
  { año: '2021', exportaciones: 45000, margen: 12.5, costos: 38000 },
  { año: '2022', exportaciones: 52000, margen: 15.2, costos: 42000 },
  { año: '2023', exportaciones: 61450, margen: 18.2, costos: 48000 },
];

// Calidad
const dataCalidad = [
  { subject: 'Aroma', A: 86, fullMark: 100 },
  { subject: 'Cuerpo', A: 84, fullMark: 100 },
  { subject: 'Acidez', A: 89, fullMark: 100 },
  { subject: 'Dulzura', A: 82, fullMark: 100 },
  { subject: 'Limpieza', A: 92, fullMark: 100 },
  { subject: 'Balance', A: 87, fullMark: 100 },
];

// --- COMPONENTES UI ---

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-md text-sm">
        <p className="font-bold text-gray-800">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Mapa SVG Mejorado con las Plantas del Informe - Soporta Resaltado
const PeruMapEnterprise = ({ activeRegion }) => {
  const isDimmed = (regionName) => {
    if (activeRegion === 'Todas') return 1;
    return activeRegion === regionName ? 1 : 0.2;
  };

  return (
    <div className="relative w-full h-[400px] bg-white rounded-xl border border-gray-200 flex items-center justify-center overflow-hidden">
      <div className="absolute top-4 left-4 z-10 bg-white/90 p-3 rounded-lg shadow-sm backdrop-blur-sm border border-gray-100">
        <h4 className="font-bold text-[#1B5E20] text-sm">Red Logística PERHUSA</h4>
        <div className="mt-2 text-xs space-y-1 text-gray-600">
          <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-[#D84315] mr-2"></span> Planta Bocanegra (HQ)</div>
          <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-[#2E7D32] mr-2"></span> Planta Mocce / Chiclayo</div>
          <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-[#FBC02D] mr-2"></span> Zonas de Acopio</div>
        </div>
      </div>
      
      <svg viewBox="0 0 300 450" className="h-full drop-shadow-md transition-all duration-300">
        <path 
          d="M60,20 L120,30 L160,80 L250,120 L240,200 L280,250 L250,350 L200,420 L120,440 L80,400 L40,300 L20,150 L60,20 Z" 
          fill="#E8F5E9" 
          stroke="#81C784" 
          strokeWidth="1.5"
        />
        {/* Rutas Logísticas */}
        <path d="M50,100 L110,250 L180,350" stroke="#90A4AE" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity={isDimmed('Rutas')} />
        <path d="M55,110 L110,250" stroke="#90A4AE" strokeWidth="1" strokeDasharray="3 3" fill="none" opacity={isDimmed('Rutas')} />
        
        {/* Planta Mocce / Lambayeque (Norte) */}
        <g opacity={isDimmed('Norte')}>
          <circle cx="50" cy="100" r="4" fill="#2E7D32" stroke="white" strokeWidth="1" />
          <text x="58" y="103" fontSize="8" fontWeight="bold" fill="#2E7D32">Mocce/Lambayeque</text>
        </g>

        {/* Planta Chiclayo (Norte) */}
        <g opacity={isDimmed('Norte')}>
          <circle cx="55" cy="110" r="4" fill="#2E7D32" stroke="white" strokeWidth="1" />
          <text x="63" y="115" fontSize="8" fill="#555">Chiclayo</text>
        </g>

        {/* Planta Bocanegra / Callao (Lima/Centro) */}
        <g opacity={isDimmed('Lima')}>
          <circle cx="110" cy="250" r="6" fill="#D84315" stroke="white" strokeWidth="2" />
          <text x="120" y="253" fontSize="9" fontWeight="bold" fill="#D84315">Fundo Bocanegra (Callao)</text>
        </g>

        {/* Acopio Cusco */}
        <g opacity={isDimmed('Cusco')}>
          <circle cx="180" cy="350" r={activeRegion === 'Cusco' ? 8 : 4} fill="#FBC02D" stroke="white" strokeWidth="1" className="transition-all duration-300" />
          <text x="188" y="353" fontSize={activeRegion === 'Cusco' ? 12 : 8} fontWeight={activeRegion === 'Cusco' ? 'bold' : 'normal'} fill="#555">Cusco</text>
        </g>

        {/* Acopio Puno */}
        <g opacity={isDimmed('Puno')}>
          <circle cx="200" cy="380" r={activeRegion === 'Puno' ? 8 : 4} fill="#FBC02D" stroke="white" strokeWidth="1" className="transition-all duration-300" />
          <text x="208" y="383" fontSize={activeRegion === 'Puno' ? 12 : 8} fontWeight={activeRegion === 'Puno' ? 'bold' : 'normal'} fill="#555">Puno</text>
        </g>

        {/* Acopio Apurimac */}
        <g opacity={isDimmed('Apurímac')}>
          <circle cx="150" cy="340" r={activeRegion === 'Apurímac' ? 7 : 3} fill="#FBC02D" stroke="white" strokeWidth="1" className="transition-all duration-300" />
          <text x="110" y="343" fontSize={activeRegion === 'Apurímac' ? 11 : 8} fontWeight={activeRegion === 'Apurímac' ? 'bold' : 'normal'} fill="#555">Apurímac</text>
        </g>
        
        {/* Acopio Junin */}
        <g opacity={isDimmed('Junín')}>
          <circle cx="130" cy="280" r={activeRegion === 'Junín' ? 6 : 3} fill="#FBC02D" stroke="white" strokeWidth="1" className="transition-all duration-300" />
          <text x="140" y="283" fontSize={activeRegion === 'Junín' ? 11 : 8} fontWeight={activeRegion === 'Junín' ? 'bold' : 'normal'} fill="#555">Junín</text>
        </g>
      </svg>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('resumen');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // --- ESTADOS GLOBALES DE FILTRO ---
  const [selectedYear, setSelectedYear] = useState('2023');
  const [selectedRegion, setSelectedRegion] = useState('Todas');

  // Obtener datos dinámicamente según el año seleccionado
  const currentData = db[selectedYear];

  // Filtrar datos de producción según la región seleccionada
  const filteredProduccion = currentData.produccion.filter(item => 
    selectedRegion === 'Todas' ? true : item.region === selectedRegion
  );

  // Lista de Regiones disponibles en los datos
  const regionsList = ['Todas', 'Cusco', 'Puno', 'Apurímac', 'Norte', 'Junín'];

  // --- CONTENIDO DE LAS PESTAÑAS ---

  const renderResumen = () => (
    <div className="space-y-6 animate-fadeIn">
      {/* Barra de Filtros Funcional */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-3">
          {/* Selector de AÑO */}
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={14} className="text-gray-500" />
             </div>
             <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="pl-9 pr-8 py-1.5 bg-gray-50 border border-gray-300 rounded text-sm text-gray-700 focus:ring-[#1B5E20] focus:border-[#1B5E20] outline-none cursor-pointer appearance-none font-medium hover:bg-gray-100 transition-colors shadow-sm"
             >
                <option value="2021">Año: 2021</option>
                <option value="2022">Año: 2022</option>
                <option value="2023">Año: 2023</option>
             </select>
             <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
               <ChevronDown size={14} className="text-gray-500" />
             </div>
          </div>

          {/* Selector de REGIÓN */}
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapIcon size={14} className="text-gray-500" />
             </div>
             <select 
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="pl-9 pr-8 py-1.5 bg-gray-50 border border-gray-300 rounded text-sm text-gray-700 focus:ring-[#1B5E20] focus:border-[#1B5E20] outline-none cursor-pointer appearance-none font-medium hover:bg-gray-100 transition-colors shadow-sm"
             >
                {regionsList.map(region => (
                  <option key={region} value={region}>Región: {region}</option>
                ))}
             </select>
             <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
               <ChevronDown size={14} className="text-gray-500" />
             </div>
          </div>
        </div>
        <button className="flex items-center gap-2 text-sm text-[#1B5E20] font-medium hover:underline">
          <Download size={14} /> Exportar Reporte PDF
        </button>
      </div>

      {/* KPIs Cards (Dinámicos - Muestran Globales por contexto de dashboard ejecutivo) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {currentData.kpi.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wide">{kpi.title}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{kpi.value}</h3>
              </div>
              <div className={`p-2 rounded-full ${kpi.bg}`}>
                <kpi.icon size={20} className={kpi.color} />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs">
              <span className={`font-medium ${kpi.trend === 'up' ? 'text-green-600' : kpi.trend === 'down' ? 'text-red-600' : 'text-gray-500'}`}>
                {kpi.change}
              </span>
              <span className="text-gray-400 ml-1"> en {selectedYear}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Gráficos Principales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Evolución (Histórico) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-[#1B5E20]" />
            Evolución Histórica (Contexto)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={dataEvolution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="año" />
                <YAxis yAxisId="left" orientation="left" stroke="#1B5E20" />
                <YAxis yAxisId="right" orientation="right" stroke="#F9A825" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar yAxisId="left" dataKey="exportaciones" name="Volumen (TM)" fill="#1B5E20" barSize={40} radius={[4,4,0,0]} />
                <Line yAxisId="right" type="monotone" dataKey="margen" name="Margen (%)" stroke="#F9A825" strokeWidth={3} dot={{r: 4}} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Treemap de Productos (Dinámico) */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Coffee size={18} className="text-[#5D4037]" />
            Mix de Productos ({selectedYear})
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={currentData.productos}
                dataKey="size"
                aspectRatio={4 / 3}
                stroke="#fff"
                content={({ root, depth, x, y, width, height, index, name }) => (
                  <g>
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      style={{
                        fill: currentData.productos[index % currentData.productos.length].fill,
                        stroke: '#fff',
                        strokeWidth: 2,
                        strokeOpacity: 1,
                      }}
                    />
                    {width > 50 && height > 30 && (
                      <text x={x + width / 2} y={y + height / 2} textAnchor="middle" fill="#fff" fontSize={12} fontWeight="bold">
                        {name}
                      </text>
                    )}
                  </g>
                )}
              >
                <Tooltip />
              </Treemap>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProduccion = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
            <div>
              <h2 className="text-xl font-bold text-[#1B5E20]">Análisis de Producción Regional ({selectedYear})</h2>
              <p className="text-sm text-gray-500 mt-1">Foco: Eficiencia operativa y costos en zonas de acopio</p>
            </div>
            
            {/* Filtro de Región replicado aquí para facilidad de uso */}
            <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
               <span className="text-xs font-bold text-gray-500 uppercase">Filtrar Vista:</span>
               <select 
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="bg-white border border-gray-300 text-gray-700 text-sm rounded px-2 py-1 outline-none focus:border-[#1B5E20]"
               >
                  {regionsList.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
               </select>
            </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* MAPA INTERACTIVO */}
          <PeruMapEnterprise activeRegion={selectedRegion} />
          
          <div className="space-y-6">
            <div className="h-[220px] bg-gray-50 p-4 rounded-lg border border-gray-100">
              <h4 className="font-semibold text-gray-700 mb-2 text-sm flex justify-between">
                <span>Volumen Acopiado por Región (TM)</span>
                {selectedRegion !== 'Todas' && <span className="text-xs text-[#1B5E20] font-bold bg-green-100 px-2 py-0.5 rounded">Filtro Activo: {selectedRegion}</span>}
              </h4>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredProduccion} layout="vertical" margin={{left: 40}}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="region" type="category" width={100} tick={{fontSize: 10}} interval={0} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="volumen" fill="#1B5E20" radius={[0, 4, 4, 0]} barSize={filteredProduccion.length === 1 ? 40 : 16} />
                </BarChart>
              </ResponsiveContainer>
              {filteredProduccion.length === 0 && (
                 <div className="text-center text-xs text-gray-400 mt-2">No hay datos para esta selección</div>
              )}
            </div>

            <div className="h-[220px] bg-gray-50 p-4 rounded-lg border border-gray-100">
              <h4 className="font-semibold text-gray-700 mb-2 text-sm">Eficiencia vs Costo Operativo</h4>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={filteredProduccion}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="region" tick={{fontSize: 10}} interval={0} />
                  <YAxis yAxisId="left" orientation="left" label={{ value: 'Eficiencia %', angle: -90, position: 'insideLeft', fontSize: 10 }} />
                  <YAxis yAxisId="right" orientation="right" domain={[100, 160]} label={{ value: 'Costo ($)', angle: 90, position: 'insideRight', fontSize: 10 }} />
                  <Tooltip />
                  <Bar yAxisId="left" dataKey="eficiencia" fill="#81C784" barSize={filteredProduccion.length === 1 ? 60 : 30} />
                  <Line yAxisId="right" type="monotone" dataKey="costo" stroke="#D84315" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderExportaciones = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">Rendimiento por Mercado ({selectedYear})</h3>
            <div className="flex items-center gap-2">
               <span className="text-xs text-gray-400 font-medium">Viendo: {selectedYear}</span>
               <button className="text-sm text-[#1B5E20] font-medium flex items-center gap-1 hover:bg-green-50 px-2 py-1 rounded">
                 <Filter size={14} /> Filtrar
               </button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentData.exportaciones}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="pais" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="valor" name="Valor FOB (USD)" fill="#5D4037" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Perfil de Calidad</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={dataCalidad}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#666' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                <Radar name="Lote Actual" dataKey="A" stroke="#1B5E20" fill="#1B5E20" fillOpacity={0.6} />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Tabla Detallada (Dinámica) */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-700 flex items-center gap-2">
            <TableIcon size={16} /> Detalle de Operaciones Comerciales - {selectedYear}
          </h3>
          <span className="text-xs text-gray-500">Mostrando top registros</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3">País Destino</th>
                <th className="px-6 py-3 text-right">Volumen (TM)</th>
                <th className="px-6 py-3 text-right">Precio Prom (USD/qq)</th>
                <th className="px-6 py-3 text-right">Valor Total (USD)</th>
                <th className="px-6 py-3 text-center">Estado</th>
              </tr>
            </thead>
            <tbody>
              {currentData.exportaciones.map((row, i) => (
                <tr key={i} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{row.pais}</td>
                  <td className="px-6 py-4 text-right">{row.volumen.toLocaleString()}</td>
                  <td className="px-6 py-4 text-right">{row.precio_prom}</td>
                  <td className="px-6 py-4 text-right font-bold text-[#1B5E20]">${row.valor.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Completado</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderSostenibilidad = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-green-50 p-4 rounded-lg border border-green-200 mb-2">
        <div>
          <h2 className="text-xl font-bold text-[#1B5E20] flex items-center gap-2">
            <Leaf className="text-green-600" /> Programa CEYS (Cafés Especiales y Sostenibles)
          </h2>
          <p className="text-sm text-gray-600 mt-1">Impacto social y ambiental ({selectedYear})</p>
        </div>
        <div className="mt-2 md:mt-0 flex gap-2">
           <span className="px-3 py-1 bg-white rounded-full border border-green-200 text-xs font-bold text-green-700 flex items-center gap-1">
             <Heart size={12} className="fill-green-700" /> Misión: Sostenibilidad
           </span>
        </div>
      </div>

      {/* KPI Cards Sostenibilidad */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Inversión Total", value: selectedYear === '2023' ? "$305,000" : selectedYear === '2022' ? "$250,000" : "$180,000", sub: "Presupuesto anual CEYS", icon: DollarSign, color: "text-green-700", bg: "bg-green-100" },
          { title: "Familias Beneficiadas", value: selectedYear === '2023' ? "2,145" : selectedYear === '2022' ? "1,550" : "1,200", sub: "En programas activos", icon: Users, color: "text-blue-700", bg: "bg-blue-100" },
          { title: "Hectáreas Certificadas", value: selectedYear === '2023' ? "4,200 ha" : selectedYear === '2022' ? "3,100 ha" : "2,500 ha", sub: "Orgánico & Rainforest", icon: MapIcon, color: "text-amber-700", bg: "bg-amber-100" },
          { title: "Mujeres Líderes", value: selectedYear === '2023' ? "420" : selectedYear === '2022' ? "350" : "250", sub: "Comités organizados", icon: Award, color: "text-pink-700", bg: "bg-pink-100" },
        ].map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
             <div className="flex justify-between items-center">
               <div>
                 <p className="text-xs text-gray-500 font-bold uppercase">{kpi.title}</p>
                 <h3 className="text-2xl font-bold text-gray-800 my-1">{kpi.value}</h3>
                 <p className="text-xs text-gray-500">{kpi.sub}</p>
               </div>
               <div className={`p-3 rounded-full ${kpi.bg}`}>
                 <kpi.icon size={22} className={kpi.color} />
               </div>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gráfico de Barras: Beneficiarios por Programa */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
           <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
             <Users size={18} className="text-[#1B5E20]" />
             Beneficiarios por Programa ({selectedYear})
           </h3>
           <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={currentData.programas} layout="vertical" margin={{left: 40}}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                 <XAxis type="number" />
                 <YAxis dataKey="programa" type="category" width={120} tick={{fontSize: 11}} />
                 <Tooltip />
                 <Legend />
                 <Bar dataKey="beneficiarios" name="Productores" fill="#1B5E20" radius={[0, 4, 4, 0]} barSize={25} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Gráfico de Pie: Certificaciones */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
           <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
             <Award size={18} className="text-[#F9A825]" />
             Mix de Certificaciones
           </h3>
           <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={currentData.certificaciones}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={80}
                   paddingAngle={5}
                   dataKey="value"
                 >
                   {currentData.certificaciones.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.fill} />
                   ))}
                 </Pie>
                 <Tooltip />
                 <Legend verticalAlign="bottom" height={36} />
               </PieChart>
             </ResponsiveContainer>
           </div>
           <p className="text-xs text-center text-gray-500 mt-2">Distribución porcentual</p>
        </div>
      </div>

      {/* Gráfico de Evolución de Impacto */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Sprout size={18} className="text-[#5D4037]" />
          Crecimiento Acumulado de Impacto
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentData.impacto}>
              <defs>
                <linearGradient id="colorFam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1B5E20" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#1B5E20" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorHec" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F9A825" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#F9A825" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="año" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="familias" name="Familias Beneficiadas" stroke="#1B5E20" fillOpacity={1} fill="url(#colorFam)" />
              <Area type="monotone" dataKey="hectareas" name="Hectáreas Certificadas" stroke="#F9A825" fillOpacity={1} fill="url(#colorHec)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans text-gray-900">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Sidebar Profesional */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-72 bg-[#1B5E20] text-white transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200 z-50 shadow-2xl flex flex-col`}>
        {/* Header Logo */}
        <div className="h-16 flex items-center px-6 bg-[#144418] shadow-sm">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-[#1B5E20] font-bold text-xl mr-3">P</div>
          <div>
            <h1 className="font-bold text-lg tracking-wide">PERHUSA BI</h1>
            <p className="text-[10px] text-green-300 uppercase tracking-wider">Enterprise Analytics</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {[
            { id: 'resumen', label: 'Resumen Ejecutivo', icon: LayoutDashboard },
            { id: 'produccion', label: 'Producción & Acopio', icon: MapIcon },
            { id: 'exportaciones', label: 'Exportaciones Globales', icon: Ship },
            { id: 'sostenibilidad', label: 'Sostenibilidad (CEYS)', icon: Leaf },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-white/10 text-white border-l-4 border-[#FFB300]' 
                  : 'text-green-100 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={18} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Footer Equipo */}
        <div className="p-4 bg-[#0D3310] text-[11px] text-green-200/80 border-t border-[#1E5023]">
          <p className="font-bold text-white mb-2 flex items-center gap-1">
             <Users size={12} /> EQUIPO PROYECTO UNSAAC
          </p>
          <ul className="space-y-1 pl-1">
             <li>• Yeison Emerson Ccoscco Chahua</li>
             <li>• Jose Antonio Sullca Aquino</li>
             <li>• Ronaldo Ticona Jancco</li>
             <li>• José Alexander Quispe Salas</li>
             <li>• Ccahuantico Ninameza L.F.</li>
          </ul>
          <div className="mt-3 pt-3 border-t border-white/10 text-center text-white/40">
            Análisis de Datos Empresariales 2025
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white shadow-sm border-b border-gray-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700">
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-bold text-gray-800 hidden sm:block">
              {activeTab === 'resumen' && 'Tablero de Control Gerencial'}
              {activeTab === 'produccion' && 'Operaciones: Acopio y Plantas'}
              {activeTab === 'exportaciones' && 'Inteligencia Comercial'}
              {activeTab === 'sostenibilidad' && 'Impacto Social y Ambiental'}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-semibold text-gray-700">Admin User</span>
              <span className="text-xs text-gray-500">Gerencia General</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#E8F5E9] border border-[#C8E6C9] flex items-center justify-center text-[#1B5E20] font-bold">
              GM
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'resumen' && renderResumen()}
            {activeTab === 'produccion' && renderProduccion()}
            {activeTab === 'exportaciones' && renderExportaciones()}
            {activeTab === 'sostenibilidad' && renderSostenibilidad()}
          </div>
        </div>
      </main>
    </div>
  );
}