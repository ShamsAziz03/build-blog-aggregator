import {getFeeds} from "./lib/db/queries/feeds.js"

export async function handlerListFeeds(cmdName:string):Promise<void>{
try{
const feeds= await getFeeds();
feeds.forEach((feed)=>console.log(JSON.stringify(feed,null,2)));
}

catch(err:any){
console.log(err);
process.exit(1);}

}
