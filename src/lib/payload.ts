import { getPayload as getPayloadInstance } from "payload";
import config from "@payload-config";

/**
 * Get Payload instance for Local API calls (server-side only).
 * Use this inside Server Components to fetch data from Payload.
 *
 * @example
 * const payload = await getPayload();
 * const settings = await payload.findGlobal({ slug: 'site-settings' });
 */
export async function getPayload() {
  return getPayloadInstance({ config });
}

/**
 * Get Payload instance (non-async version for simpler usage).
 * Requires the async version to have been called first in the request lifecycle.
 */
export { config };
