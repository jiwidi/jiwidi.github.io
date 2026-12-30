import photos from './src/assets/imageMeta.json' with { type: 'json' };

const prefix = '/assets/img/photography/original/';

export default {
  async fetch(request, env) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    let path;
    try {
      path = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return new Response(null, { status: 400 });
    }
    if (!path.startsWith(prefix) || !Object.hasOwn(photos, path)) {
      return new Response(null, { status: 404 });
    }
    const key = path.slice(prefix.length);
    const photo = request.method === 'HEAD' ? await env.ORIGINALS.head(key) : await env.ORIGINALS.get(key);
    if (!photo) return new Response(null, { status: 404 });

    const headers = new Headers();
    photo.writeHttpMetadata(headers);
    headers.set('Content-Length', photo.size);
    headers.set('ETag', photo.httpEtag);
    headers.set('Cache-Control', 'public, max-age=3600');
    return new Response(photo.body, { headers });
  },
};
