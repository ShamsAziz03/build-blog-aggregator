import {createFeed} from "./lib/db/queries/feeds.js"
import { createFeedFollow} from "./lib/db/queries/feedFollow.ts"
import { User } from "./lib/db/schema.js";


export async function handlerAddFeed(cmdName:string,user:User, ...args:string[]):Promise<void>{
try{
if(args.length<2)throw new Error("must pass 2 args: name and url");
const result= await createFeed(args[0],args[1],user);
console.log("Feed Added Successfully");
const response= await createFeedFollow(args[1],user);
console.log(JSON.stringify(response,null,2));
}

catch(err:any){
console.log(err);
process.exit(1);}

}

