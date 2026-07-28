import {getPostsForUser} from "./lib/db/queries/posts.js"
import {User} from "./lib/db/schema.js"

export async function handlerBrowse(cmdName:string,user:User, ...args:string[]):Promise<void>{
try{
let limit=2;
if(args.length>0)limit=parseInt(args[0],10);
const result= await getPostsForUser(user.id, limit);
result.forEach((res)=>console.log(JSON.stringify(res, null, 2)));
}

catch(err:any){
console.log(err);
process.exit(1);}

}
