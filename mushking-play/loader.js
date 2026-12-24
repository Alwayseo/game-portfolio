(()=>{
const fetchAsset=window.fetch.bind(window);
const target=new URL('index.wasm',document.baseURI);
window.fetch=async(input,options)=>{
 const url=new URL(input instanceof Request?input.url:input,document.baseURI);
 if(url.origin!==target.origin||url.pathname!==target.pathname)return fetchAsset(input,options);
 const res=await fetchAsset(new URL('engine.bin',target),options);
 if(!res.ok)return res;
 return new Response(res.body.pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':'application/wasm','Content-Length':'39514754'}});
};
})();