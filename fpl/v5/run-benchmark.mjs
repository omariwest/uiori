import {compareModels,benchTests} from "./benchmark.mjs";
import {readFile} from "node:fs/promises";
try{
  if(process.argv[2]==="--self-test"){
    const results=benchTests(compareModels);
    console.log(JSON.stringify(results,null,2));
    if(results.some(x=>!x.pass))process.exitCode=1;
  }else{
    const [file,first,second,horizon="1"]=process.argv.slice(2);
    if(!file||!first||!second)throw Error("Usage: node fpl/v5/run-benchmark.mjs PRIVATE_RECORDS_JSON MODEL_A MODEL_B [HORIZON]");
    const records=JSON.parse(await readFile(file,"utf8"));
    if(!Array.isArray(records))throw Error("Expected array of verified, frozen, prospective records");
    console.log(JSON.stringify(compareModels(records,{models:[first,second],horizon:Number(horizon)}),null,2));
  }
}catch(e){console.error(e.message);process.exitCode=1;}
