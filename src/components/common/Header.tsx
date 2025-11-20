import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Users, BookmarkPlus, Menu, X } from 'lucide-react';
import { useUIStore } from '../../store';

export const Header: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const location = useLocation();
  
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/livros')) return 'Livros';
    if (path.includes('/autores')) return 'Autores';
    if (path.includes('/generos')) return 'Gêneros';
    return 'Biblioteca Online';
  };
  
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 lg:hidden"
          >
            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <div className="flex items-center ml-4 lg:ml-0">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <h1 className="ml-2 text-2xl font-bold text-gray-900">Biblioteca Online</h1>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center space-x-8">
          
        </div>
        
        <div className="flex items-center">
          <span className="text-sm text-gray-500 hidden sm:block">
            {getPageTitle()}
          </span>
        </div>
      </div>
    </header>
  );
};