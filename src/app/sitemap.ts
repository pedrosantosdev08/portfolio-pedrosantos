import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pedrosantosdev.vercel.app';

  const routes = [
    '',
    '/intro',
    '/catalogo',
    '/curadoria',
    '/curriculo',
    '/projetos/cronostudy',
    '/projetos/physiomonitoring',
    '/projetos/futurinhos-fc',
    '/projetos/smart-city-sensor',
    '/projetos/agora-design-system',
    '/projetos/olinda-transit-core',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route.startsWith('/projetos') ? 0.8 : 0.7,
  }));

  return routes;
}
