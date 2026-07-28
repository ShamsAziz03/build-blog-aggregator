import {User, Feed} from "./lib/db/schema.js"

export function printFeed(user:User, feed:Feed){

console.log(JSON.stringify(feed, null, 2));
console.log(JSON.stringify(user, null, 2));
}
