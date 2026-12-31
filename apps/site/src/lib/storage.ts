export const localeKey = "my-design:locale";
export const themeKey = "my-design:theme";

export function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    if (!(
      error instanceof DOMException &&
      (error.name === "SecurityError" || error.name === "QuotaExceededError")
    ))
      throw error;
  }
}
