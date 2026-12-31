// Publishes the exported stickers in telegram/v<version>/ as a new Telegram sticker set owned by
// TELEGRAM_USER_ID. The bot behind TELEGRAM_BOT_TOKEN creates it; the owner must have started it.
import { readFile } from "node:fs/promises";
import stickers from "../src/content/sticker-sheet.json" with { type: "json" };

const token = process.env.TELEGRAM_BOT_TOKEN;
const owner = process.env.TELEGRAM_USER_ID;
if (!token || !owner) throw new Error("Set TELEGRAM_BOT_TOKEN and TELEGRAM_USER_ID in .env");

type Reply = { ok: boolean; description?: string; result?: { username?: string } };

async function call(method: string, body?: FormData) {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    body,
  });
  const reply: Reply = await response.json();
  if (!reply.ok) throw new Error(`${method}: ${reply.description}`);
  return reply.result;
}

const bot = (await call("getMe"))?.username;
if (!bot) throw new Error("getMe returned no bot username");
const name = `vesper_v${stickers.version}_by_${bot}`;
const folder = new URL(`../telegram/v${stickers.version}/`, import.meta.url);

const body = new FormData();
body.set("user_id", owner);
body.set("name", name);
body.set("title", `柒夜 Vesper · Vol. ${stickers.version}`);
body.set("sticker_type", "regular");
const list = [];
for (const [index, item] of stickers.items.entries()) {
  const field = `sticker${index + 1}`;
  const file = `${String(index + 1).padStart(2, "0")}-${item.id}.png`;
  body.set(field, new Blob([await readFile(new URL(file, folder))], { type: "image/png" }), file);
  list.push({ sticker: `attach://${field}`, format: "static", emoji_list: [item.emoji] });
}
body.set("stickers", JSON.stringify(list));
await call("createNewStickerSet", body);
console.log(`Published https://t.me/addstickers/${name}`);
