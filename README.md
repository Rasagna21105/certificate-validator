# Decentralized Document Verification System

This is a **Frontend-Only Mock Implementation** of a blockchain-based document verification system.
It demonstrates the user flows for Issuers, Students, and Verifiers using a premium React UI.

## Features
- **Issuer Portal**: Upload documents, simulate IPFS hashing, and digital signing.
- **Student Portal**: View my documents, share access via codes, and revoke access.
- **Verifier Portal**: Instant verification of candidate credentials using access codes.
- **Security Mock**: Simulates cryptographic checks and blockchain immutability.

## Tech Stack
- React + Vite
- Lucide React (Icons)
- CSS Variables + Canvas-like Design System (No Tailwind)
- Mock Services (IPFS/Blockchain simulation)

## How to Run

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - **Login as Issuer**: To mint new documents.
   - **Login as Student**: To generate access codes (e.g. share "Bachelor of Computer Science").
   - **Login as Verifier**: To test the access codes.

## Project Structure
- `src/components/ui`: Reusable components (Buttons, Cards).
- `src/pages`: Main dashboards for each role.
- `src/services`: Mock blockchain logic.
- `src/styles`: CSS design system.
