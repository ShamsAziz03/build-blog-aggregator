import {getUsers} from "./lib/db/queries/users.js"
import {readConfig} from "./config.js"

export async function handlerGetUsers(cmdName:string):Promise<void>{
try{
const result= await getUsers();
if(result.length<1)console.log("No users to show");
const dataConfig=readConfig();
for(const user of result){
if(user.name===dataConfig.currentUserName){console.log(`* ${user.name} (current)`);}
else {console.log(`* ${user.name}`);}
}
}

catch(err:any){
console.log(err);
process.exit(1);}

}
