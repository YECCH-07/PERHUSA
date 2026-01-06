import React, { ReactNode, memo } from 'react';

interface KPICardProps {
  icon: ReactNode;
  title: string;
  value: string | number;
  description: string;
}

/**
 * Componente de tarjeta para mostrar un KPI individual
 * Memoizado para evitar re-renders innecesarios cuando las props no cambian
 *
 * @param icon - Ícono a mostrar en la esquina superior derecha
 * @param title - Título del KPI
 * @param value - Valor numérico o string del KPI
 * @param description - Descripción del KPI
 */
const KPICard = memo(({ icon, title, value, description }: KPICardProps) => {
  return (
    <div className="bg-surface shadow-lg rounded-lg p-4 sm:p-6 flex flex-col justify-between transition-transform transform hover:scale-105">
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-semibold text-secondary truncate">
            {title}
          </h3>
          <div className="text-2xl text-gray-400" aria-hidden="true">
            {icon}
          </div>
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-primary my-2">
          {value}
        </p>
      </div>
      <p className="text-xs sm:text-sm text-gray-400">
        {description}
      </p>
    </div>
  );
});

// Nombre de display para debugging
KPICard.displayName = 'KPICard';

export default KPICard;
