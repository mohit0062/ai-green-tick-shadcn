import { z } from "zod";

/** Zod pieces shared by route query and path parameters. */

/** An optional whole number from a query string. "" counts as not given. */
export const qInt = (min: number, max: number) =>
  z.preprocess((x) => (x === "" || x === undefined ? undefined : x), z.coerce.number().int().min(min).max(max).optional());

/** A short optional text from a query string. */
export const qText = (max: number) => z.string().max(max).optional();

/** Every path parameter: 1 to 200 characters, no control characters. Each route then checks its own format (number id, hex id, key). */
const paramValue = z.string().min(1).max(200).regex(/^[^\u0000-\u001f\u007f]+$/, "Not valid.");
export const paramsSchema = z.record(z.string(), z.union([paramValue, z.array(paramValue).max(20)]));
