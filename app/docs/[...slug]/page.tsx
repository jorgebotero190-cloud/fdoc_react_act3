'use client';
import { useParams } from 'next/navigation';

export default function DocsPage() {
  const params = useParams();
  const slug = params?.slug as string[] | string | undefined;
  const segments = Array.isArray(slug) ? slug : slug ? [slug] : [];
  const path = segments.join('/');
  
  return (
    <div className="container mx-auto p-12 text-yellow-600">
      <h1 className="bg-red-700 text-7xl font-bold mb-4">Documentación</h1>
      <div className="bg-blue-700 p-4 rounded-lg mb-4">
        <p className='bg-blue-700 text-3xl' ><strong>Ruta actual:</strong> /docs/{path}</p>
        <p className='text-3xl' ><strong>Segmentos:</strong> {JSON.stringify(segments)}</p>
      </div>
      <div className="bg-pink-300 prose text-4xl">
        <h2>Contenido de la documentación</h2>
        <p>Esta es la página para: {path}</p>
      </div>
    </div>
  );
}
