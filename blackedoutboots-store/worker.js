export default {
 async fetch(request,env){
  const u=new URL(request.url)
  if(u.hostname.startsWith("www.")||u.protocol!=="https:"||u.pathname==="/index.html"){
   u.hostname="blackedoutboots.store"
   u.protocol="https:"
   if(u.pathname==="/index.html")u.pathname="/"
   return Response.redirect(u.toString(),308)
  }
  if(u.pathname==="/")u.pathname="/index.html"
  return env.ASSETS.fetch(new Request(u,request))
 }
}
