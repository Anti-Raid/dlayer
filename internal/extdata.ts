import { Ref } from "./reftypes";

/**
 * Internal extdata passed by Luau to JS
 */
export interface ExtData {
    // transfer_lazy function
    transfer_lazy: Ref;
}

export const getExtData = (): ExtData => {
    // @ts-ignore: Setup by arjs.entrypoint()
    return globalThis.__extData
}