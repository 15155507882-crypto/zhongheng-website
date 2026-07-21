import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { fileURLToPath } from "url";
import path from "path";
import sharp from "sharp";

import { Users } from "./src/collections/Users";
import { Media } from "./src/collections/Media";
import { Pages } from "./src/collections/Pages";
import { BusinessLines } from "./src/collections/BusinessLines";
import { Solutions } from "./src/collections/Solutions";
import { Cases } from "./src/collections/Cases";
import { AISourceContent } from "./src/collections/AISourceContent";
import { SEOMetadata } from "./src/collections/SEOMetadata";
import { Team } from "./src/collections/Team";
import { Certifications } from "./src/collections/Certifications";
import { KnowledgeBase } from "./src/collections/KnowledgeBase";
import { SiteSettings } from "./src/collections/SiteSettings";
import { ContactMessages } from "./src/collections/ContactMessages";
import { Testimonials } from "./src/collections/Testimonials";
import { IndustryCategories } from "./src/collections/IndustryCategories";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  admin: { user: Users.slug, meta: { titleSuffix: " — 中恒蜂创后台管理" } },
  collections: [Users, Media, Pages, BusinessLines, Solutions, Cases, AISourceContent, SEOMetadata, Team, Certifications, KnowledgeBase, ContactMessages, Testimonials, IndustryCategories],
  globals: [SiteSettings],
  editor: lexicalEditor({}),
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || "" }, push: false }),
  email: nodemailerAdapter({
    defaultFromAddress: "noreply@zhongheng.com",
    defaultFromName: "中恒蜂创",
    transportOptions: process.env.SMTP_HOST
      ? { host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT) || 587, auth: { user: process.env.SMTP_USER || "", pass: process.env.SMTP_PASS || "" } }
      : { jsonTransport: true },
  }),
  secret: process.env.PAYLOAD_SECRET || "dev-secret-change-me",
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  cors: [process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"],
  csrf: [process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"],
});
