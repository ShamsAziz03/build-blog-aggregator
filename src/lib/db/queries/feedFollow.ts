import { db } from "../index.js";
import {users,feeds,feed_follows, User, Feed } from "../schema.js";
import { eq, and } from "drizzle-orm";
import { getFeed } from "./feeds.js";

export async function createFeedFollow(url:string, user:User){
try{
  const feed=await getFeed(url);
  if(feed.length<1)throw new Error("Feed not exist with this URL");  
  const [result] = await db.insert(feed_follows).values({ feedId: feed[0].id, userId: user.id}).returning();
 
  const [response] = await db.select().from(feed_follows).innerJoin(users, eq(users.id, feed_follows.userId))
.innerJoin(feeds, eq(feeds.id, feed_follows.feedId)).where(eq(feed_follows.id, result.id));
  return {id:response.feed_follows.id, createdAt: response.feed_follows.createdAt, 
updatedAt:response.feed_follows.updatedAt, feedName:response.feeds.name, userName:response.users.name};
}

catch(err){console.log(err); process.exit(1);}
}


export async function getFeedFollowsForUser(user:User){
try{
  const response = await db.select().from(feed_follows).innerJoin(users, eq(users.id, feed_follows.userId))
.innerJoin(feeds, eq(feeds.id, feed_follows.feedId)).where(eq(users.id, user.id));

 const result=response.map((res)=>{return { 
  id: res.feed_follows.id,
  userId: res.users.id,
  userName: res.users.name,
  feedId: res.feeds.id,
  feedName: res.feeds.name,
  feedUrl: res.feeds.url,
  createdAt: res.feed_follows.createdAt,}});

  return result;
}

catch(err){console.log(err); process.exit(1);}
}



export async function deleteFeedFollow(url:string, user:User){
try{
  const feed=await getFeed(url);
  if(feed.length<1)throw new Error("Feed not exist with this URL");
  const [result] = await db.delete(feed_follows).where(and(
      eq(feed_follows.userId, user.id), 
      eq(feed_follows.feedId, feed[0].id)   
    )).returning();

  return result;
}

catch(err){console.log(err); process.exit(1);}
}
