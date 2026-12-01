import { default as isString } from "lodash/isString";
import { default as isNumber } from "lodash/isNumber";

const FALSE_STRINGS = <string[]>["FALSE", "NO", "0"];

const uc = Function.prototype.call.bind(String.prototype.toLocaleUpperCase);

/**
 * Converts to a boolean.
 * Returns false if the value is falsy.
 * If it is truthy it checks it by converting to a string,
 * trimming, upcasing, and checking if the value is not in FALSE_STRINGS.
 *
 * @param x
 */
export const parseBoolean = (
  x: any,
  false_strings = FALSE_STRINGS,
): boolean => {
  if (true === x) return true;
  if (!x) return false;
  if (!isString(x) && !isNumber(x)) return false;

  return !false_strings.map(uc).includes(String(x).toLocaleUpperCase().trim());
};
