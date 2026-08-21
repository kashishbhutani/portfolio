import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

test("portfolio includes recruiter-critical content", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const value of ["Kashish Bhutani", "Ruby on Rails", "Gartner Digital Markets", "Articore", "Download CV"]) {
    assert.match(page, new RegExp(value));
  }
});

test("downloadable CV is present", async () => {
  const cv = await stat(new URL("../public/Kashish_Bhutani_CV.pdf", import.meta.url));
  assert.ok(cv.size > 100_000);
});

test("portfolio includes verified LinkedIn recommendations", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const name of ["Dragos Pop", "Hazel Watts", "Vineet Sahu", "Fernando Lima", "Lucas Sugunoshita", "Charlene Moreno", "Rahul Singh", "Gursimranjit Singh"]) {
    assert.match(page, new RegExp(name));
  }
  assert.match(page, /id="recommendations"/);
});
