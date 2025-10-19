export interface DiscordClient {

}

export class DiscordObject<T> {
    private client: DiscordClient;
    private data: T

    constructor(client: DiscordClient, data: T) {
        this.client = client;
        this.data = data;
    }
}