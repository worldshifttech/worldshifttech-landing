import { readFile } from "node:fs/promises";
import path from "node:path";
import { phoneFromCode } from "@/lib/card";

// The public contact file with the number added, for people who have the card's address.
export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const phone = phoneFromCode((await params).code);
  if (!phone) return new Response("Not found", { status: 404 });
  const file = await readFile(path.join(process.cwd(), "public", "drew-griffiths.vcf"), "utf8");
  const eol = file.includes("\r\n") ? "\r\n" : "\n";
  return new Response(file.replace(/^EMAIL/m, `TEL;TYPE=WORK,VOICE:${phone.dial}${eol}EMAIL`), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'inline; filename="drew-griffiths.vcf"',
    },
  });
}
