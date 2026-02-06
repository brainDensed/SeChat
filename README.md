# SeChat (Secure Chat)

SeChat is a secure, real-time chat application built with Next.js and Web Crypto API. It demonstrates end-to-end encryption principles by generating ephemeral key pairs for users and deriving shared secrets for secure message exchange.

## Features

-   **End-to-End Encryption**: Messages are encrypted using AES-GCM with keys derived via ECDH (Elliptic Curve Diffie-Hellman).
-   **Real-time Communication**: Local state management for instant message updates.
-   **User Profiles**: Auto-generated user identities (Alice & Bob) with unique public/private key pairs.
-   **Secure Key Derivation**: Shared secrets are derived locally without ever exposing private keys.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (React)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **Cryptography**: Web Crypto API (SubtleCrypto)

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How it Works

1.  **Key Generation**: Upon loading, each user (Alice & Bob) generates an ECDH key pair (X25519).
2.  **Secret Derivation**: When users interact, they exchange public keys to derive a shared secret key.
3.  **Encryption**: Messages are encrypted with the shared secret using AES-GCM before "sending" (updating the store).
4.  **Decryption**: The recipient uses the same shared secret to decrypt and view the message.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
