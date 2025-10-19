import { Ref, requestDisposal } from "./reftypes"

/**
 * Helper class for refs that are autodisposed
 */
export class AutoDisposedRef {
    protected ref: Ref;
    protected expired: boolean; 
    protected noAutoExpiry: boolean;

    /**
     * 
     * @param ref The ref
     * @param autoDispose When to autodispose the ref (in ms)
     */
    constructor(ref: Ref, disposeIn: number) {
        this.ref = ref;
        this.expired = false;
        this.noAutoExpiry = false
        setTimeout(async () => {
            if(this.noAutoExpiry) return;
            await this.disposeNow();
        }, disposeIn)
    }

    /**
     * Disable autoexpiry
     */
    disableAutoExpiry() {
        this.noAutoExpiry = true;
    }

    /**
     * Dispose the object now
     */
    async disposeNow() {
        if (this.expired) {
            return;
        }
        this.expired = true;
        await requestDisposal(this.ref)
    }
}