export type DefinedPartial<T> = { [K in keyof T]?: Exclude<T[K], undefined> };

export const omitUndefined = <T extends object>(value: T): DefinedPartial<T> =>
  Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined),
  ) as DefinedPartial<T>;
