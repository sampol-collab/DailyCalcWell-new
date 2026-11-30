export const THEME_STORAGE_KEY = "dailycalcwell_theme";

/**
 * Synchronous pre-hydration script placed in <head> so the initial paint
 * applies the user's saved theme (or OS prefers-color-scheme fallback)
 * without a light/dark flash on reload.
 */
export function ThemeBootstrap() {
  const scriptCode = `
    (function () {
      try {
        var stored = window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
        var prefersDark = Boolean(
          window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        );
        var isDark = stored === "dark" || (stored !== "light" && prefersDark);
        var root = document.documentElement;
        if (isDark) {
          root.classList.add("dark");
          root.style.colorScheme = "dark";
        } else {
          root.classList.remove("dark");
          root.style.colorScheme = "light";
        }
      } catch (e) {}
    })();
  `;

  return (
    <script
      id="dailycalcwell-theme-bootstrap"
      dangerouslySetInnerHTML={{ __html: scriptCode }}
    />
  );
}
