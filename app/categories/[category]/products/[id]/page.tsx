'use client';
import { useParams } from 'next/navigation';

export default function ProductPage() {
  const params = useParams();
  const id = params?.id as string;
  return (
    <div className="container mx-auto p-8">
      <h1 className="bg-yellow-400 text-7xl font-bold mb-4">Producto #{id}</h1>
      <div className="bg-blue-500 p-6 rounded-lg">
        <h2 className="text-5xl font-semibold mb-2">Detalles del Producto</h2>
        <p><strong>ID:</strong> {id}</p>
        <p><strong>Precio:</strong> $99.99</p>
        <p><strong>Descripción:</strong>.Producto de alta calidad</p>
      </div>
    </div>
  );
}
