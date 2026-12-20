import {readFileSync} from 'node:fs';
import {validateNews,requireApproval,revision} from './news-validation.mjs';
function read(path){
  return JSON.parse(readFileSync(path,'utf8').match(/const expatNews=(\[[\s\S]*?\n\]);/)[1]);
}
const items=read('app.js'), previous=read(process.argv[2]);
validateNews(items);
for(const x of items) if(!previous.some(y=>x.id===y.id&&revision(x)===revision(y)))
  console.log(x.id,revision(x));
requireApproval(items,previous,JSON.parse(readFileSync('tools/news-release.json','utf8')).approvals);
