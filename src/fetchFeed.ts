import { XMLParser } from 'fast-xml-parser';

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL:string):Promise<RSSFeed>{
try{
const response= await fetch(feedURL,{
headers:{"User-Agent":"gator"}
});

const xmlData=await response.text();
const parser = new XMLParser({processEntities:false});
const rawData=parser.parse(xmlData);
const rssData=rawData?.rss || {};
if(!("channel" in rssData))throw new Error("Incorrect Format of RSS Feed, Channel not exist");
if((!("title" in rssData.channel))|| (!("description" in rssData.channel)) || (!("link" in rssData.channel))
|| (!("item" in rssData.channel)))
{throw new Error("Missing RSS meta data");}

const title=rssData.channel.title;
const link=rssData.channel.link;
const description=rssData.channel.description;
const channelItems=rssData.channel.item;

if (!channelItems||!(typeof title === "string") ||
!(typeof link === "string") || !(typeof description === "string")) {
  throw new Error("Values of RSS meta data not valid");
}

const items=[];

if(Array.isArray(channelItems)){
channelItems.forEach((item) => {
  if (
    typeof item === "object" &&
    item !== null &&
    "title" in item &&
    typeof item.title === "string" &&
    "link" in item &&
    typeof item.link === "string" &&
    "description" in item &&
    typeof item.description === "string"
  ) {
    items.push(item as RSSItem);
  }
});
}
else if (
    typeof channelItems === "object" &&
    channelItems !== null &&
    "title" in channelItems &&
    typeof channelItems.title === "string" &&
    "link" in channelItems &&
    typeof channelItems.link === "string" &&
    "description" in channelItems &&
    typeof channelItems.description === "string"
  ) {
    items.push(channelItems as RSSItem);
  }

return {
 channel: {
    title: title,
    link: link,
    description: description,
    item: items,
  },
};

}
catch(err){console.log(err); process.exit(1);}
}
