import { test, expect } from "@playwright/test";
test("Tet scene and sequential playlist preserve book navigation", async ({page}, info) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-site-theme", "tet");
  await expect(page.locator(".tet-effects")).toHaveCSS("pointer-events", "none");
  await expect(page.locator(".tet-sky")).toHaveCSS("pointer-events", "none");
  await expect(page.locator(".tet-sky-lantern")).toHaveCount(14);
  await expect(page.locator(".tet-corner")).toHaveCount(4);
  await expect(page.locator(".tet-corners")).toHaveCSS("pointer-events", "none");
  await expect(page.locator(".tet-fireworks-canvas")).toHaveCount(1);
  await expect.poll(()=>page.locator(".tet-fireworks-canvas").evaluate((node:HTMLCanvasElement)=>{
    const pixels=node.getContext("2d")?.getImageData(0,0,node.width,node.height).data;
    return pixels?.some((value,index)=>index%4===3&&value>0) ?? false;
  })).toBe(true);
  await expect(page.locator(".christmas-snow,.falling-leaves")).toHaveCount(0);
  await expect(page.locator(".book")).toHaveAttribute("data-ready", "true");
  await page.getByRole("button",{name:"Trang sau",exact:true}).click();
  await expect(page.locator(".book")).toHaveAttribute("data-phase","idle");
  await expect(page.locator("#page-1")).toBeVisible();
  const audio = page.locator(".music-player audio");
  if (await audio.evaluate((a:HTMLAudioElement)=>a.paused)) await page.locator(".record-button").click();
  await expect.poll(()=>audio.evaluate((a:HTMLAudioElement)=>a.paused)).toBe(false);
  for(const number of [2,3,4,5,6,7,8,1]) {
    // Seek near the end, then let the browser emit native pause/ended events.
    await expect.poll(()=>audio.evaluate((a:HTMLAudioElement)=>Number.isFinite(a.duration))).toBe(true);
    await audio.evaluate((a:HTMLAudioElement)=>{ a.currentTime = a.duration - 0.15; });
    await expect(audio).toHaveJSProperty("src", `http://127.0.0.1:3100/themes/tet/${number}.m4a`);
    await expect.poll(()=>audio.evaluate((a:HTMLAudioElement)=>a.paused)).toBe(false);
  }
  await page.screenshot({path:info.outputPath("tet.png"),fullPage:true});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator(".tet-petal").first()).toBeHidden();
  await expect(page.locator(".tet-sky")).toBeHidden();
});
