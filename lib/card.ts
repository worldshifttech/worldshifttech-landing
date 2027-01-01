import { createHash } from "node:crypto";

// The page Drew's NFC card opens gives people Drew's number. The number is public nowhere else.
// The card's address ends in a long random code, and the number is packed inside that code, so it
// is not in this repository. Only the code's fingerprint is here: it checks the code and can't be
// turned back into it. To retire a card address, replace the fingerprint. Never write the code or
// the number in this repository.
const CARD_FINGERPRINT = "b269847d94890fc2bef3b4a6e6b226360e2d8f635793ab3c8bfd1ec6e281bd53";

export function phoneFromCode(code: string): { dial: string; shown: string } | null {
  if (createHash("sha256").update(code).digest("hex") !== CARD_FINGERPRINT) return null;
  const digits = String(Buffer.from(code, "base64url").readUIntBE(16, 5));
  return {
    dial: `+1${digits}`,
    shown: `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`,
  };
}
