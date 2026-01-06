import React, { ReactNode } from 'react';
import { FiHome, FiBarChart2, FiSettings } from 'react-icons/fi';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-primary text-white hidden md:flex flex-col">
        <div className="h-16 flex items-center justify-center text-2xl font-bold border-b border-blue-800">
          PERHUSA
        </div>
        <nav className="flex-1 px-2 py-4 space-y-2">
          <a href="#" className="flex items-center px-4 py-2 text-blue-200 hover:bg-blue-800 hover:text-white rounded-md">
            <FiHome className="mr-3" />
            Dashboard
          </a>
          <a href="#" className="flex items-center px-4 py-2 text-blue-200 hover:bg-blue-800 hover:text-white rounded-md">
            <FiBarChart2 className="mr-3" />
            Análisis
          </a>
          <a href="#" className="flex items-center px-4 py-2 text-blue-200 hover:bg-blue-800 hover:text-white rounded-md">
            <FiSettings className="mr-3" />
            Configuración
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-surface shadow-md md:hidden">
            <div className="h-16 flex items-center justify-between px-4">
                <div className="text-xl font-bold text-primary">PERHUSA</div>
                {/* Mobile menu button can go here */}
            </div>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
