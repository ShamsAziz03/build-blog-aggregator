import { argv } from 'node:process';
import {setUser, readConfig} from "./config.js"
import {CommandsRegistry, registerCommand, runCommand} from "./commands.js"
import {handlerLogin} from "./command_login.js"
import {handlerRegister} from "./command_register.js"
import {handlerReset} from "./command_reset.js"
import {handlerGetUsers} from "./command_get_users.js" 
import {handlerAgg} from "./command_agg.js"
import {handlerAddFeed} from "./command_add_feed.js"
import {handlerListFeeds} from "./command_list_feeds.js"
import {handlerFollow} from "./command_follow.js"
import {handlerFollowing} from "./command_following.js"
import {middlewareLoggedIn} from "./middleWareLogedIn.js"
import {handlerUnfollow} from "./command_unfollow.js"
import {handlerBrowse} from "./command_browse.js"

async function main():Promise<void> {
try{
const commands:CommandsRegistry={};
registerCommand(commands,"login",handlerLogin);
registerCommand(commands,"register",handlerRegister);
registerCommand(commands,"reset",handlerReset);
registerCommand(commands,"users",handlerGetUsers);
registerCommand(commands,"agg",handlerAgg);
registerCommand(commands,"addfeed",middlewareLoggedIn(handlerAddFeed));
registerCommand(commands,"feeds",handlerListFeeds);
registerCommand(commands,"follow",middlewareLoggedIn(handlerFollow));
registerCommand(commands,"following",middlewareLoggedIn(handlerFollowing));
registerCommand(commands,"unfollow",middlewareLoggedIn(handlerUnfollow));
registerCommand(commands,"browse",middlewareLoggedIn(handlerBrowse));

const cmdArgs = process.argv.slice(2);
if(cmdArgs.length<1){ throw new Error("Incorrect command");}

const data=cmdArgs.slice(1);
await runCommand(commands,cmdArgs[0],...data);  
process.exit(0);}

catch(err){
console.log(err); process.exit(1);}
}

main();
