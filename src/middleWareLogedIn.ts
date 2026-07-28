import { CommandHandler} from "./commands.js"
import {User, users} from "./lib/db/schema.js"
import {getUser} from "./lib/db/queries/users.js"
import {readConfig} from "./config.js"

type UserCommandHandler = (
  cmdName: string,
  user: User,
  ...args: string[]
) => Promise<void>;

type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler{
return async function cmdHandler(cmdName:string, ...args:string[]): Promise<void>{
 try{
  const config=readConfig();
  const user=await getUser(config.currentUserName);
  if(user.length===0)throw new Error("User not exist in DB");

  await handler(cmdName,user[0],...args);
}

catch(err){console.log(err); process.exit(1);}
}
}
