import { db } from "../index.js";
import { User,feeds, users, Feed } from "../schema.js";
import { eq, asc, sql } from "drizzle-orm";
import {printFeed} from "../../../printFeed.js"
import {fetchFeed} from "../../../fetchFeed.js"
import {createPost} from "./posts.js"


export async function createFeed(name: string, url:string, user:User) :Promise<Feed>{
try{
  const [result] = await db.insert(feeds).values({ name: name, url:url, userId: user.id}).returning();
  printFeed(user, result);
  return result;
}

catch(err){console.log(err); process.exit(1);}
}

type FeedUser={feedName:string; url:string; userName:string;}

export async function getFeeds():Promise<FeedUser[]>{
try{
  const result = await db.select().from(feeds).innerJoin(users, eq(users.id, feeds.userId));
  const response=result.map((res)=>{
  return {userName:res.users.name, feedName:res.feeds.name, url: res.feeds.url}
});
  return response;
}

catch(err){console.log(err); process.exit(1);}
}


export async function getFeed(url:string):Promise<Feed>{
try{
  const result = await db.select().from(feeds).where(eq(feeds.url,url));
  return result;
}

catch(err){console.log(err); process.exit(1);}
}


export async function markFeedFetched(feedId: string) :Promise<Feed>{
try{
  const [result] = await db.update(feeds).set({ updatedAt: new Date(), lastFetchedAt: new Date(), })
.where(eq(feeds.id, feedId)).returning();
  return result;
}

catch(err){console.log(err); process.exit(1);}
}


export async function getNextFeedToFetch() :Promise<Feed>{
try{
  const [result] = await db.select().from(feeds).orderBy(sql`${feeds.lastFetchedAt} ASC NULLS FIRST`).limit(1);
  return result;
}

catch(err){console.log(err); process.exit(1);}
}



export async function scrapeFeeds(): Promise<void>{
try{
  console.log("scraping...");
  const feedToFetch=await getNextFeedToFetch();
  const data=await fetchFeed(feedToFetch.url);
  await markFeedFetched(feedToFetch.id);

 await Promise.all(
  data.channel.item.map(async (t)=>{
     return await createPost(t.title, t.link, feedToFetch.id, t.description, t.pubDate);
}));
}

catch(err){console.log(err); process.exit(1);}
}
