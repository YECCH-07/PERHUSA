import React, { memo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { IChartData } from '../types';

/**
 * Props para el Tooltip customizado del gráfico
 */
interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    dataKey: string;
    color: string;
  }>;
  label?: string;
}

/**
 * Tooltip personalizado para mostrar datos del gráfico
 * Memoizado para evitar re-renders innecesarios
 */
const CustomTooltip = memo(({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length >= 2) {
    return (
      <div className="p-2 bg-surface shadow-lg rounded-md border border-gray-200">
        <p className="label text-secondary font-bold mb-1">{`Año ${label}`}</p>
        <p className="intro text-primary text-sm">
          {`${payload[0].name}: ${payload[0].value.toLocaleString()} kg`}
        </p>
        <p className="intro text-accent text-sm">
          {`${payload[1].name}: $${payload[1].value.toLocaleString()} USD`}
        </p>
      </div>
    );
  }

  return null;
});

CustomTooltip.displayName = 'CustomTooltip';

/**
 * Props para el componente ExportTrendChart
 */
interface ExportTrendChartProps {
  data: IChartData[];
}

/**
 * Componente de gráfico de barras para mostrar tendencias de exportaciones
 * Muestra volumen en kg e ingresos en USD por año
 * Memoizado para evitar re-renders cuando los datos no cambian
 *
 * @param data - Array de datos de exportaciones por año
 */
const ExportTrendChart = memo(({ data }: ExportTrendChartProps) => {
  // Mostrar mensaje si no hay datos
  if (!data || data.length === 0) {
    return (
      <div className="bg-surface shadow-lg rounded-lg p-4 m-2">
        <h3 className="text-base font-semibold text-secondary mb-4">
          Tendencia de Exportaciones
        </h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          <p>No hay datos disponibles para mostrar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface shadow-lg rounded-lg p-4 m-2">
      <h3 className="text-base font-semibold text-secondary mb-4">
        Tendencia de Exportaciones
      </h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 20,
              left: 10,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              stroke="#6b7280"
              label={{ value: 'Año', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              yAxisId="left"
              orientation="left"
              stroke="#1E40AF"
              label={{ value: 'Volumen (kg)', angle: -90, position: 'insideLeft' }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#10B981"
              label={{ value: 'Ingresos (USD)', angle: 90, position: 'insideRight' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            <Bar
              yAxisId="left"
              dataKey="Volumen (kg)"
              fill="#1E40AF"
              name="Volumen (kg)"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              yAxisId="right"
              dataKey="Ingresos (USD)"
              fill="#10B981"
              name="Ingresos (USD)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

ExportTrendChart.displayName = 'ExportTrendChart';

export default ExportTrendChart;
