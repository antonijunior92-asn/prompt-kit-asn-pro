// Prompt Kit ASN Pro — Content Script Entrypoint (Gemini & ChatGPT)
(function (root) {
  "use strict";

  if (window.__PK_ASN_INITIALIZED__) return;
  window.__PK_ASN_INITIALIZED__ = true;

  const PK = root.PromptKitASN;
  const Adapters = PK.Adapters;
  const Store = PK.Store;

  const platform = Adapters.detectPlatform();
  const cssUrl =
    typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.getURL
      ? chrome.runtime.getURL("src/shared/styles.css")
      : window.__PK_CSS_URL || "../src/shared/styles.css";

  const ui = new PK.PromptKitUI({
    mode: "overlay",
    platform,
    cssUrl,
    onInsert: (text, opts) => Adapters.insertPrompt(platform, text, opts)
  });

  // Expose handle for debugging / local preview simulator
  window.__PK_ASN_UI__ = ui;

  ui.mount().then(() => {
    // 1. Auto-open when user opens a new conversation on Gemini or ChatGPT
    Adapters.watchNewConversations(platform, () => {
      if (Store.settings.autoOpenNewChat && !ui.isOpen) {
        ui.open({ viaSlash: false });
      }
    });

    // 2. Inline "//" quick trigger inside chat composer
    Adapters.watchSlashTrigger(
      platform,
      () => Boolean(Store.settings.slashTrigger),
      () => {
        if (!ui.isOpen) {
          ui.open({ viaSlash: true });
        }
      }
    );

    // 3. Watch host theme changes dynamically (e.g. toggling dark/light in ChatGPT/Gemini)
    const themeObserver = new MutationObserver(() => {
      if (Store.settings.theme === "auto") {
        ui._applyTheme();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"]
    });
    if (document.body) {
      themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "style"]
      });
    }

    // 4. Listen for messages from background service worker or toolbar popup
    if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
      chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
        if (!msg || !msg.type) return;
        if (msg.type === "PK_ASN_TOGGLE_OVERLAY") {
          ui.toggle();
          sendResponse({ ok: true, isOpen: ui.isOpen });
        } else if (msg.type === "PK_ASN_OPEN_OVERLAY") {
          ui.open({ viaSlash: false });
          sendResponse({ ok: true });
        } else if (msg.type === "PK_ASN_INSERT_TEXT" && msg.payload) {
          const res = Adapters.insertPrompt(platform, msg.payload.text, {
            autoSend: Boolean(msg.payload.autoSend)
          });
          if (res.ok) {
            ui.showToast("Prompt disisipkan dari toolbar ekstensi");
          }
          sendResponse(res);
        }
      });
    }
  });
})(typeof globalThis !== "undefined" ? globalThis : window);
