import React, { createContext, useState, useCallback, useContext, useMemo, ReactNode } from 'react';
import { fetchDashboardData } from '../services/api';
import { IKPIS, IChartData } from '../types';

interface IFilters {
  startDate: string;
  endDate: string;
  region: string;
  destino: string;
}

interface IFilterContext {
  filters: IFilters;
  setFilters: React.Dispatch<React.SetStateAction<IFilters>>;
  kpis: IKPIS | null;
  chartData: IChartData[];
  loading: boolean;
  error: string | null;
  fetchData: (filters: IFilters) => void;
  initialFilters: IFilters;
}

const FilterContext = createContext<IFilterContext | undefined>(undefined);

/**
 * Hook para acceder al contexto de filtros
 * Debe usarse dentro de un FilterProvider
 */
export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};

/**
 * Proveedor del contexto de filtros
 * Maneja el estado global de filtros, datos del dashboard y loading/error states
 */
export const FilterProvider = ({ children }: { children: ReactNode }) => {
  // Filtros iniciales (sin filtros aplicados)
  const initialFilters: IFilters = useMemo(() => ({
    startDate: '',
    endDate: '',
    region: '',
    destino: '',
  }), []);

  // Estados
  const [filters, setFilters] = useState<IFilters>(initialFilters);
  const [kpis, setKpis] = useState<IKPIS | null>(null);
  const [chartData, setChartData] = useState<IChartData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Función para obtener datos del dashboard
   * Memoizada con useCallback para evitar recreaciones
   */
  const fetchData = useCallback(async (currentFilters: IFilters) => {
    setLoading(true);
    setError(null);

    try {
      const { kpis, chartData } = await fetchDashboardData(currentFilters);
      setKpis(kpis);
      setChartData(chartData);
    } catch (error) {
      // Manejo de errores mejorado
      const errorMessage = error instanceof Error
        ? error.message
        : 'Error desconocido al cargar los datos';

      setError(errorMessage);
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Value del contexto memoizado
   * Solo se recrea cuando cambian las dependencias
   * Esto previene re-renders innecesarios en consumidores
   */
  const value = useMemo(() => ({
    filters,
    setFilters,
    kpis,
    chartData,
    loading,
    error,
    fetchData,
    initialFilters
  }), [filters, kpis, chartData, loading, error, fetchData, initialFilters]);

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
};
