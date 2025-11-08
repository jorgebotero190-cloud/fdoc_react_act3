'use client';
import { useParams } from 'next/navigation';

export default function CategoryProduct() {
  const params = useParams();
  const category = params?.category as string;
  const id = params?.id as string;
  return (
    <div className="bg-purple-400 container mx-auto p-8 ">
      <h1 className="bg-pink-600 text-4xl text-green-500 font-bold mb-4">
        Producto {id} en {category}
      </h1>
      <p className='text-2xl rounded-lg '>Categoría: {category}</p>
      <p className='text-4xl font-bold'>ID del producto: {id}</p>
    </div>
  );
}
