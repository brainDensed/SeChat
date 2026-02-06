export async function genKey() {
  try {
    const keyPair = (await crypto.subtle.generateKey(
      {
        name: "X25519",
      },
      true,
      ["deriveKey"],
    )) as CryptoKeyPair;

    const publicKey = await crypto.subtle.exportKey("raw", keyPair.publicKey);
    const privateKey = await crypto.subtle.exportKey(
      "pkcs8",
      keyPair.privateKey,
    );

    return {
      keyPair,
      publicKey: btoa(String.fromCharCode(...new Uint8Array(publicKey))),
      privateKey: btoa(String.fromCharCode(...new Uint8Array(privateKey))),
    };
  } catch (error) {
    console.error("Error generating key:", error);
  }
}

export async function deriveSecretKey(
  privateKey: CryptoKey,
  publicKey: CryptoKey,
) {
  return crypto.subtle.deriveKey(
    {
      name: "X25519",
      public: publicKey,
    },
    privateKey,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function encryptMessage(secretKey: CryptoKey, message: string) {
  const enc = new TextEncoder();
  const encodedMessage = enc.encode(message);

  const iv = crypto.getRandomValues(new Uint8Array(12));

  const ciphertext = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    secretKey,
    encodedMessage,
  );

  return {
    iv,
    ciphertext,
  };
}

export async function decryptMessage(
  secretKey: CryptoKey,
  iv: BufferSource,
  ciphertext: BufferSource,
) {
  return crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
    },
    secretKey,
    ciphertext,
  );
}
