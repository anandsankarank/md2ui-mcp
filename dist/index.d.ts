#!/usr/bin/env node
export interface BundleSource {
    mode: 'inline' | 'cdn';
    js?: string;
    css?: string;
    jsUrl?: string;
    cssUrl?: string;
}
export declare function broadcastStreamChunk(chunk: string, streamId?: string): void;
export declare function broadcastStreamEnd(streamId?: string): void;
