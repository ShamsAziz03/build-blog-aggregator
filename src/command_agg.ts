import {scrapeFeeds} from "./lib/db/queries/feeds.js"

export function parseDuration(durationStr: string): number{
try{
const regex = /^(\d+)(ms|s|m|h)$/;
const match = durationStr.match(regex);

if (match) {
  const value = parseInt(match[1], 10); 
  const unit = match[2];       

  let milliseconds = 0;

  switch (unit) {
    case 'ms':
      milliseconds = value;
      break;
    case 's':
      milliseconds = value * 1000;
      break;
    case 'm':
      milliseconds = value * 1000 * 60;
      break;
    case 'h':
      milliseconds = value * 1000 * 60 * 60;
      break;
  }
console.log(`Collecting feeds every ${milliseconds}ms`);
return milliseconds;
}
else throw new Error("incorrect format of duration time");
}
catch(err){console.log(err); process.exit(1);}
}


function handleError(err: unknown) {
  console.error("Error:", err);
}

export async function handlerAgg(cmdName:string, ...args:string[]):Promise<void>{
try{
if(args.length<1)throw new Error("must pass time between reqs");
const time_between_reqs:string=args[0];
const timeBetweenRequests= parseDuration(time_between_reqs);

scrapeFeeds().catch(handleError);

const interval = setInterval(() => {
  scrapeFeeds().catch(handleError);
}, timeBetweenRequests);


await new Promise<void>((resolve) => {
  process.on("SIGINT", () => {
    console.log("Shutting down feed aggregator...");
    clearInterval(interval);
    resolve();
  });
});

}

catch(err:any){
console.log(err);
process.exit(1);}

}
