import React, { useEffect, useCallback } from 'react';
import { FiDollarSign, FiPackage, FiTrendingUp, FiAlertCircle, FiRefreshCw } from 'react-icons/fi';
import KPICard from './components/KPICard';
import ExportTrendChart from './components/ExportTrendChart';
import Layout from './components/Layout';
import { useFilters } from './contexts/FilterContext';

/**
 * Componente principal de la aplicación
 * Muestra el dashboard con KPIs y gráficos de exportaciones
 */
function App() {
  const {
    filters,
    setFilters,
    kpis,
    chartData,
    loading,
    error,
    fetchData,
    initialFilters
  } = useFilters();

  // Cargar datos iniciales al montar el componente
  useEffect(() => {
    fetchData(initialFilters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Solo ejecutar una vez al montar

  /**
   * Manejador de cambios en los inputs de filtros
   * Memoizado para evitar recreaciones innecesarias
   */
  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  }, [setFilters]);

  /**
   * Aplicar filtros y obtener nuevos datos
   */
  const handleFilter = useCallback(() => {
    fetchData(filters);
  }, [fetchData, filters]);

  /**
   * Limpiar filtros y resetear datos
   */
  const clearFilter = useCallback(() => {
    setFilters(initialFilters);
    fetchData(initialFilters);
  }, [setFilters, fetchData, initialFilters]);

  /**
   * Reintentar carga de datos en caso de error
   */
  const handleRetry = useCallback(() => {
    fetchData(filters);
  }, [fetchData, filters]);

  return (
    <Layout>
      <div className="p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Dashboard Principal - PERHUSA S.A.C.
        </h1>

        {/* Panel de Filtros */}
        <div className="bg-surface p-4 rounded-lg shadow-md mb-8">
          <h2 className="text-lg font-semibold text-secondary mb-3">Filtros de Búsqueda</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label htmlFor="startDate" className="text-sm font-medium text-secondary block mb-1">
                Fecha Inicio
              </label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={filters.startDate}
                onChange={handleFilterChange}
                disabled={loading}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            <div>
              <label htmlFor="endDate" className="text-sm font-medium text-secondary block mb-1">
                Fecha Fin
              </label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={filters.endDate}
                onChange={handleFilterChange}
                disabled={loading}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            <div>
              <label htmlFor="region" className="text-sm font-medium text-secondary block mb-1">
                Región
              </label>
              <select
                id="region"
                name="region"
                value={filters.region}
                onChange={handleFilterChange}
                disabled={loading}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Todas las regiones</option>
                <option value="Cusco">Cusco</option>
                <option value="Puno">Puno</option>
              </select>
            </div>

            <div>
              <label htmlFor="destino" className="text-sm font-medium text-secondary block mb-1">
                Destino
              </label>
              <select
                id="destino"
                name="destino"
                value={filters.destino}
                onChange={handleFilterChange}
                disabled={loading}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Todos los destinos</option>
                <option value="USA">USA</option>
                <option value="Alemania">Alemania</option>
              </select>
            </div>

            <div className="flex items-end gap-2">
              <button
                onClick={handleFilter}
                disabled={loading}
                className="bg-primary text-white px-4 py-2 rounded-md shadow-sm hover:bg-blue-800 w-full transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading && <FiRefreshCw className="animate-spin" />}
                Filtrar
              </button>
              <button
                onClick={clearFilter}
                disabled={loading}
                className="bg-secondary text-white px-4 py-2 rounded-md shadow-sm hover:bg-gray-600 w-full transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Limpiar
              </button>
            </div>
          </div>
        </div>

        {/* Estado de Carga */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <FiRefreshCw className="animate-spin text-primary text-5xl mb-4" />
            <p className="text-lg text-gray-600">Cargando datos del dashboard...</p>
          </div>
        )}

        {/* Estado de Error */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <FiAlertCircle className="text-red-500 text-3xl flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-red-800 mb-2">
                  Error al cargar los datos
                </h3>
                <p className="text-red-700 mb-4">{error}</p>
                <button
                  onClick={handleRetry}
                  className="bg-red-600 text-white px-4 py-2 rounded-md shadow-sm hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <FiRefreshCw />
                  Reintentar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contenido del Dashboard */}
        {!loading && !error && kpis && (
          <>
            {/* Grid de KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <KPICard
                icon={<FiDollarSign />}
                title="Ingresos Totales (USD)"
                value={`$${kpis.ingresos_totales_usd.valor.toLocaleString()}`}
                description={kpis.ingresos_totales_usd.descripcion}
              />
              <KPICard
                icon={<FiPackage />}
                title="Volumen Total Exportado"
                value={`${kpis.volumen_total_exportado_kg.valor.toLocaleString()} kg`}
                description={kpis.volumen_total_exportado_kg.descripcion}
              />
              <KPICard
                icon={<FiTrendingUp />}
                title="Eficiencia Promedio"
                value={`${kpis.eficiencia_promedio_produccion_porcentaje.valor}%`}
                description={kpis.eficiencia_promedio_produccion_porcentaje.descripcion}
              />
            </div>

            {/* Gráfico de Tendencias */}
            <div className="grid grid-cols-1">
              <ExportTrendChart data={chartData} />
            </div>
          </>
        )}

        {/* Mensaje cuando no hay datos */}
        {!loading && !error && kpis && chartData.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mt-4">
            <p className="text-yellow-800 text-center">
              No se encontraron datos para los filtros seleccionados.
              Intenta ajustar los criterios de búsqueda.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default App;
