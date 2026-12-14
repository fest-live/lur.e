import { type MountedFsRequest, type MountedFsResponse } from "@fest-lib/core";
import { type ProvideBackend, type ProvideEntry } from "./provide";
export type RemoteFsTransport = {
    request(req: Omit<MountedFsRequest, "t" | "id"> & {
        id?: string;
    }): Promise<MountedFsResponse>;
};
export declare const createHttpsFsTransport: (httpPath?: string) => RemoteFsTransport;
export declare const createWebSocketFsTransport: (socket: WebSocket) => RemoteFsTransport;
export declare const createSocketIoFsTransport: (socket: {
    emit: Function;
    on: Function;
}, event?: string) => RemoteFsTransport;
export declare const connectRemoteMountedFs: (options?: {
    httpPath?: string;
    wsUrl?: string;
}) => Promise<RemoteFsTransport | null>;
export declare const createRemoteProvideBackend: (root: string, transport: RemoteFsTransport) => ProvideBackend;
export declare const ensureRemoteMountedFs: () => Promise<RemoteFsTransport | null>;
export declare const tryRemoteMountedList: (path: string) => Promise<ProvideEntry[] | null>;
export declare const tryRemoteMountedRead: (path: string) => Promise<File | null>;
//# sourceMappingURL=remote-fs.d.ts.map