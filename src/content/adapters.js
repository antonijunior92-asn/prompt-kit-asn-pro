// Platform adapters for Google Gemini (gemini.google.com) and ChatGPT (chatgpt.com / chat.openai.com)
// Handles: platform detection, SPA new-conversation detection, theme detection, slash trigger (//), and prompt injection
(function (root) {
  "use strict";
  root.PromptKitASN = root.PromptKitASN || {};

  function detectPlatform() {
    if (window.__PK_MOCK_PLATFORM) return window.__PK_MOCK_PLATFORM;
    const host = (window.location.hostname || "").toLowerCase();
    if (host.includes("gemini.google.com")) return "gemini";
    if (host.includes("chatgpt.com") || host.includes("chat.openai.com")) return "chatgpt";
    return "generic";
  }

  function getPlatformLabel(platform) {
    if (platform === "gemini") return "Gemini";
    if (platform === "chatgpt") return "ChatGPT";
    return "AI Chat";
  }

  /**
   * Detect whether the host page is currently in dark mode.
   */
  function detectHostTheme() {
    const html = document.documentElement;
    const body = document.body;

    if (html.classList.contains("dark") || html.classList.contains("dark-theme") || body.classList.contains("dark-theme")) {
      return "dark";
    }
    const attrTheme = (html.getAttribute("data-theme") || body.getAttribute("data-theme") || "").toLowerCase();
    if (attrTheme.includes("dark")) return "dark";
    if (attrTheme.includes("light")) return "light";

    // Inspect computed background brightness
    try {
      const bg = getComputedStyle(body).backgroundColor || getComputedStyle(html).backgroundColor;
      const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (luminance < 0.45) return "dark";
        if (luminance > 0.55) return "light";
      }
    } catch (_) {}

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  /**
   * Find the active chat input composer element on Gemini or ChatGPT.
   */
  function findComposer(platform) {
    const selectors =
      platform === "gemini"
        ? [
            'rich-textarea .ql-editor[contenteditable="true"]',
            '.ql-editor[contenteditable="true"]',
            'div[role="textbox"][contenteditable="true"]',
            'div[contenteditable="true"][aria-label]',
            "textarea"
          ]
        : [
            '#prompt-textarea[contenteditable="true"]',
            "textarea#prompt-textarea",
            'div.ProseMirror[contenteditable="true"]',
            'div[role="textbox"][contenteditable="true"]',
            "textarea"
          ];

    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.offsetParent !== null) return el;
    }
    return null;
  }

  /**
   * Check if the current view represents a fresh / new conversation without sent messages yet.
   */
  function isNewConversation(platform) {
    if (typeof window.__PK_MOCK_IS_NEW_CHAT === "function") {
      return Boolean(window.__PK_MOCK_IS_NEW_CHAT());
    }

    const path = (window.location.pathname || "/").replace(/\/+$/, "") || "/";

    if (platform === "chatgpt") {
      // Existing conversations have /c/<id> or /g/.../c/<id>
      if (/\/c\/[^/]+/.test(path)) return false;
      const turns = document.querySelectorAll('[data-testid^="conversation-turn-"], article[data-turn-id]');
      if (turns.length > 0) return false;
      return Boolean(findComposer(platform));
    }

    if (platform === "gemini") {
      // New Gemini chat URLs are typically /app, /u/0/app, or /gem/<gemId> (without conversation ID)
      // Active chats look like /app/<hexId> or /u/0/app/<hexId>
      if (/\/app\/[a-zA-Z0-9_-]{6,}/.test(path)) return false;
      const turns = document.querySelectorAll(
        'user-query, model-response, [data-test-id="user-query"], .conversation-container user-query'
      );
      if (turns.length > 0) return false;
      return Boolean(findComposer(platform));
    }

    return false;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /**
   * Inject prompt text into Gemini or ChatGPT composer reliably so frameworks detect input state.
   */
  function insertPrompt(platform, text, { stripSlashTrigger = false, autoSend = false } = {}) {
    const composer = findComposer(platform);
    if (!composer) {
      return { ok: false, reason: "composer_not_found" };
    }

    composer.focus();

    // Textarea path (older ChatGPT or generic fallback)
    if (composer.tagName === "TEXTAREA") {
      let current = composer.value || "";
      if (stripSlashTrigger) {
        current = current.replace(/(?:^|\s)\/\/\s*$/, "");
      }
      const nextValue = current.trim() ? current.trimEnd() + "\n\n" + text : text;
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        "value"
      )?.set;
      if (nativeSetter) {
        nativeSetter.call(composer, nextValue);
      } else {
        composer.value = nextValue;
      }
      composer.dispatchEvent(new Event("input", { bubbles: true }));
      composer.dispatchEvent(new Event("change", { bubbles: true }));
      composer.focus();
      composer.selectionStart = composer.selectionEnd = nextValue.length;
    } else {
      // ContentEditable path (Gemini Quill .ql-editor & ChatGPT ProseMirror #prompt-textarea)
      let existing = (composer.innerText || "").replace(/\u200B/g, "");
      if (stripSlashTrigger) {
        existing = existing.replace(/(?:^|\s)\/\/\s*$/, "");
      }
      const finalText = existing.trim() ? existing.trimEnd() + "\n\n" + text : text;

      // Clear existing content cleanly and select all
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(composer);
      selection.removeAllRanges();
      selection.addRange(range);

      let insertedViaExec = false;
      try {
        // execCommand('insertText') natively updates ProseMirror & Quill state in Chromium
        insertedViaExec = document.execCommand("insertText", false, finalText);
      } catch (_) {
        insertedViaExec = false;
      }

      // Verify content was actually inserted; fallback to structured paragraphs
      const afterText = (composer.innerText || "").trim();
      if (!insertedViaExec || afterText.length < Math.min(8, finalText.trim().length)) {
        const lines = finalText.split("\n");
        composer.innerHTML = lines
          .map((line) => (line === "" ? "<p><br></p>" : `<p>${escapeHtml(line)}</p>`))
          .join("");
        composer.classList.remove("ql-blank");
        composer.dispatchEvent(
          new InputEvent("input", {
            bubbles: true,
            cancelable: true,
            inputType: "insertText",
            data: finalText
          })
        );
      } else {
        composer.classList.remove("ql-blank");
        composer.dispatchEvent(new Event("input", { bubbles: true }));
      }

      // Move caret to end
      try {
        const endRange = document.createRange();
        endRange.selectNodeContents(composer);
        endRange.collapse(false);
        selection.removeAllRanges();
        selection.addRange(endRange);
      } catch (_) {}
    }

    if (autoSend) {
      setTimeout(() => triggerSend(platform), 180);
    }

    return { ok: true };
  }

  function triggerSend(platform) {
    const selectors =
      platform === "gemini"
        ? [
            'button.send-button:not([disabled])',
            'button[aria-label*="Send" i]:not([disabled])',
            'button[aria-label*="Kirim" i]:not([disabled])',
            'button[data-test-id="send-button"]:not([disabled])'
          ]
        : [
            'button[data-testid="send-button"]:not([disabled])',
            'button[aria-label*="Send" i]:not([disabled])',
            'button[aria-label*="Kirim" i]:not([disabled])'
          ];

    for (const sel of selectors) {
      const btn = document.querySelector(sel);
      if (btn && !btn.disabled) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  /**
   * Observe SPA route changes, DOM resets, and "New Chat" button clicks
   * to fire `onNewChat()` once per fresh conversation.
   */
  function watchNewConversations(platform, onNewChat) {
    let wasNewChat = false;
    let initialEvaluated = false;
    let lastAutoOpenTs = 0;

    function check(forceTrigger = false) {
      const nowNew = isNewConversation(platform);

      if (!initialEvaluated) {
        if (findComposer(platform)) {
          initialEvaluated = true;
          wasNewChat = nowNew;
          if (nowNew) {
            lastAutoOpenTs = Date.now();
            onNewChat("initial");
          }
        }
        return;
      }

      // Transition from active chat -> new chat (or explicit New Chat click while in chat)
      if ((nowNew && !wasNewChat) || (forceTrigger && nowNew && Date.now() - lastAutoOpenTs > 1200)) {
        wasNewChat = true;
        lastAutoOpenTs = Date.now();
        onNewChat("transition");
      } else if (!nowNew && wasNewChat) {
        wasNewChat = false;
      }
    }

    // Patch history API for instant SPA route detection
    const origPush = history.pushState;
    const origReplace = history.replaceState;
    history.pushState = function () {
      const res = origPush.apply(this, arguments);
      setTimeout(() => check(false), 320);
      return res;
    };
    history.replaceState = function () {
      const res = origReplace.apply(this, arguments);
      setTimeout(() => check(false), 320);
      return res;
    };
    window.addEventListener("popstate", () => setTimeout(() => check(false), 320));

    // Watch explicit clicks on "New Chat" buttons
    document.addEventListener(
      "click",
      (e) => {
        const target = e.target && e.target.closest
          ? e.target.closest(
              '[data-testid="create-new-chat-button"], [data-test-id="new-chat-button"], a[href="/"], a[href="/app"], button[aria-label*="New chat" i], button[aria-label*="Percakapan baru" i], button[data-pk-new-chat]'
            )
          : null;
        if (target) {
          setTimeout(() => check(true), 420);
        }
      },
      true
    );

    // Lightweight heartbeat to catch async SPA mount & DOM clears
    const intervalId = setInterval(() => check(false), 900);
    setTimeout(() => check(false), 500);

    return () => clearInterval(intervalId);
  }

  /**
   * Watch for typing "//" inside the Gemini/ChatGPT composer to trigger quick prompt picker.
   */
  function watchSlashTrigger(platform, isEnabledFn, onTrigger) {
    let cooldown = 0;
    document.addEventListener(
      "input",
      (e) => {
        if (!isEnabledFn()) return;
        const composer = findComposer(platform);
        if (!composer) return;
        if (e.target !== composer && !composer.contains(e.target)) return;

        const val =
          composer.tagName === "TEXTAREA"
            ? composer.value
            : (composer.innerText || "").replace(/\u200B/g, "");

        if (/(?:^|\s)\/\/$/.test(val) && Date.now() - cooldown > 800) {
          cooldown = Date.now();
          onTrigger();
        }
      },
      true
    );
  }

  root.PromptKitASN.Adapters = {
    detectPlatform,
    getPlatformLabel,
    detectHostTheme,
    findComposer,
    isNewConversation,
    insertPrompt,
    triggerSend,
    watchNewConversations,
    watchSlashTrigger
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
