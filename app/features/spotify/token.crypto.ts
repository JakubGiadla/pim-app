import 'server-only'
import { createCipheriv, createDecipheriv, randomBytes } from 'crypto'

const ALGORITHM = "aes-256-gcm"

function getKey(){
    const raw = process.env.SPOTIFY_TOKEN_KEY;

    if(!raw){
        throw new Error("Missing SPOTIFY_TOKEN_KEY");
    }

    const key = Buffer.from(raw, "base64");
    if(key.length !== 32){
        throw new Error("SPOTIFY_TOKEN_KEY must be 32bytes");
    }

    return key;
}

export function encryptToken(plain: string): string{
    const iv = randomBytes(12);
    const cipher = createCipheriv(ALGORITHM, getKey(), iv);
    const encrypted = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);

    const tag = cipher.getAuthTag();   

    return [iv, tag, encrypted].map((part) => part.toString("base64")).join(":")
}

export function decryptToken(stored: string): string {
  const [iv, tag, encrypted] = stored.split(":").map((part) => Buffer.from(part, "base64"))

  const decipher = createDecipheriv(ALGORITHM, getKey(), iv)
  decipher.setAuthTag(tag)                                     
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8")
}