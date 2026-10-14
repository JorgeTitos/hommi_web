"use client";
export function CookieSettingsButton() {
  return (
    <button type="button" className="hg-btn hg-btn--secondary" onClick={() => window.dispatchEvent(new Event("hommi:cookie-settings"))}>
      Cambiar mi elección
    </button>
  );
}
