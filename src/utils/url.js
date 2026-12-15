import { serializeKeysToSnakeCase } from "@bigbinary/neeto-cist";
import { stringify } from "qs";
import { reject, isNil } from "ramda";

export const filterNonNull = params => reject(isNil, params);

export const buildUrl = (path, params) => {
  const queryString = stringify(serializeKeysToSnakeCase(params));

  return queryString ? `${path}?${queryString}` : path;
};
