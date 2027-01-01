export const THEME_KEY = "theme";

/** The page is dark until a visitor chooses otherwise. Runs before first paint, so nothing flashes. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="auto")document.documentElement.dataset.theme=t}catch(e){}`;
