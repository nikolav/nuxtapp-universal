import type z from "zod";

import {
  schemaJsonData,
  schemaJsonDataRecord,
  schemaJsonLiteral,
} from "#shared/schemas";

export type TOrNoValue<T = unknown> = T | undefined | null;
export type TNullish<T = unknown> = TOrNoValue<T>;

export type TJsonLiteral = z.infer<typeof schemaJsonLiteral>;
export type TJson = z.infer<typeof schemaJsonData>;
export type TJsonDataRecord = z.infer<typeof schemaJsonDataRecord>;
