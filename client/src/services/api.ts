import { IKPIS, IExport, IChartData } from '../types';

interface IFilters {
  startDate?: string;
  endDate?: string;
  region?: string;
  destino?: string;
}

// Obtener URL base de la API desde variables de entorno
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

/**
 * Función auxiliar para construir query string desde filtros
 */
function buildQueryString(filters: IFilters): string {
  const params = new URLSearchParams();
  if (filters.startDate) params.append('startDate', filters.startDate);
  if (filters.endDate) params.append('endDate', filters.endDate);
  if (filters.region) params.append('region', filters.region);
  if (filters.destino) params.append('destino', filters.destino);
  return params.toString();
}

/**
 * Obtiene los datos del dashboard (KPIs y exportaciones)
 * @param currentFilters - Filtros aplicados
 * @returns Objeto con kpis y chartData
 */
export const fetchDashboardData = async (currentFilters: IFilters): Promise<{ kpis: IKPIS, chartData: IChartData[] }> => {
  const queryString = buildQueryString(currentFilters);
  const kpiUrl = `${API_BASE_URL}/kpis?${queryString}`;
  const exportsUrl = `${API_BASE_URL}/exports?${queryString}`;

  try {
    const [kpisResponse, exportsResponse] = await Promise.all([
      fetch(kpiUrl),
      fetch(exportsUrl)
    ]);

    // Validar respuestas
    if (!kpisResponse.ok) {
      throw new Error(`Error al obtener KPIs: ${kpisResponse.status} ${kpisResponse.statusText}`);
    }

    if (!exportsResponse.ok) {
      throw new Error(`Error al obtener exportaciones: ${exportsResponse.status} ${exportsResponse.statusText}`);
    }

    const kpisData: { data: IKPIS } = await kpisResponse.json();
    const exportsData: { data: IExport[] } = await exportsResponse.json();

    // Procesar datos para el gráfico de tendencias
    const processedChartData = exportsData.data.reduce((acc: { [key: number]: IChartData }, item: IExport) => {
      const year = new Date(item.fecha_exportacion).getFullYear();
      if (!acc[year]) {
        acc[year] = { name: year.toString(), 'Volumen (kg)': 0, 'Ingresos (USD)': 0 };
      }
      acc[year]['Volumen (kg)'] += item.volumen_exportado_kg;
      acc[year]['Ingresos (USD)'] += item.valor_venta_usd;
      return acc;
    }, {});

    const chartData: IChartData[] = Object.values(processedChartData).sort(
      (a, b) => parseInt(a.name) - parseInt(b.name)
    );

    return { kpis: kpisData.data, chartData };

  } catch (error) {
    // Propagar el error con un mensaje más descriptivo
    if (error instanceof Error) {
      throw new Error(`Error al obtener datos del dashboard: ${error.message}`);
    }
    throw new Error('Error desconocido al obtener datos del dashboard');
  }
};
