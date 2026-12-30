// Prompt Kit ASN Pro — Chrome Toolbar Popup Controller
(function (root) {
  "use strict";

  const PK = root.PromptKitASN;

  function insertIntoActiveTab(text, opts = {}) {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.runtime || !chrome.runtime.sendMessage) {
        resolve({ ok: false });
        return;
      }
      chrome.runtime.sendMessage(
        {
          type: "PK_ASN_OPEN_IN_ACTIVE_TAB",
          action: "PK_ASN_INSERT_TEXT",
          payload: { text, autoSend: Boolean(opts.autoSend) }
        },
        (resp) => {
          if (chrome.runtime.lastError || !resp || !resp.ok) {
            resolve({ ok: false });
            return;
          }
          resolve(resp.response || { ok: true });
        }
      );
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const ui = new PK.PromptKitUI({
      mode: "popup",
      platform: "generic",
      onInsert: async (text, opts) => {
        const res = await insertIntoActiveTab(text, opts);
        if (res && res.ok) {
          setTimeout(() => window.close(), 350);
        }
        return res;
      }
    });
    ui.mount(document.getElementById("app"));
  });
})(typeof globalThis !== "undefined" ? globalThis : window);
