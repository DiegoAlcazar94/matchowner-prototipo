import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("demo del MOW", () => {
  test("solo hay MOW si el interés es mutuo, y el foco no se pierde", async ({ page }) => {
    await page.goto("/");
    const demo = page.getByRole("group", { name: /Demostración de la app/ });
    const primary = demo.getByRole("button").last();

    await primary.focus();
    await page.keyboard.press("Enter");
    await expect(primary).toHaveText("Esperando");
    await expect(demo.getByRole("img", { name: "MOW" })).toBeVisible();
    await expect(demo).toContainText("A Marta también le encajas");
    await expect(primary).toBeFocused();

    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
    await expect(demo).toContainText("Esta vez no hay MOW");
    await expect(demo.getByRole("img", { name: "MOW" })).toHaveCount(0);
  });

  test("la demo es accesible también durante el MOW", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.getByRole("button", { name: "Me encaja" }).click();
    await expect(page.getByRole("img", { name: "MOW" })).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).include(".hero-phone").analyze();
    expect(violations).toEqual([]);
  });
});

test.describe("cerradura", () => {
  const sizes = [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
    { width: 2560, height: 1080 },
  ];

  for (const size of sizes) {
    test(`se abre del todo a ${size.width} × ${size.height}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto("/");
      const section = page.locator(".keyhole");
      const caption = page.locator(".keyhole-caption");
      const scrollTo = (end: boolean) =>
        section.evaluate((element, toEnd) => {
          const top = element.getBoundingClientRect().top + window.scrollY;
          const distance = element.clientHeight - window.innerHeight;
          window.scrollTo({ top: top + (toEnd ? distance : 0), behavior: "instant" });
        }, end);

      await scrollTo(false);
      await expect(page.locator(".keyhole-title")).toHaveCSS("opacity", "1");
      await expect(caption).toHaveCSS("opacity", "0");

      await scrollTo(true);
      await expect(caption).toHaveCSS("opacity", "1");
      // Ninguna esquina de la pantalla debe seguir tapada por la pared.
      const covered = await page.evaluate(() => {
        const wall = document.querySelector<SVGPathElement>(".keyhole-cover path")!;
        const matrix = wall.getScreenCTM()!.inverse();
        const corners = [
          [0, 0],
          [innerWidth, 0],
          [0, innerHeight],
          [innerWidth, innerHeight],
        ];
        return corners.filter(([x, y]) =>
          wall.isPointInFill(new DOMPoint(x, y).matrixTransform(matrix)),
        );
      });
      expect(covered).toEqual([]);
    });
  }

  test("con movimiento reducido se ve quieta y con todo el texto", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator(".keyhole-title")).toHaveCSS("opacity", "1");
    await expect(page.locator(".keyhole-caption")).toHaveCSS("opacity", "1");
    const height = await page.locator(".keyhole").evaluate((element) => element.clientHeight);
    expect(height).toBeLessThan(800);
  });
});
