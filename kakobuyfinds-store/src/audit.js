export const report=`<h1>Catalog coverage</h1><p><button id="verify">Verify catalog pages</button></p><progress id="bar" value="0" max="1"></progress><pre id="result" style="white-space:pre-wrap"></pre>
<script>
const verify=document.getElementById('verify'),result=document.getElementById('result'),bar=document.getElementById('bar')
verify.onclick=async()=>{
 verify.disabled=true
 let count=0,total=0,pages=1,next=1,processed=0,errors=[],paths=new Set(),pictures=0
 function status(){bar.max=pages;bar.value=processed;result.textContent=JSON.stringify({pagesChecked:processed,sourcePages:pages,sourceTotal:total,items:count,unique:paths.size,withPhoto:pictures,duplicate:count-paths.size,missing:total-paths.size,failedPages:errors},null,2)}
 async function inspect(page){
  for(let r=0;r<2;r++)try{
   const res=await fetch('/visual/list?page='+page),d=await res.json()
   if(!d.total||!d.list?.length)throw Error()
   total=d.total;pages=Math.ceil(total/60)
   for(let x of d.list){paths.add(x.path);count++;if(x.image)pictures++}
   processed++;status();return
  }catch{}
  errors.push(page);processed++;status()
 }
 await inspect(next++)
 async function more(){while(next<=pages){await inspect(next++);await new Promise(done=>setTimeout(done,300))}}
 await Promise.all([more(),more(),more()]);status();verify.disabled=false
}
</script>`
