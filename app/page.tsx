import NavigationButtons from './components/NavigationButtons';
import SearchForm from './components/SearchForm';

export default function Home() {
  return (
    <div className=" <bg-red-400 container mx-auto p-8">
      <h1 className="flex items-center justify-center text-yellow-500 text-5xl font-bold mb-4">Mi Tienda Online</h1>
      <p className="flex items-center justify-center text-yellow-500 text-lg mb-6">Bienvenido a nuestra tienda virtual</p>
      
      <NavigationButtons />
      <SearchForm />
      
      <div className="bg-blue-400 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Funcionalidades Implementadas</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Navegación con componente Link</li>
          <li>Navegación programática con useRouter</li>
          <li>Formulario de búsqueda con parámetros URL</li>
          <li>Botones de navegación (atrás, adelante, refrescar)</li>
        </ul>
      </div>
    </div>
  );
}
