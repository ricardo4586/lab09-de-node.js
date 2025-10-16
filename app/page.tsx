'use client'; 

import React, { useState, useEffect } from 'react';

// Definición de tipos y datos simulados
interface Post {
  id: number;
  slug: string;
  title: string;
  author: string;
  category: string;
  description: string;
  content: string;
}

const posts: Post[] = [
  {
    id: 1,
    slug: 'introduccion-a-react-y-nextjs',
    title: 'Introducción a React y Next.js',
    author: 'Elena Rivas',
    category: 'Desarrollo Web',
    description: 'Una visión general de cómo React y Next.js han cambiado el desarrollo frontend moderno.',
    content: 'React es una biblioteca de JavaScript para construir interfaces de usuario. Next.js es un framework que se construye sobre React, añadiendo funcionalidades como enrutamiento basado en archivos, API Routes y, fundamentalmente, la capacidad de renderizado híbrido (CSR/SSR/SSG), que estamos explorando en esta tarea.',
  },
  {
    id: 2,
    slug: 'los-beneficios-del-ssr',
    title: 'Los Beneficios del Server-Side Rendering (SSR)',
    author: 'Carlos Soto',
    category: 'Rendimiento',
    description: 'Explorando cómo el SSR mejora el SEO y la velocidad de carga inicial de nuestras aplicaciones.',
    content: 'El Server-Side Rendering (SSR) permite que el servidor web envíe una página HTML completamente renderizada al cliente. Esto es crucial para el SEO, ya que los motores de búsqueda pueden indexar el contenido de inmediato, y mejora el Perceived Load Time para el usuario.',
  },
  {
    id: 3,
    slug: 'tecnicas-de-filtrado-eficiente-en-el-cliente', // Slug corregido para consistencia
    title: 'Técnicas de Filtrado Eficiente en el Cliente (CSR)',
    author: 'Elena Rivas',
    category: 'Frontend',
    description: 'Uso de useState y useEffect para implementar un filtrado rápido y reactivo sin recargar la página.',
    content: 'El filtrado del lado del cliente (CSR) es ideal para listas grandes donde la interactividad es clave. Utilizamos `useState` para manejar el término de búsqueda y `useEffect` para re-ejecutar la lógica de filtrado cuando el término cambia, garantizando una experiencia de usuario fluida.',
  },
  {
    id: 4,
    slug: 'el-futuro-de-los-frameworks-javascript',
    title: 'El Futuro de los Frameworks JavaScript',
    author: 'Carlos Soto',
    category: 'Desarrollo Web',
    description: 'Una mirada a las tendencias emergentes, como RSC y la modularización.',
    content: 'La evolución de los frameworks se centra en la optimización del bundle size y la minimización del JavaScript enviado al cliente. Tecnologías como React Server Components (RSC) buscan llevar más lógica al servidor, mejorando aún más el rendimiento.',
  },
  {
    id: 5,
    slug: 'guia-de-tailwind-para-principiantes',
    title: 'Guía Rápida de Tailwind CSS para un Diseño Ágil',
    author: 'Ana Martínez',
    category: 'Frontend',
    description: 'Aprende a construir interfaces atractivas usando clases utilitarias de Tailwind.',
    content: 'Tailwind CSS es un framework de CSS de primera utilidad que permite construir diseños complejos directamente en tu marcado HTML, sin salir de tu archivo de componentes. Esto acelera el proceso de diseño y facilita el mantenimiento de la consistencia visual.',
  },
];


// Componente para una tarjeta de publicación en la lista
const PostCard = ({ post }: { post: Post }) => (
  <a 
    href={`/post/${post.slug}`} // Navegación a la página de detalle SSR
    className="block p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-indigo-500"
  >
    <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-2">
      {post.category}
    </span>
    <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-indigo-600 transition duration-300 line-clamp-2">
      {post.title}
    </h2>
    <p className="text-sm text-gray-600 mb-3 line-clamp-3">
      {post.description}
    </p>
    <p className="text-xs text-gray-400 mt-2">
      Autor: <span className="font-medium text-gray-700">{post.author}</span>
    </p>
  </a>
);

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'title' | 'author' | 'category'>('title');
  const [filteredPosts, setFilteredPosts] = useState<Post[]>(posts);

  // Lógica de filtrado (CSR)
  useEffect(() => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase().trim();

    if (!lowerCaseSearchTerm) {
      setFilteredPosts(posts);
      return;
    }

    const results = posts.filter(post => {
      let valueToFilter = '';
      
      switch (filterType) {
        case 'author':
          valueToFilter = post.author;
          break;
        case 'category':
          valueToFilter = post.category;
          break;
        case 'title':
        default:
          valueToFilter = post.title;
          break;
      }
      
      return valueToFilter.toLowerCase().includes(lowerCaseSearchTerm);
    });

    setFilteredPosts(results);
  }, [searchTerm, filterType]);


  return (
    <div className="p-0">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center sm:text-left border-b pb-2 border-indigo-200">
        Publicaciones Recientes
      </h1>
      
      {/* Controles de Filtro (CSR) */}
      <div className="bg-white p-6 rounded-xl shadow-xl mb-10 flex flex-col md:flex-row gap-4 items-center">
        <label htmlFor="filter-select" className="text-gray-700 font-medium whitespace-nowrap">Buscar por:</label>
        <select
          id="filter-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value as 'title' | 'author' | 'category')}
          className="flex-shrink-0 p-3 border-2 border-gray-300 rounded-lg text-gray-700 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 cursor-pointer w-full md:w-auto"
        >
          <option value="title">Título</option>
          <option value="author">Autor</option>
          <option value="category">Categoría</option>
        </select>

        <input
          type="text"
          placeholder={`Escribe para buscar por ${filterType}...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 border-2 border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
        />
      </div>
      
      {/* Lista de Publicaciones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
        ) : (
          <div className="text-center col-span-full py-16 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500 text-xl font-medium">
              No se encontraron publicaciones que coincidan con la búsqueda "{searchTerm}".
            </p>
          </div>
        )}
      </div>
    </div>
  );
}