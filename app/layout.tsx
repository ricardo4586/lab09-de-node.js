import React from 'react';

// Metadatos para SEO y título de la aplicación
export const metadata = {
  title: 'Mini Blog Next.js (CSR & SSR)',
  description: 'Aplicación de mini blog para demostrar CSR y SSR en Next.js App Router.',
};

// Componente RootLayout que envuelve toda la aplicación
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* CARGA DEL CDN DE TAILWIND CSS: NECESARIO PARA QUE LOS ESTILOS SE VEAN CORRECTAMENTE */}
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      
      {/* Aplicamos estilos globales al body */}
      <body className="font-sans bg-gray-50 text-gray-800 antialiased min-h-screen">
        
        {/* Encabezado fijo */}
        <header className="bg-white shadow-md">
          <nav className="max-w-4xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <a href="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-800 transition duration-150">
              Mi Blog Dinámico
            </a>
          </nav>
        </header>
        
        {/* Contenedor principal que centra el contenido de las páginas CSR y SSR */}
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          {children}
        </div>
        
        {/* Pie de página */}
        <footer className="w-full text-center py-4 text-sm text-gray-500 mt-10">
            <p>&copy; {new Date().getFullYear()} Mini Blog Next.js. Implementación de CSR y SSR.</p>
        </footer>
      </body>
    </html>
  );
}