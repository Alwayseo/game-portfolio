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
})();(()=>{
const original=window.fetch.bind(window);
const target=new URL('index.pck',document.baseURI);
window.fetch=async (input,opts)=>{
 const url=new URL(input instanceof Request?input.url:input,document.baseURI);
 if(url.origin!==target.origin||url.pathname!==target.pathname)return original(input,opts);
 const parts=await Promise.all([0,6,12,18,24,30].map(async i=>{
 const res=await original(new URL('pack-'+i+'.bin',target),opts);
 if(!res.ok)throw Error('게임 데이터를 불러오지 못했습니다. 새로고침해 주세요.');
 const buf=await res.arrayBuffer();
 if(buf.byteLength!==(i===30?65048:4500000))throw Error('데이터 크기 오류');
 return buf;
 }));
 return new Response(new Blob(parts),{headers:{'Content-Type':'application/octet-stream','Content-Length':'22565048'}});
};
})();
