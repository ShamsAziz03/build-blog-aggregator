import { defineConfig } from "drizzle-kit";
import {Config, readConfig} from "./src/config.js"

const data:Config=readConfig();

export default defineConfig({
  schema: "src/lib/db/schema.ts",
  out: "src/lib/drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: data.dbUrl,
  },
});
