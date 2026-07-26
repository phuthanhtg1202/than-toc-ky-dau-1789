import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders the full-screen story entrance", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Thần tốc Kỷ Dậu 1789/);
  assert.match(html, /Năm ngày xuyên Tết/);
  assert.match(html, /21\.12\.1788/);
  assert.match(html, /quang-trung-cover\.png/);
});

test("keeps the story, key facts and teacher plan", async () => {
  const [page, story, teacher] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/StoryBook.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/teacher/page.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(page, /const TOTAL_SLIDES = 13/);
  assert.match(page, /5 NGÀY/);
  assert.match(page, /Quang Trung/);
  assert.match(page, /TỐC ĐỘ/);
  assert.match(page, /MÔ PHỎNG · NGỌC HỒI/);
  assert.match(page, /PHẦN 2 · BÀI HỌC TƯƠNG TÁC/);
  assert.match(page, /Bắt đầu bài học/);
  assert.equal(story.match(/milestone:/g)?.length, 9);
  assert.match(story, /Rạng sáng 30\.1\.1789/);
  assert.match(story, /Hiện lời kể/);
  assert.match(story, /Kết thúc truyện · Vào bài học/);
  assert.match(teacher, /60 phút/);
  assert.match(teacher, /00:00–02:00/);
  for (const file of ["quang-trung-cover.png", "phu-xuan-len-ngoi.png", "nghe-an-tuyen-quan.png", "hanh-quan-than-toc.png", "tam-diep-chia-quan.png", "ha-hoi-bat-ngo.png", "ngoc-hoi-khien-rom.png", "thang-long-chien-thang.png"]) {
    await access(new URL(`../public/images/${file}`, import.meta.url));
  }
});

test("timeline changes artwork at every milestone", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const image of [
    "phu-xuan-len-ngoi.png",
    "nghe-an-tuyen-quan.png",
    "tam-diep-chia-quan.png",
    "hanh-quan-than-toc.png",
    "thang-long-chien-thang.png",
  ]) assert.match(page, new RegExp(image));
  assert.match(page, /timelineFocus/);
  assert.match(page, /timeline-image/);
  assert.match(page, /timeline-scene/);
  assert.match(page, /PHÚ XUÂN/);
  assert.match(page, /NGHỆ AN/);
  assert.match(page, /TAM ĐIỆP/);
  assert.match(page, /HÀ HỒI – NGỌC HỒI/);
  assert.match(page, /THĂNG LONG/);
});

test("campaign clock changes a full-screen scene at all six stops", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.equal(page.match(/const routeStops = \[/g)?.length, 1);
  assert.match(page, /className="slide-image route-image"/);
  assert.match(page, /routeStops\[route\]\.image/);
  for (const image of [
    "phu-xuan-len-ngoi.png",
    "nghe-an-tuyen-quan.png",
    "tam-diep-chia-quan.png",
    "hanh-quan-than-toc.png",
    "ha-hoi-bat-ngo.png",
    "thang-long-chien-thang.png",
  ]) assert.match(page, new RegExp(image));
});

test("uses Vietnamese-safe display typography", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /--display-font:\s*Arial, "Segoe UI", Tahoma, sans-serif/);
  assert.doesNotMatch(css, /Georgia/);
});
