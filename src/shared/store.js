// Persistent storage layer for Prompt Kit ASN Pro
// Supports chrome.storage.local in extension contexts and localStorage fallback for local preview/testing
(function (root) {
  "use strict";
  root.PromptKitASN = root.PromptKitASN || {};

  const KEYS = {
    CUSTOM_PROMPTS: "pk_asn_custom_prompts",
    EDITS: "pk_asn_edits",
    FAVORITES: "pk_asn_favorites",
    RECENTS: "pk_asn_recents",
    USAGE: "pk_asn_usage",
    SETTINGS: "pk_asn_settings",
    PROFILE: "pk_asn_profile"
  };

  const DEFAULT_SETTINGS = {
    autoOpenNewChat: true,
    theme: "auto", // "auto" | "light" | "dark"
    masterMode: "none", // "none" | "master_693705" | "000"
    slashTrigger: true,
    autoSendAfterInsert: false,
    showFloatingButton: true
  };

  const DEFAULT_PROFILE = {
    instansi: "SMK Kehutanan Negeri Pekanbaru (Satker 693705)",
    jenisInstansi: "Unit Pelaksana Teknis (UPT) BP2SDM Kementerian Kehutanan",
    jabatan: "Analis Pengelolaan Keuangan APBN Ahli Muda / PPSPM",
    tugasPokok: "",
    sasaranStrategis: ""
  };

  const hasChromeStorage =
    typeof chrome !== "undefined" &&
    chrome.storage &&
    chrome.storage.local;

  function storageGet(keys) {
    return new Promise((resolve) => {
      if (hasChromeStorage) {
        chrome.storage.local.get(keys, (res) => resolve(res || {}));
      } else {
        const out = {};
        keys.forEach((k) => {
          try {
            const raw = localStorage.getItem(k);
            if (raw !== null) out[k] = JSON.parse(raw);
          } catch (_) {}
        });
        resolve(out);
      }
    });
  }

  function storageSet(obj) {
    return new Promise((resolve) => {
      if (hasChromeStorage) {
        chrome.storage.local.set(obj, () => resolve());
      } else {
        Object.keys(obj).forEach((k) => {
          try {
            localStorage.setItem(k, JSON.stringify(obj[k]));
          } catch (_) {}
        });
        resolve();
      }
    });
  }

  class PromptStore {
    constructor() {
      this.customPrompts = [];
      this.edits = {};
      this.favorites = [];
      this.recents = [];
      this.usage = {};
      this.settings = { ...DEFAULT_SETTINGS };
      this.profile = { ...DEFAULT_PROFILE };
      this._listeners = new Set();
      this._loaded = false;

      if (hasChromeStorage && chrome.storage.onChanged) {
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area !== "local") return;
          let changed = false;
          if (changes[KEYS.CUSTOM_PROMPTS]) {
            this.customPrompts = changes[KEYS.CUSTOM_PROMPTS].newValue || [];
            changed = true;
          }
          if (changes[KEYS.EDITS]) {
            this.edits = changes[KEYS.EDITS].newValue || {};
            changed = true;
          }
          if (changes[KEYS.FAVORITES]) {
            this.favorites = changes[KEYS.FAVORITES].newValue || [];
            changed = true;
          }
          if (changes[KEYS.RECENTS]) {
            this.recents = changes[KEYS.RECENTS].newValue || [];
            changed = true;
          }
          if (changes[KEYS.USAGE]) {
            this.usage = changes[KEYS.USAGE].newValue || {};
            changed = true;
          }
          if (changes[KEYS.SETTINGS]) {
            this.settings = { ...DEFAULT_SETTINGS, ...(changes[KEYS.SETTINGS].newValue || {}) };
            changed = true;
          }
          if (changes[KEYS.PROFILE]) {
            this.profile = { ...DEFAULT_PROFILE, ...(changes[KEYS.PROFILE].newValue || {}) };
            changed = true;
          }
          if (changed) this._emit();
        });
      }
    }

    async load() {
      const data = await storageGet(Object.values(KEYS));
      this.customPrompts = Array.isArray(data[KEYS.CUSTOM_PROMPTS]) ? data[KEYS.CUSTOM_PROMPTS] : [];
      this.edits = data[KEYS.EDITS] && typeof data[KEYS.EDITS] === "object" ? data[KEYS.EDITS] : {};
      this.favorites = Array.isArray(data[KEYS.FAVORITES]) ? data[KEYS.FAVORITES] : [];
      this.recents = Array.isArray(data[KEYS.RECENTS]) ? data[KEYS.RECENTS] : [];
      this.usage = data[KEYS.USAGE] && typeof data[KEYS.USAGE] === "object" ? data[KEYS.USAGE] : {};
      this.settings = { ...DEFAULT_SETTINGS, ...(data[KEYS.SETTINGS] || {}) };
      this.profile = { ...DEFAULT_PROFILE, ...(data[KEYS.PROFILE] || {}) };
      this._loaded = true;
      this._emit();
      return this;
    }

    subscribe(fn) {
      this._listeners.add(fn);
      return () => this._listeners.delete(fn);
    }

    _emit() {
      this._listeners.forEach((fn) => {
        try {
          fn(this);
        } catch (err) {
          console.error("[PromptKitASN] listener error:", err);
        }
      });
    }

    getBuiltInPrompts() {
      return root.PromptKitASN.DEFAULT_PROMPTS || [];
    }

    getAllPrompts() {
      const builtIn = this.getBuiltInPrompts().map((p) => {
        const override = this.edits[p.id];
        return {
          ...p,
          text: typeof override === "string" ? override : p.text,
          defaultText: p.text,
          isCustom: false,
          isEdited: typeof override === "string" && override !== p.text,
          isFavorite: this.favorites.includes(p.id),
          useCount: this.usage[p.id] || 0,
          tags: Array.isArray(p.tags) ? p.tags : []
        };
      });

      const custom = this.customPrompts.map((p) => ({
        ...p,
        defaultText: p.text,
        isCustom: true,
        isEdited: false,
        isFavorite: this.favorites.includes(p.id),
        useCount: this.usage[p.id] || 0,
        tags: Array.isArray(p.tags) ? p.tags : []
      }));

      // Custom prompts appear seamlessly alongside built-ins (accessible via their category & "Prompt Saya")
      return [...custom, ...builtIn];
    }

    getPromptById(id) {
      return this.getAllPrompts().find((p) => p.id === id) || null;
    }

    getCategories() {
      const all = this.getAllPrompts();
      const map = new Map();
      // Preserve natural order of built-in categories first, then any custom categories
      const builtIns = this.getBuiltInPrompts();
      builtIns.forEach((p) => {
        if (!map.has(p.category)) map.set(p.category, 0);
      });
      all.forEach((p) => {
        map.set(p.category, (map.get(p.category) || 0) + 1);
      });
      return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
    }

    async addCustomPrompt({ title, category, desc, text, tags }) {
      const cleanTags = Array.isArray(tags)
        ? tags
        : String(tags || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

      const newPrompt = {
        id: "custom_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        title: String(title || "").trim(),
        category: String(category || "Prompt Kustom").trim() || "Prompt Kustom",
        desc: String(desc || "").trim(),
        text: String(text || "").trim(),
        tags: cleanTags,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      this.customPrompts = [newPrompt, ...this.customPrompts];
      await storageSet({ [KEYS.CUSTOM_PROMPTS]: this.customPrompts });
      this._emit();
      return newPrompt;
    }

    async updateCustomPrompt(id, patch) {
      const idx = this.customPrompts.findIndex((p) => p.id === id);
      if (idx === -1) return null;

      const cleanTags =
        patch.tags === undefined
          ? this.customPrompts[idx].tags || []
          : Array.isArray(patch.tags)
          ? patch.tags
          : String(patch.tags || "")
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean);

      const updated = {
        ...this.customPrompts[idx],
        title: patch.title !== undefined ? String(patch.title).trim() : this.customPrompts[idx].title,
        category: patch.category !== undefined ? String(patch.category).trim() : this.customPrompts[idx].category,
        desc: patch.desc !== undefined ? String(patch.desc).trim() : this.customPrompts[idx].desc,
        text: patch.text !== undefined ? String(patch.text).trim() : this.customPrompts[idx].text,
        tags: cleanTags,
        updatedAt: new Date().toISOString()
      };

      this.customPrompts = [
        ...this.customPrompts.slice(0, idx),
        updated,
        ...this.customPrompts.slice(idx + 1)
      ];
      await storageSet({ [KEYS.CUSTOM_PROMPTS]: this.customPrompts });
      this._emit();
      return updated;
    }

    async deleteCustomPrompt(id) {
      this.customPrompts = this.customPrompts.filter((p) => p.id !== id);
      this.favorites = this.favorites.filter((fid) => fid !== id);
      this.recents = this.recents.filter((rid) => rid !== id);
      await storageSet({
        [KEYS.CUSTOM_PROMPTS]: this.customPrompts,
        [KEYS.FAVORITES]: this.favorites,
        [KEYS.RECENTS]: this.recents
      });
      this._emit();
    }

    async saveBuiltInEdit(id, newText) {
      const builtIn = this.getBuiltInPrompts().find((p) => p.id === id);
      if (!builtIn) return;
      if (newText === builtIn.text) {
        delete this.edits[id];
      } else {
        this.edits[id] = newText;
      }
      await storageSet({ [KEYS.EDITS]: this.edits });
      this._emit();
    }

    async resetBuiltInEdit(id) {
      if (id in this.edits) {
        delete this.edits[id];
        await storageSet({ [KEYS.EDITS]: this.edits });
        this._emit();
      }
    }

    async resetAllEdits() {
      this.edits = {};
      await storageSet({ [KEYS.EDITS]: {} });
      this._emit();
    }

    async toggleFavorite(id) {
      if (this.favorites.includes(id)) {
        this.favorites = this.favorites.filter((f) => f !== id);
      } else {
        this.favorites = [id, ...this.favorites];
      }
      await storageSet({ [KEYS.FAVORITES]: this.favorites });
      this._emit();
      return this.favorites.includes(id);
    }

    async recordUsage(id) {
      this.recents = [id, ...this.recents.filter((r) => r !== id)].slice(0, 20);
      this.usage[id] = (this.usage[id] || 0) + 1;
      await storageSet({
        [KEYS.RECENTS]: this.recents,
        [KEYS.USAGE]: this.usage
      });
      this._emit();
    }

    async updateSettings(patch) {
      this.settings = { ...this.settings, ...patch };
      await storageSet({ [KEYS.SETTINGS]: this.settings });
      this._emit();
    }

    async updateProfile(patch) {
      this.profile = { ...this.profile, ...patch };
      await storageSet({ [KEYS.PROFILE]: this.profile });
      this._emit();
    }

    composeFinalPrompt(promptObj, customBodyText) {
      const body = (customBodyText !== undefined ? customBodyText : promptObj.text).trim();
      const mode = this.settings.masterMode;
      if (
        mode &&
        mode !== "none" &&
        promptObj.id !== "master_693705" &&
        promptObj.id !== "000"
      ) {
        const master = this.getPromptById(mode);
        if (master) {
          let masterText = master.text.trim();
          // Auto-fill Master Umum profile variables if available
          if (mode === "000") {
            masterText = root.PromptKitASN.Search.applyProfileDefaults(masterText, this.profile);
          }
          return masterText + "\n\n---\n\n" + body;
        }
      }
      return body;
    }

    exportBackup() {
      return JSON.stringify(
        {
          schema: "prompt-kit-asn-pro-backup-v1",
          exportedAt: new Date().toISOString(),
          customPrompts: this.customPrompts,
          edits: this.edits,
          favorites: this.favorites,
          settings: this.settings,
          profile: this.profile
        },
        null,
        2
      );
    }

    async importBackup(jsonString, { merge = true } = {}) {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Format JSON tidak valid.");
      }

      if (Array.isArray(parsed.customPrompts)) {
        if (merge) {
          const existingIds = new Set(this.customPrompts.map((p) => p.id));
          const incoming = parsed.customPrompts.filter(
            (p) => p && p.title && p.text && !existingIds.has(p.id)
          );
          this.customPrompts = [...incoming, ...this.customPrompts];
        } else {
          this.customPrompts = parsed.customPrompts.filter((p) => p && p.title && p.text);
        }
      }

      if (parsed.edits && typeof parsed.edits === "object") {
        this.edits = merge ? { ...this.edits, ...parsed.edits } : { ...parsed.edits };
      }

      if (Array.isArray(parsed.favorites)) {
        this.favorites = merge
          ? Array.from(new Set([...this.favorites, ...parsed.favorites]))
          : parsed.favorites;
      }

      if (parsed.settings && typeof parsed.settings === "object") {
        this.settings = { ...this.settings, ...parsed.settings };
      }

      if (parsed.profile && typeof parsed.profile === "object") {
        this.profile = { ...this.profile, ...parsed.profile };
      }

      await storageSet({
        [KEYS.CUSTOM_PROMPTS]: this.customPrompts,
        [KEYS.EDITS]: this.edits,
        [KEYS.FAVORITES]: this.favorites,
        [KEYS.SETTINGS]: this.settings,
        [KEYS.PROFILE]: this.profile
      });
      this._emit();
      return {
        customCount: this.customPrompts.length,
        editsCount: Object.keys(this.edits).length
      };
    }
  }

  root.PromptKitASN.Store = new PromptStore();
})(typeof globalThis !== "undefined" ? globalThis : window);
