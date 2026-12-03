export type Theme = "light" | "dark";

export const THEME_KEY = "repai.theme";

/**
 * Runs in <head> before the page paints, so there is no flash of the wrong theme:
 * a saved choice wins, otherwise the system setting.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`;
