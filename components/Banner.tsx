import React from 'react';
import { CloseIcon } from './icons';

interface BannerProps {
  onClose: () => void;
}

const Banner: React.FC<BannerProps> = ({ onClose }) => {
  return (
    <div className="relative bg-gray-200 p-4 rounded-lg shadow-md mb-8 text-center" role="complementary" aria-label="Banner de Publicidad">
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-4">
        <img src="https://picsum.photos/seed/ad/200/50" alt="Publicidad" className="rounded"/>
        <div>
            <p className="font-bold text-gray-800">¡Anuncia con Nosotros!</p>
            <p className="text-sm text-gray-600">Llega a miles de lectores. Contáctanos para más información.</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 transition-colors"
        aria-label="Cerrar publicidad"
      >
        <CloseIcon className="h-5 w-5" />
      </button>
    </div>
  );
};

export default Banner;
