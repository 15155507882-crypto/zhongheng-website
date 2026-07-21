import type { Metadata } from "next";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import { importMap } from "../importMap.js";

type Args = { params: Promise<{ segments: string[] }>; searchParams: Promise<Record<string, string | string[]>> };

export const generateMetadata = (args: Args): Promise<Metadata> =>
  generatePageMetadata({ config: Promise.resolve(import("@payload-config").then(m => m.default)), params: args.params, searchParams: args.searchParams });

export default function Page(args: Args) {
  return RootPage({ config: Promise.resolve(import("@payload-config").then(m => m.default)), importMap, params: args.params.then(p => ({ segments: p.segments })), searchParams: args.searchParams });
}
