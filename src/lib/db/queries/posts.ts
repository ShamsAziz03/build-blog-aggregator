import { db } from "../index.js";
import { User, feeds, users, Feed, feed_follows, posts, Post} from "../schema.js";
import { eq, desc } from "drizzle-orm";


export async function createPost(title: string, url:string, feedId:string, description?:string,published_at?:string) 
:Promise<Post>{
try{
  const [result] = await db.insert(posts).values({ title: title, url:url, feedId:feedId,
   description:description??null, publishedAt:new Date(published_at)??null }).returning();
 console.log(`Add post ${title} to DB`); 
 return result;
}

catch(err){console.log(err); process.exit(1);}
}


export async function getPostsForUser(userId:string, limit:number=2): Promise<(Post & { feedName: string })[]> {
try{
  const result = await db.select().from(feed_follows).innerJoin(feeds, eq(feeds.id, feed_follows.feedId))
  .innerJoin(posts, eq(posts.feedId, feeds.id)).where(eq(feed_follows.userId,userId)).orderBy(desc(posts.createdAt))
.limit(limit);

const response= result.map((res)=>{return {feedName: res.feeds.name, ...res.posts}});
  return response;
}

catch(err){console.log(err); process.exit(1);}
}
