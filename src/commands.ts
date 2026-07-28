
export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;
type CommandsRegistry = Record<string, CommandHandler>;


export function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler):void{
registry[cmdName]=handler;
}

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]):Promise<void>{
const func=registry[cmdName];
if(!func)throw new Error(`Unknown command: ${cmdName}`);
else {await func(cmdName,...args);}
}
