import {setUser} from "./config.js"
import {getUser} from "./lib/db/queries/users.js"

export async function handlerLogin(cmdName:string, ...args:string[]):Promise<void>{
try{
if(args.length>1||args.length===0){console.log("The login handler expects a single username arg"); process.exit(1);}
const user=await getUser(args[0]);

if(user.length<1)throw new Error("User not added to DB");
setUser(args[0]);
console.log("user Name has been set");
}

catch(err:any){console.log(err); process.exit(1);}
}
