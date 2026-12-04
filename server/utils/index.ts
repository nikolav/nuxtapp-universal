import get from "lodash/get";
import isEmpty from "lodash/isEmpty";

import type { TOrNoValue } from "#server/types";

import { isPresent } from "#server/utils/is-present/is-present";
import { RouteResult } from "#server/utils/route-result/route-result";
import { cloned } from "#server/utils/cloned/cloned";

export const $$ = {
  // 3rd party; lodash,
  get,
  isEmpty,

  // utils
  isPresent,
  cloned,

  // lib
  RouteResult,
  res: (
    d: InstanceType<typeof RouteResult>["data"],
    e?: TOrNoValue<InstanceType<typeof RouteResult>["error"]>,
  ) => new RouteResult(d, e).dump(),
};
