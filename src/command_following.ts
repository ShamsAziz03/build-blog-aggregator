import {getFeedFollowsForUser} from "./lib/db/queries/feedFollow.js"
import {User} from "./lib/db/schema.js"

export async function handlerFollowing(cmdName:string, user:User):Promise<void>{
try{
const result= await getFeedFollowsForUser(user);
console.log(JSON.stringify(result, null, 2));
}

catch(err:any){
console.log(err);
process.exit(1);}

}
