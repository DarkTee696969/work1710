import path from "path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: {
    seed : "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  },
});
