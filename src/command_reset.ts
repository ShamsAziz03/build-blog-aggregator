import {deleteUsers} from "./lib/db/queries/users.js"

export async function handlerReset(cmdName:string):Promise<void>{
try{
const result= await deleteUsers();
if(result.rowcount<1)throw new Error("Can't delete users.");
console.log("Users deleted");
}

catch(err:any){
console.log(err);
process.exit(1);}

}
