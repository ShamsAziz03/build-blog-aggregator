import { deleteFeedFollow} from "./lib/db/queries/feedFollow.ts"
import { User } from "./lib/db/schema.js";


export async function handlerUnfollow(cmdName:string,user:User, ...args:string[]):Promise<void>{
try{
if(args.length<1)throw new Error("must pass the URL to unfollow");
const result= await deleteFeedFollow(args[0],user);
console.log("Feed unfollowed Successfully");
console.log(JSON.stringify(result,null,2));
}

catch(err:any){
console.log(err);
process.exit(1);}

}
