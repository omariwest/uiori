import {ingestShadow,exampleAccount,runShadow} from "./shadow.mjs";
self.onmessage=({data:m})=>{
 try{
  if(m.type==="ingest"){
   const market=ingestShadow(m.bundle);
   const example=m.example&&market.marketReady?exampleAccount(market,m.bundle.meta):null;
   self.postMessage({id:m.id,ok:true,market,example});
  }else if(m.type==="run")self.postMessage({id:m.id,ok:true,output:runShadow(m.market,m.account,m.request)});
  else throw Error("Unknown worker message");
 }catch(e){self.postMessage({id:m.id,ok:false,error:String(e.message??e)});}
};
