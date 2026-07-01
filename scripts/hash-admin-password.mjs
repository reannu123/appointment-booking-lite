import crypto from "node:crypto";
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const KEY_LENGTH = 64;
const HASH_PREFIX = "scrypt";

function scryptAsync(password, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, KEY_LENGTH, (error, derivedKey) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(derivedKey);
    });
  });
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("base64url");
  const key = await scryptAsync(password, salt);
  return `${HASH_PREFIX}:${salt}:${key.toString("base64url")}`;
}

const cliPassword = process.argv[2];
let rl;
const password =
  cliPassword ??
  (await (rl = createInterface({ input, output })).question("Admin password: "));

console.log(await hashPassword(password));
rl?.close();
