// Prompt Kit ASN Pro — Manifest V3 Service Worker
"use strict";

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") {
    chrome.storage.local.get(["pk_asn_settings"], (res) => {
      if (!res.pk_asn_settings) {
        chrome.storage.local.set({
          pk_asn_settings: {
            autoOpenNewChat: true,
            theme: "auto", // "auto" | "light" | "dark"
            masterMode: "none", // "none" | "master_693705" | "000"
            slashTrigger: true,
            autoSendAfterInsert: false,
            showFloatingButton: true
          }
        });
      }
    });
  }
});

chrome.commands.onCommand.addListener((command) => {
  if (command === "toggle-prompt-kit") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.id) return;
      chrome.tabs.sendMessage(tab.id, { type: "PK_ASN_TOGGLE_OVERLAY" }, () => {
        // Suppress error if current tab is not Gemini/ChatGPT
        void chrome.runtime.lastError;
      });
    });
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message && message.type === "PK_ASN_OPEN_IN_ACTIVE_TAB") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.id) {
        sendResponse({ ok: false });
        return;
      }
      chrome.tabs.sendMessage(
        tab.id,
        {
          type: message.action || "PK_ASN_OPEN_OVERLAY",
          payload: message.payload || null
        },
        (resp) => {
          if (chrome.runtime.lastError) {
            sendResponse({ ok: false, error: chrome.runtime.lastError.message });
          } else {
            sendResponse({ ok: true, response: resp });
          }
        }
      );
    });
    return true; // async response
  }
});
