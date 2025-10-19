import { Lazy } from "./lazy";

// From https://dnlytras.com/blog/nominal-types
declare const luaid_symbol: unique symbol;
declare const luatype_symbol: unique symbol;
export type Ref = {
  readonly [luaid_symbol]: bigint;
  readonly [luatype_symbol]: number;

};

export const requestDisposal = async (obj: Ref) => {
    // @ts-ignore: globalThis.lua is part of the proxy bridge
    await globalThis.lua.requestDisposal(obj)
}

export const callSync = async (obj: Ref, ...args: any) => {
    // @ts-ignore: globalThis.lua is part of the proxy bridge
    return await globalThis.lua.call(obj, false, ...args)
}

export const callAsync = async (obj: Ref, ...args: any) => {
    // @ts-ignore: globalThis.lua is part of the proxy bridge
    return await globalThis.lua.call(obj, true, ...args)
}

export const getProperty = async <T>(obj: Ref, key: any): Promise<T> => {
    // @ts-ignore: globalThis.lua is part of the proxy bridge
    return await globalThis.lua.getproperty(obj, key)
}

export const objType = (obj: Ref): "String" | "Table" | "Function" | "UserData" | "Buffer" | "Thread" | "unknown" => {
    // @ts-ignore: globalThis.lua is part of the proxy bridge
    return await globalThis.lua.objType(obj)
}

// Helper method to get a property and call it with the given args if it's a function
//
// Not directly part of the proxy bridge provided by luaufusion but likely to be
// very common in arjs
export const getAndCall = async <T>(obj: Ref, key: any, isAsync: boolean, ...args: any): Promise<T> => {
    // @ts-ignore: globalThis.lua is part of the proxy bridge
    let func = await globalThis.lua.getproperty(obj, key)
    if (objType(func) !== "Function") {
        throw new Error(`Property ${key} is not a function`)
    }

    // @ts-ignore: globalThis.lua is part of the proxy bridge
    let res = await globalThis.lua.call(func, isAsync, ...args)
    return res
}

// Returns a async function that calls a given function ref
export const wrapFunc = <T>(func: Ref, isAsync: boolean = false) => {
    return async (...args: any): Promise<T> => {
        // @ts-ignore: globalThis.lua is part of the proxy bridge
        return await globalThis.lua.call(func, isAsync, ...args)
    }
}

// Same as wrapFunc but for methods (first arg is the object)
export const wrapMethod = <T>(obj: Ref, methodName: string, isAsync: boolean = false): WrappedMethod<T> => {
    return async (...args: any): Promise<T> => {
        return await getAndCall<T>(obj, methodName, isAsync, obj, ...args)
    }
}

type WrappedMethod<T> = (...args: any) => Promise<T>;

/**
 *  Wrap a list of methods of an object into another object with wrapped methods
 */
export const wrapMethods = async <T extends string>(obj: Ref, methods: Record<keyof T, boolean>): Promise<Record<keyof T, WrappedMethod<any>>> => {
    let res: Record<keyof T, WrappedMethod<any>> = {} as any;
    for (let methodName in methods) {
        res[methodName] = wrapMethod<any>(obj, methodName, methods[methodName]);
    }
    return res;
}

// Attempts to cast a value to a specialized class
export const castValue = (obj: any): any => {
    // If obj is a Map, check for objext property from the arjs luau side and use it to cast
    if (obj instanceof Map) {
        let objext = obj.get("__objext")
        if (objext && typeof objext === "string") {
            let ref = obj.get("__ref")
            if (!ref) {
                return obj; // No ref, can't cast
            }
            switch (objext) {
                case "Lazy":
                    return new (Lazy as any)(ref);
            }
        }
    }

    return obj; // No casting
}