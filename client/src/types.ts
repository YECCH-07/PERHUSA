// =================================================================
// Type Definitions for PERHUSA S.A.C. Dashboard
// =================================================================

// Structure for a single KPI value
export interface IKPIValue {
  valor: number;
  descripcion: string;
}

// Structure for the entire KPI object from the /api/kpis endpoint
export interface IKPIS {
  ingresos_totales_usd: IKPIValue;
  volumen_total_exportado_kg: IKPIValue;
  precio_promedio_por_kg_usd: IKPIValue;
  eficiencia_promedio_produccion_porcentaje: IKPIValue;
  sostenibilidad_promedio_puntuacion: IKPIValue;
}

// Structure for a single export record from the /api/exports endpoint
export interface IExport {
  id_exportacion: number;
  fecha_exportacion: string;
  destino: string;
  volumen_exportado_kg: number;
  valor_venta_usd: number;
  region: string;
  producto: string;
  fecha_produccion: string;
}

// Structure for the data points used in the chart
export interface IChartData {
  name: string;
  'Volumen (kg)': number;
  'Ingresos (USD)': number;
}
