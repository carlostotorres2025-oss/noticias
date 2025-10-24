import React from 'react';

type Page = 'home' | 'admin' | 'login';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: 'home' | 'admin') => void;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, isAuthenticated, onLogout }) => {
  const navLinkClasses = (page: Page) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      currentPage === page
        ? 'bg-primary-dark text-white'
        : 'text-gray-300 hover:bg-primary-light hover:text-white'
    }`;

  const mobileNavLinkClasses = (page: Page) =>
    `w-full text-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      currentPage === page
        ? 'bg-primary-dark text-white'
        : 'text-gray-300 hover:bg-primary-light hover:text-white'
    }`;


  return (
    <header className="bg-primary shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-white text-xl font-bold">Portal de Noticias</span>
          </div>
          <div className="flex items-center">
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button onClick={() => onNavigate('home')} className={navLinkClasses('home')}>
                  Inicio
                </button>
                <button onClick={() => onNavigate('admin')} className={navLinkClasses('admin')}>
                  Administración
                </button>
                {isAuthenticated && (
                   <button onClick={onLogout} className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 bg-accent hover:bg-red-700 hover:text-white transition-colors">
                    Cerrar Sesión
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Mobile Nav */}
      <div className="md:hidden flex flex-col items-center space-y-2 p-2 bg-primary-dark">
         <div className="w-full flex justify-around space-x-2">
            <button onClick={() => onNavigate('home')} className={mobileNavLinkClasses('home')}>
                Inicio
            </button>
            <button onClick={() => onNavigate('admin')} className={mobileNavLinkClasses('admin')}>
                Administración
            </button>
        </div>
        {isAuthenticated && (
            <button onClick={onLogout} className="w-full mt-2 px-3 py-2 rounded-md text-sm font-medium text-white bg-accent hover:bg-red-700 transition-colors">
                Cerrar Sesión
            </button>
        )}
      </div>
    </header>
  );
};

export default Header;