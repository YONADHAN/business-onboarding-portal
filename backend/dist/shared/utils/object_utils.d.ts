export type DefinedPartial<T> = {
    [K in keyof T]?: Exclude<T[K], undefined>;
};
export declare const omitUndefined: <T extends object>(value: T) => DefinedPartial<T>;
//# sourceMappingURL=object_utils.d.ts.map