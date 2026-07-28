import {createFeedFollow} from "./lib/db/queries/feedFollow.js"
import {User} from "./lib/db/schema.js"

export async function handlerFollow(cmdName:string,user:User, ...args:string[]):Promise<void>{
try{
if(args.length<1)throw new Error("must pass url with follow command");
const result= await createFeedFollow(args[0],user);
console.log(JSON.stringify(result, null, 2));
}

catch(err:any){
console.log(err);
process.exit(1);}

}

