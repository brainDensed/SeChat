export type user = {
    id: number;
    name: string;
    publicKey?: string;
    privateKey?: string;
    keyPair?: CryptoKeyPair;
}

export type message = {
    id: number;
    sender: number;
    receiver: number;
    iv: Uint8Array<ArrayBuffer>;
    content: BufferSource;
    decodedMessage?: string;
}
