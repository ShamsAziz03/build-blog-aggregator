import fs from "fs";
import os from "os";
import path from "path";

export type Config={
dbUrl:string;
currentUserName: string;
};

export function setUser(userName:string):Config{

const configPath = path.join(os.homedir(), ".gatorconfig.json");

const fileContents = fs.readFileSync(configPath, "utf-8");

const configData=JSON.parse(fileContents);
configData.current_user_name=userName;

fs.writeFileSync(configPath,JSON.stringify(configData,null,2));

return {
  dbUrl: configData.db_url,
  currentUserName: configData.current_user_name,
}; }


export function readConfig():Config{
const configPath = path.join(os.homedir(), ".gatorconfig.json");
const fileContents = fs.readFileSync(configPath, "utf-8");
const configData=JSON.parse(fileContents);
if("db_url" in configData && "current_user_name" in configData){
return {
dbUrl: configData.db_url,
currentUserName: configData.current_user_name,};
}
else{
throw new Error("Config Object not have all information");
}
}
