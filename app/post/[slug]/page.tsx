// app/post/[slug]/page.tsx

// Forzamos el Server-Side Rendering (SSR) en cada solicitud.
export const dynamic = 'force-dynamic';

// --- DATA SIMULADA (Debe ser idéntica a app/page.tsx) ---
type Post = {
    id: number;
    slug: string;
    title: string;
    author: string;
    category: string;
    description: string;
    content: string;
};

const posts: Post[] = [
    {
        id: 1,
        slug: 'introduccion-a-react-y-nextjs',
        title: 'Introducción a React y Next.js',
        author: 'Elena Rivas',
        category: 'Desarrollo Web',
        description: 'Una visión general de cómo React y Next.js han cambiado el desarrollo frontend moderno.',
        content: `React es una biblioteca de JavaScript declarativa, eficiente y flexible para construir interfaces de usuario. Permite componer UIs complejas a partir de pequeñas y aisladas piezas de código llamadas "componentes".

Next.js, por otro lado, es un framework de React que habilita funcionalidades como el Server-Side Rendering (SSR) y la generación de sitios estáticos (SSG). Esto lo hace ideal para aplicaciones a gran escala que requieren un alto rendimiento y SEO.`,
    },
    {
        id: 2,
        slug: 'los-beneficios-del-ssr',
        title: 'Los Beneficios del Server-Side Rendering (SSR)',
        author: 'Carlos Soto',
        category: 'Rendimiento',
        description: 'Explorando cómo el SSR mejora el SEO y la velocidad de carga inicial de nuestras aplicaciones.',
        content: `El SSR es fundamental en el desarrollo web moderno por varias razones:

1. **Mejor SEO:** Los motores de búsqueda pueden indexar el contenido de la página fácilmente porque el HTML completo se entrega con la respuesta inicial.
2. **Carga Inicial Más Rápida:** El usuario ve el contenido más rápidamente (First Contentful Paint) porque el servidor ya ha generado el HTML.
3. **Mejor Experiencia del Usuario:** Es crucial para usuarios con conexiones lentas o dispositivos de baja potencia.

El principal beneficio del SSR para los usuarios es la velocidad de carga inicial.`,
    },
    {
        id: 3,
        slug: 'tecnicas-de-filtrado-eficiente-en-el-cliente',
        title: 'Técnicas de Filtrado Eficiente en el Cliente (CSR)',
        author: 'Elena Rivas',
        category: 'Frontend',
        description: 'Uso de useState y useEffect para implementar un filtrado rápido y reactivo sin recargar la página.',
        content: `El filtrado del lado del cliente se logra utilizando hooks de React, principalmente \`useState\` y \`useEffect\`.

1. \`useState\`: Almacena el estado del filtro (el texto de búsqueda).
2. \`useEffect\`: Reacciona a los cambios en el estado del filtro y ejecuta la función de filtrado sobre el arreglo de publicaciones.

Este proceso es instantáneo y no requiere ninguna nueva solicitud al servidor, lo que hace que la experiencia de usuario sea fluida e inmediata.`,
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
// ------------------------------------------------------------------

// Tipo de propiedades para la página dinámica.
// Utilizamos 'type' en lugar de 'interface' para una compatibilidad más robusta 
// con las restricciones internas de Next.js 'PageProps' y evitar el error de Promise.
type PostDetailPageProps = {
    params: {
        slug: string; // El valor dinámico capturado de la URL
    };
    // searchParams es el otro argumento que puede pasar Next.js.
    searchParams?: { [key: string]: string | string[] | undefined };
};

// Componente de la Página de Detalle (Server Component)
export default function PostDetailPage({ params }: PostDetailPageProps) {
    // Buscar la publicación correspondiente al slug en el servidor
    const post = posts.find((p) => p.slug === params.slug);

    if (!post) {
        return (
            <div className="py-12 px-4 text-center">
                <h1 className="text-4xl font-bold text-red-600 mb-4">Error 404</h1>
                <p className="text-xl text-gray-700">Publicación no encontrada.</p>
                <a 
                    href="/" 
                    className="mt-8 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 shadow-md"
                >
                    Volver a la Página Principal
                </a>
            </div>
        );
    }

    // SSR: El componente renderiza este HTML antes de enviarlo al cliente
    return (
        <div className="py-8">
            <a 
                href="/" 
                className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition duration-200 mb-6 font-medium"
            >
                &larr; Volver al Listado de Publicaciones
            </a>

            <article className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-indigo-600">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{post.title}</h1>
                <div className="text-gray-600 mb-6 flex space-x-6 text-md">
                    <p>
                        <span className="font-semibold">Autor:</span> {post.author}
                    </p>
                    <span className="px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full">
                        {post.category}
                    </span>
                </div>
                
                <hr className="my-8 border-gray-200" />

                {/* Contenido completo de la publicación */}
                <div className="text-lg text-gray-800 leading-relaxed space-y-4">
                    {/* El contenido se muestra en párrafos separados por saltos de línea */}
                    {post.content.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="mb-4">{paragraph}</p>
                    ))}
                </div>
                
                <div className="mt-10 pt-6 border-t text-sm text-gray-500">
                    <p>Esta página fue renderizada en el servidor (SSR) en cada solicitud.</p>
                    <p>Hora de renderizado: {new Date().toLocaleTimeString('es-PE', { hour12: false })}</p>
                </div>
            </article>
        </div>
    );
}
