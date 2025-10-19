import { AutoDisposedRef } from "./autodisposed";
import { getExtData } from "./extdata";
import { Ref, callSync } from './reftypes';

const LAZY_DISPOSAL_TIME = 2000; // 2 seconds

export class Lazy<T> extends AutoDisposedRef {
    private cachedData?: T

    constructor(ref: Ref) {
        super(ref, LAZY_DISPOSAL_TIME)
        this.cachedData = undefined;
    }

    async retrieve(): Promise<T> {
        if(this.cachedData) {
            return this.cachedData
        }

        if (this.expired) {
            throw new Error("Value already expired")
        }

        let extData = getExtData();
        let value = await callSync(extData.transfer_lazy);
        this.cachedData = value;
        return value
    }
}