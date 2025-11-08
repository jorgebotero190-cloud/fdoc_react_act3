'use client';
import { useRouter } from 'next/navigation';

export default function NavigationButtons() {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('/');
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleGoForward = () => {
    router.forward();
  };

  const handleRefresh = () => {
    router.refresh();
  };

  return (
    <div className="bg-purple-400 p-4 rounded-lg mb-6">
      <h3 className="flex items-center justify-center text-4xl font-semibold mb-4">Navegación Programática</h3>
      <div className=" flex items-center justify-center flex-wrap gap-12">
        <button 
          onClick={handleGoHome}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Ir al Inicio
        </button>
        <button 
          onClick={handleGoBack}
          className="bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Atrás
        </button>
        <button 
          onClick={handleGoForward}
          className="bg-gray-800 text-black px-4 py-2 rounded hover:bg-gray-600"
        >
          Adelante
        </button>
        <button 
          onClick={handleRefresh}
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Refrescar
        </button>
      </div>
    </div>
  );
}
