import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { findPlaceholders } from "../scripts/placeholders.mjs";

const pages = ["/", "/auditoria/", "/privacidad/", "/terminos/", "/eliminar-cuenta/"];
const widths = [320, 375, 768, 1024, 1280, 1366, 1440, 1920];

for (const width of widths) {
  test(`sin scroll horizontal a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of pages) {
      await page.goto(path);
      // Se mide en varios puntos porque el dashboard cambia con el scroll.
      const overflow = await page.evaluate(async () => {
        const root = document.documentElement;
        let max = 0;
        for (let top = 0; top <= root.scrollHeight; top += 300) {
          window.scrollTo({ top, behavior: "instant" });
          await new Promise(requestAnimationFrame);
          max = Math.max(max, root.scrollWidth - root.clientWidth);
        }
        return max;
      });
      expect(overflow, path).toBe(0);
    }
  });
}

test("la demo reproduce el fallo original y su corrección", async ({ page }) => {
  await page.goto("/auditoria/");
  const overflow = page.getByTestId("tilt-demo-overflow");
  await expect(overflow).toHaveText(/^[1-9]\d* px$/);
  await page.getByLabel("Corregido").check();
  await expect(overflow).toHaveText("0 px");
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("el titular no depende de React para verse", async ({ page }) => {
    await page.goto("/");
    const title = page.getByRole("heading", { level: 1 });
    await expect(title).toBeVisible();
    // toBeVisible() no tiene en cuenta la opacidad: se comprueba aparte.
    for (const element of [title, title.locator("..")]) {
      await expect(element).toHaveCSS("opacity", "1");
    }
  });
});

test("con movimiento reducido no hay animaciones", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator(".tilt-card")).toHaveCSS("transform", "none");
});

test("el detector reconoce notas internas y respeta el texto normal", () => {
  expect(findPlaceholders("<dd>[EMAIL PRIVACIDAD]</dd>")).toHaveLength(1);
  expect(findPlaceholders("<p>Campos pendientes antes de publicación</p>")).toHaveLength(2);
  expect(findPlaceholders("<p>Verificamos cada piso antes de publicar.</p>")).toHaveLength(0);
});

test("navegar por el menú no produce errores", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.getByRole("link", { name: "Qué se ha corregido" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Qué se ha corregido y cómo");
  await page.getByRole("link", { name: "Política de privacidad" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidad");
  expect(errors).toEqual([]);
});

for (const path of pages) {
  test(`accesibilidad y cabeceras en ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    const headers = response!.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
