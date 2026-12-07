import catalog from './catalog.js';

const domain = 'kakobuysheethub.site';
const origin = 'https://' + domain;
const measurement = 'G-YMLWTE0DYE';
const bing = '5C3F81E3632C3A1AB9E5CF1F80D171BD';
const verification = 'googledec2538cb510c9a8.html';
const analytics = '<script async src="https://www.googletagmanager.com/gtag/js?id='+measurement+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurement+'");</script>';
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'www.'+domain || (url.hostname === domain && url.protocol !== 'https:')) {
      return Response.redirect(origin+url.pathname+url.search,308);
    }
    if (url.hostname !== domain) return catalog.fetch(request,env,ctx);
    if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    if (url.pathname === '/'+verification) return new Response('google-site-verification: '+verification);
    if (url.pathname === '/BingSiteAuth.xml') return new Response('<?xml version="1.0"?><users><user>'+bing+'</user></users>',{headers:{'Content-Type':'application/xml'}});
    const response = await catalog.fetch(request,env,ctx);
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return response;
    const robots = url.search ? 'noindex,follow':'index,follow';
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag',robots);
    headers.delete('Content-Length');
    const html=(await response.text()).replace('<head>','<head><meta name="msvalidate.01" content="'+bing+'">'+analytics).replace('<meta name="robots" content="noindex,follow">','<meta name="robots" content="'+robots+'">');
    return new Response(request.method==='HEAD'?null:html,{status:response.status,headers});
  }
};
