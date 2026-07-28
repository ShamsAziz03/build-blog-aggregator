import {createUser, getUser} from "./lib/db/queries/users.js"
import {setUser} from "./config.js"

export async function handlerRegister(cmdName:string, ...args:string[]):Promise<void>{
try{
if(args.length>1||args.length===0){console.log("The Register handler expects a single username arg"); process.exit(1);}

const users= await getUser(args[0]);
if(users.length>0)throw new Error("user already exist!");
const newUser= await createUser(args[0]);
const config=setUser(args[0]);
console.log("User created and added to DB");
console.log(config.currentUserName);
}

catch(err:any){
console.log(err);
process.exit(1);}

}

