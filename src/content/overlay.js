// Prompt Kit ASN Pro — Shared UI Controller (Shadow DOM Overlay & Toolbar Popup)
(function (root) {
  "use strict";
  root.PromptKitASN = root.PromptKitASN || {};

  class PromptKitUI {
    constructor(options = {}) {
      this.mode = options.mode || "overlay"; // "overlay" | "popup"
      this.platform = options.platform || "generic";
      this.cssUrl = options.cssUrl || "";
      this.onInsert = options.onInsert || null;
      this.store = root.PromptKitASN.Store;
      this.Search = root.PromptKitASN.Search;
      this.ICONS = root.PromptKitASN.ICONS;
      this.Adapters = root.PromptKitASN.Adapters;

      // UI state
      this.isOpen = this.mode === "popup";
      this.viewMode = "browse"; // "browse" | "editor" | "settings"
      this.activeCategory = "all"; // "all" | "favorites" | "recent" | "custom" | <categoryName>
      this.searchQuery = "";
      this.selectedId = null;
      this.editingPromptId = null; // null = create new, string = editing existing custom prompt
      this.variableValues = {}; // per-selection variable map
      this.draftTextOverride = null; // live edited text for current selection
      this.openedViaSlash = false;
      this.confirmDeleteId = null;
      this.confirmResetAll = false;
      this._toastTimer = null;

      // DOM refs
      this.host = null;
      this.shadow = null;
      this.rootEl = null;
    }

    async mount(containerEl = null) {
      await this.store.load();

      if (this.mode === "overlay") {
        this.host = document.createElement("div");
        this.host.id = "pk-asn-extension-host";
        this.host.style.cssText = "all: initial; position: fixed; z-index: 2147483640;";
        document.documentElement.appendChild(this.host);
        this.shadow = this.host.attachShadow({ mode: "open" });

        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = this.cssUrl;
        this.shadow.appendChild(link);

        this.rootEl = document.createElement("div");
        this.rootEl.className = "pk-root";
        this.shadow.appendChild(this.rootEl);
      } else {
        this.rootEl = containerEl || document.getElementById("app");
        this.rootEl.classList.add("pk-root", "pk-popup-mode");
      }

      this._applyTheme();
      this._buildShell();
      this._bindGlobalEvents();
      this._selectInitialPrompt();
      this.render();

      this.store.subscribe(() => {
        this._applyTheme();
        this.render();
      });
    }

    _resolveTheme() {
      const pref = this.store.settings.theme || "auto";
      if (pref === "light" || pref === "dark") return pref;
      if (this.mode === "overlay" && this.Adapters) {
        return this.Adapters.detectHostTheme();
      }
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    _applyTheme() {
      if (!this.rootEl) return;
      this.rootEl.setAttribute("data-theme", this._resolveTheme());
    }

    _buildShell() {
      const I = this.ICONS;
      const platformLabel = this.Adapters ? this.Adapters.getPlatformLabel(this.platform) : "AI";

      if (this.mode === "overlay") {
        this.rootEl.innerHTML = `
          <button type="button" class="pk-fab" id="pkFab" title="Buka Prompt Kit ASN (Alt+P)">
            <span class="pk-fab-icon">${I.spark(14)}</span>
            <span>Prompt ASN</span>
            <span class="pk-fab-kbd">Alt+P</span>
          </button>

          <div class="pk-backdrop" id="pkBackdrop" role="dialog" aria-modal="true" aria-label="Prompt Kit ASN Pro">
            <div class="pk-modal" id="pkModal">
              ${this._headerHtml(platformLabel)}
              <div class="pk-body" id="pkBrowseBody"></div>
              <div class="pk-subview" id="pkSubview" style="display:none;"></div>
              ${this._statusBarHtml()}
            </div>
          </div>

          <div class="pk-toast" id="pkToast" role="status" aria-live="polite"></div>
        `;
      } else {
        this.rootEl.innerHTML = `
          ${this._headerHtml("Satker 693705")}
          <div class="pk-body" id="pkBrowseBody"></div>
          <div class="pk-subview" id="pkSubview" style="display:none;"></div>
          ${this._statusBarHtml()}
          <div class="pk-toast" id="pkToast" role="status" aria-live="polite"></div>
        `;
      }

      this.$ = (sel) => this.rootEl.querySelector(sel);
      this.els = {
        fab: this.$("#pkFab"),
        backdrop: this.$("#pkBackdrop"),
        modal: this.$("#pkModal"),
        searchInput: this.$("#pkSearchInput"),
        searchClear: this.$("#pkSearchClear"),
        addBtn: this.$("#pkAddBtn"),
        themeBtn: this.$("#pkThemeBtn"),
        settingsBtn: this.$("#pkSettingsBtn"),
        closeBtn: this.$("#pkCloseBtn"),
        browseBody: this.$("#pkBrowseBody"),
        subview: this.$("#pkSubview"),
        toast: this.$("#pkToast")
      };

      // Wire shell header actions
      if (this.els.fab) {
        this.els.fab.addEventListener("click", () => this.open({ viaSlash: false }));
      }
      if (this.els.backdrop) {
        this.els.backdrop.addEventListener("click", (e) => {
          if (e.target === this.els.backdrop) this.close();
        });
      }
      if (this.els.closeBtn) {
        this.els.closeBtn.addEventListener("click", () => this.close());
      }

      this.els.searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value;
        if (this.viewMode !== "browse") this.viewMode = "browse";
        this.confirmDeleteId = null;
        this._syncSelectionAfterFilter();
        this.render();
      });

      this.els.searchClear.addEventListener("click", () => {
        this.searchQuery = "";
        this.els.searchInput.value = "";
        this.els.searchInput.focus();
        this._syncSelectionAfterFilter();
        this.render();
      });

      this.els.addBtn.addEventListener("click", () => {
        this.openEditor(null);
      });

      this.els.themeBtn.addEventListener("click", () => {
        const order = ["auto", "light", "dark"];
        const cur = this.store.settings.theme || "auto";
        const next = order[(order.indexOf(cur) + 1) % order.length];
        this.store.updateSettings({ theme: next });
        const label = next === "auto" ? "Otomatis" : next === "dark" ? "Gelap" : "Terang";
        this.showToast(`Tema: ${label}`);
      });

      this.els.settingsBtn.addEventListener("click", () => {
        this.viewMode = this.viewMode === "settings" ? "browse" : "settings";
        this.confirmResetAll = false;
        this.render();
      });
    }

    _headerHtml(subLabel) {
      const I = this.ICONS;
      return `
        <header class="pk-header">
          <div class="pk-brand">
            <div class="pk-brand-mark">${I.spark(15)}</div>
            <div class="pk-brand-text">
              <span class="pk-brand-title">Prompt Kit ASN</span>
              <span class="pk-brand-sub">Satker 693705 • ${this.Search.escapeHtml(subLabel)}</span>
            </div>
          </div>

          <div class="pk-search-wrap">
            <span class="pk-search-icon">${I.search(15)}</span>
            <input
              type="text"
              class="pk-search-input"
              id="pkSearchInput"
              placeholder="Cari prompt, nomor (073, PPSPM), kelompok, atau kata kunci..."
              autocomplete="off"
              spellcheck="false"
            />
            <button type="button" class="pk-search-clear" id="pkSearchClear" title="Hapus pencarian" style="display:none;">
              ${I.close(13)}
            </button>
          </div>

          <div class="pk-header-actions">
            <button type="button" class="pk-btn pk-btn-primary" id="pkAddBtn" title="Tambah prompt baru">
              ${I.plus(14)}
              <span>Prompt Baru</span>
            </button>
            <button type="button" class="pk-icon-btn" id="pkThemeBtn" title="Ganti tema (Otomatis / Terang / Gelap)">
              ${I.sun(16)}
            </button>
            <button type="button" class="pk-icon-btn" id="pkSettingsBtn" title="Pengaturan & Profil Instansi">
              ${I.sliders(16)}
            </button>
            ${
              this.mode === "overlay"
                ? `<button type="button" class="pk-icon-btn" id="pkCloseBtn" title="Tutup (Esc)">${I.close(16)}</button>`
                : ""
            }
          </div>
        </header>
      `;
    }

    _statusBarHtml() {
      const I = this.ICONS;
      return `
        <footer class="pk-statusbar">
          <div class="pk-shortcuts">
            <span class="pk-kbd-hint"><kbd class="pk-kbd">↑</kbd><kbd class="pk-kbd">↓</kbd> Pilih</span>
            <span class="pk-kbd-hint"><kbd class="pk-kbd">Enter</kbd> Sisipkan</span>
            ${
              this.mode === "overlay"
                ? `<span class="pk-kbd-hint"><kbd class="pk-kbd">//</kbd> Pemicu cepat</span>
                   <span class="pk-kbd-hint"><kbd class="pk-kbd">Esc</kbd> Tutup</span>`
                : `<span class="pk-kbd-hint"><kbd class="pk-kbd">Alt+P</kbd> di Gemini/ChatGPT</span>`
            }
          </div>
          <div class="pk-privacy-note" title="Samarkan NIK, NIP, dan nomor rekening sebelum dikirim ke AI publik">
            ${I.shield(12)}
            <span>Offline • Samarkan NIK/NIP/rekening sebelum kirim</span>
          </div>
        </footer>
      `;
    }

    _bindGlobalEvents() {
      const keyTarget = this.mode === "overlay" ? document : window;
      keyTarget.addEventListener("keydown", (e) => {
        // Alt+P toggles overlay anywhere on Gemini/ChatGPT
        if (this.mode === "overlay" && e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "p") {
          e.preventDefault();
          e.stopPropagation();
          this.toggle();
          return;
        }

        if (!this.isOpen) return;

        if (e.key === "Escape") {
          e.preventDefault();
          if (this.viewMode !== "browse") {
            this.viewMode = "browse";
            this.render();
          } else if (this.mode === "overlay") {
            this.close();
          }
          return;
        }

        // Only handle list navigation when in browse mode and not typing inside a textarea/var input
        if (this.viewMode !== "browse") return;
        const active = this.shadow ? this.shadow.activeElement : document.activeElement;
        const inTextareaOrVar =
          active &&
          (active.tagName === "TEXTAREA" ||
            (active.tagName === "INPUT" && active.id !== "pkSearchInput"));
        if (inTextareaOrVar) return;

        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          const list = this._getFilteredPrompts();
          if (!list.length) return;
          e.preventDefault();
          const idx = list.findIndex((p) => p.id === this.selectedId);
          const nextIdx =
            e.key === "ArrowDown"
              ? (idx + 1) % list.length
              : (idx - 1 + list.length) % list.length;
          this._selectPrompt(list[nextIdx].id);
          this.render();
          const row = this.rootEl.querySelector(`.pk-row[data-id="${CSS.escape(this.selectedId)}"]`);
          if (row) row.scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
          const prompt = this.store.getPromptById(this.selectedId);
          if (prompt) {
            e.preventDefault();
            this._handleInsertOrCopy(prompt, { autoSend: e.shiftKey });
          }
        }
      });
    }

    open({ viaSlash = false } = {}) {
      this.openedViaSlash = viaSlash;
      this.isOpen = true;
      this._applyTheme();
      if (this.els.backdrop) {
        this.els.backdrop.classList.add("pk-open");
      }
      this.render();
      setTimeout(() => {
        if (this.viewMode === "browse" && this.els.searchInput) {
          this.els.searchInput.focus();
          this.els.searchInput.select();
        }
      }, 60);
    }

    close() {
      if (this.mode !== "overlay") return;
      this.isOpen = false;
      this.openedViaSlash = false;
      if (this.els.backdrop) {
        this.els.backdrop.classList.remove("pk-open");
      }
    }

    toggle() {
      if (this.isOpen) this.close();
      else this.open();
    }

    showToast(msg) {
      if (!this.els.toast) return;
      this.els.toast.innerHTML = `${this.ICONS.check(14)} <span>${this.Search.escapeHtml(msg)}</span>`;
      this.els.toast.classList.add("pk-show");
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        this.els.toast.classList.remove("pk-show");
      }, 2200);
    }

    _getFilteredPrompts() {
      const all = this.store.getAllPrompts();
      return this.Search.filterAndRank(all, {
        view: this.activeCategory,
        query: this.searchQuery,
        recents: this.store.recents
      });
    }

    _selectInitialPrompt() {
      const list = this._getFilteredPrompts();
      if (list.length) {
        this._selectPrompt(list[0].id);
      }
    }

    _syncSelectionAfterFilter() {
      const list = this._getFilteredPrompts();
      if (!list.length) {
        this.selectedId = null;
        return;
      }
      if (!list.some((p) => p.id === this.selectedId)) {
        this._selectPrompt(list[0].id);
      }
    }

    _selectPrompt(id) {
      if (this.selectedId === id) return;
      this.selectedId = id;
      this.confirmDeleteId = null;
      this.draftTextOverride = null;
      this.variableValues = {};

      const prompt = this.store.getPromptById(id);
      if (prompt) {
        const placeholders = this.Search.extractPlaceholders(prompt.text);
        placeholders.forEach((ph) => {
          const sug = this.Search.getProfileSuggestion(ph.token, this.store.profile);
          if (sug) this.variableValues[ph.token] = sug;
        });
      }
    }

    _getComputedPromptText(prompt) {
      if (this.draftTextOverride !== null) return this.draftTextOverride;
      return this.Search.applyPlaceholderValues(prompt.text, this.variableValues);
    }

    openEditor(promptId = null) {
      this.editingPromptId = promptId;
      this.viewMode = "editor";
      this.render();
      setTimeout(() => {
        const titleInput = this.$("#pkFormTitle");
        if (titleInput) titleInput.focus();
      }, 40);
    }

    async _copyToClipboard(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (_) {}
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        return true;
      } catch (_) {
        return false;
      }
    }

    async _handleInsertOrCopy(prompt, { autoSend = false, copyOnly = false } = {}) {
      const bodyText = this._getComputedPromptText(prompt);
      const finalPayload = this.store.composeFinalPrompt(prompt, bodyText);
      await this.store.recordUsage(prompt.id);

      if (copyOnly) {
        const ok = await this._copyToClipboard(finalPayload);
        this.showToast(ok ? "Prompt disalin ke clipboard" : "Gagal menyalin otomatis");
        return;
      }

      if (this.onInsert) {
        const res = await this.onInsert(finalPayload, {
          stripSlashTrigger: this.openedViaSlash,
          autoSend: autoSend || this.store.settings.autoSendAfterInsert
        });
        if (res && res.ok) {
          this.showToast(
            autoSend || this.store.settings.autoSendAfterInsert
              ? "Prompt disisipkan & dikirim!"
              : "Prompt berhasil disisipkan ke kolom chat"
          );
          if (this.mode === "overlay") this.close();
          return;
        }
      }

      // Fallback to clipboard if composer not found or popup on non-AI tab
      const ok = await this._copyToClipboard(finalPayload);
      this.showToast(
        ok
          ? "Kolom chat tidak aktif — prompt disalin ke clipboard"
          : "Gagal menyisipkan prompt"
      );
    }

    render() {
      if (!this.rootEl) return;

      // Update floating button visibility
      if (this.els.fab) {
        this.els.fab.classList.toggle("pk-hidden", !this.store.settings.showFloatingButton);
      }

      // Update header icon states
      const themeNow = this._resolveTheme();
      this.els.themeBtn.innerHTML = themeNow === "dark" ? this.ICONS.moon(16) : this.ICONS.sun(16);
      this.els.settingsBtn.classList.toggle("pk-active", this.viewMode === "settings");
      this.els.searchInput.disabled = this.viewMode === "editor";
      this.els.searchClear.style.display = this.searchQuery && this.viewMode !== "editor" ? "inline-flex" : "none";

      if (this.viewMode === "browse") {
        this.els.browseBody.style.display = "grid";
        this.els.subview.style.display = "none";
        this._renderBrowse();
      } else if (this.viewMode === "editor") {
        this.els.browseBody.style.display = "none";
        this.els.subview.style.display = "flex";
        this._renderEditor();
      } else if (this.viewMode === "settings") {
        this.els.browseBody.style.display = "none";
        this.els.subview.style.display = "flex";
        this._renderSettings();
      }
    }

    _renderBrowse() {
      const I = this.ICONS;
      const E = this.Search.escapeHtml;
      const all = this.store.getAllPrompts();
      const categories = this.store.getCategories();
      const filtered = this._getFilteredPrompts();

      if (filtered.length && !filtered.some((p) => p.id === this.selectedId)) {
        this._selectPrompt(filtered[0].id);
      }
      const selected = filtered.find((p) => p.id === this.selectedId) || null;

      // Preserve scroll positions for sidebar & list
      const prevSidebarScroll = this.$(".pk-sidebar")?.scrollTop || 0;
      const prevListScroll = this.$(".pk-list")?.scrollTop || 0;

      const favCount = all.filter((p) => p.isFavorite).length;
      const recentCount = this.store.recents.filter((id) => all.some((p) => p.id === id)).length;
      const customCount = all.filter((p) => p.isCustom).length;

      const navItem = (key, label, iconHtml, count) => `
        <button type="button" class="pk-nav-item ${this.activeCategory === key ? "pk-active" : ""}" data-cat="${E(key)}">
          <span class="pk-nav-left">
            ${iconHtml}
            <span class="pk-nav-label">${E(label)}</span>
          </span>
          <span class="pk-count">${count}</span>
        </button>
      `;

      const sidebarHtml = `
        <aside class="pk-sidebar" aria-label="Kategori Prompt">
          ${navItem("all", "Semua Prompt", I.layers(14), all.length)}
          ${navItem("favorites", "Favorit", I.star(14, this.activeCategory === "favorites"), favCount)}
          ${navItem("recent", "Terakhir Dipakai", I.clock(14), recentCount)}
          ${navItem("custom", "Prompt Saya", I.bookmark(14), customCount)}
          <div class="pk-nav-section-label">Kelompok Prompt</div>
          ${categories.map((c) => navItem(c.name, c.name, I.folder(13), c.count)).join("")}
        </aside>
      `;

      const listHtml = `
        <section class="pk-list-col" aria-label="Daftar Prompt">
          <div class="pk-list-meta">
            <span>Menampilkan <strong>${filtered.length}</strong> prompt</span>
            ${this.searchQuery ? `<span>Hasil pencarian</span>` : `<span>${E(this._activeCategoryTitle())}</span>`}
          </div>
          <div class="pk-list">
            ${
              filtered.length === 0
                ? `<div class="pk-empty">
                     <div class="pk-empty-title">Tidak ada prompt yang cocok</div>
                     <div>Coba kata kunci lain atau buat prompt baru.</div>
                     <button type="button" class="pk-btn pk-btn-primary pk-btn-sm" id="pkEmptyAddBtn">
                       ${I.plus(13)} Buat Prompt Baru
                     </button>
                   </div>`
                : filtered
                    .map((p) => {
                      const isSel = selected && p.id === selected.id;
                      return `
                        <div class="pk-row ${isSel ? "pk-selected" : ""}" data-id="${E(p.id)}" role="option" aria-selected="${isSel}">
                          <div class="pk-row-top">
                            <div class="pk-row-title">${this.Search.highlightText(p.title, this.searchQuery)}</div>
                            <button
                              type="button"
                              class="pk-star-btn ${p.isFavorite ? "pk-starred" : ""}"
                              data-star="${E(p.id)}"
                              title="${p.isFavorite ? "Hapus dari favorit" : "Simpan ke favorit"}"
                            >
                              ${I.star(13, p.isFavorite)}
                            </button>
                          </div>
                          ${
                            p.desc
                              ? `<div class="pk-row-desc">${this.Search.highlightText(p.desc, this.searchQuery)}</div>`
                              : ""
                          }
                          <div class="pk-row-badges">
                            ${
                              this.activeCategory === "all" ||
                              this.activeCategory === "favorites" ||
                              this.activeCategory === "recent" ||
                              this.activeCategory === "custom"
                                ? `<span class="pk-pill">${E(p.category)}</span>`
                                : ""
                            }
                            ${p.isCustom ? `<span class="pk-pill pk-pill-custom">Kustom</span>` : ""}
                            ${p.isEdited ? `<span class="pk-pill pk-pill-edited">Disunting</span>` : ""}
                          </div>
                        </div>
                      `;
                    })
                    .join("")
            }
          </div>
        </section>
      `;

      const detailHtml = selected ? this._renderDetailHtml(selected) : `
        <section class="pk-detail">
          <div class="pk-empty">
            <div class="pk-empty-title">Pilih salah satu prompt</div>
            <div>Klik prompt di sebelah kiri untuk melihat pratinjau, mengisi variabel, dan menyisipkannya ke percakapan.</div>
          </div>
        </section>
      `;

      this.els.browseBody.innerHTML = sidebarHtml + listHtml + detailHtml;

      // Restore scroll positions
      const newSidebar = this.$(".pk-sidebar");
      const newList = this.$(".pk-list");
      if (newSidebar) newSidebar.scrollTop = prevSidebarScroll;
      if (newList) newList.scrollTop = prevListScroll;

      this._bindBrowseEvents(selected);
    }

    _activeCategoryTitle() {
      if (this.activeCategory === "all") return "Semua";
      if (this.activeCategory === "favorites") return "Favorit";
      if (this.activeCategory === "recent") return "Riwayat";
      if (this.activeCategory === "custom") return "Prompt Saya";
      return this.activeCategory;
    }

    _renderDetailHtml(prompt) {
      const I = this.ICONS;
      const E = this.Search.escapeHtml;
      const placeholders = this.Search.extractPlaceholders(prompt.text);
      const computedText = this._getComputedPromptText(prompt);
      const masterMode = this.store.settings.masterMode || "none";
      const platformLabel =
        this.mode === "popup"
          ? "Tab Aktif"
          : this.Adapters
          ? this.Adapters.getPlatformLabel(this.platform)
          : "Chat";

      const isMasterPrompt = prompt.id === "master_693705" || prompt.id === "000";

      const varsHtml =
        placeholders.length > 0
          ? `
          <div class="pk-vars-box">
            <div class="pk-vars-header">
              <div class="pk-vars-title">
                ${I.braces(14)}
                <span>Pengisi Variabel Cepat (${placeholders.length})</span>
              </div>
              <button type="button" class="pk-btn pk-btn-ghost pk-btn-sm" id="pkClearVarsBtn">Kosongkan</button>
            </div>
            <div class="pk-vars-grid">
              ${placeholders
                .map((ph, idx) => {
                  const val = this.variableValues[ph.token] || "";
                  return `
                    <div class="pk-var-field ${ph.isLong ? "pk-var-wide" : ""}">
                      <label class="pk-var-label" for="pkVar_${idx}" title="${E(ph.label)}">${E(ph.label)}</label>
                      <input
                        type="text"
                        class="pk-input pk-var-input"
                        id="pkVar_${idx}"
                        data-token="${E(ph.token)}"
                        value="${E(val)}"
                        placeholder="Isi ${E(ph.label)}..."
                      />
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
          : "";

      return `
        <section class="pk-detail" aria-label="Detail Prompt">
          <div class="pk-detail-scroll">
            <div class="pk-detail-head">
              <div>
                <div class="pk-detail-cat">${E(prompt.category)}</div>
                <h2 class="pk-detail-title">${E(prompt.title)}</h2>
                ${prompt.desc ? `<p class="pk-detail-desc">${E(prompt.desc)}</p>` : ""}
                ${
                  prompt.tags && prompt.tags.length
                    ? `<div class="pk-row-badges" style="margin-top:6px;">
                        ${prompt.tags.map((t) => `<span class="pk-pill">#${E(t)}</span>`).join("")}
                       </div>`
                    : ""
                }
              </div>

              <div class="pk-detail-tools">
                <button type="button" class="pk-icon-btn ${prompt.isFavorite ? "pk-active" : ""}" id="pkDetailStar" title="Favorit">
                  ${I.star(15, prompt.isFavorite)}
                </button>
                <button type="button" class="pk-icon-btn" id="pkDetailDuplicate" title="Duplikat sebagai Prompt Saya">
                  ${I.duplicate(15)}
                </button>
                ${
                  prompt.isCustom
                    ? `<button type="button" class="pk-icon-btn" id="pkDetailEdit" title="Edit prompt">${I.edit(15)}</button>
                       <button type="button" class="pk-btn pk-btn-danger pk-btn-sm" id="pkDetailDelete" title="Hapus prompt">
                         ${I.trash(14)}
                         ${this.confirmDeleteId === prompt.id ? "<span>Yakin Hapus?</span>" : ""}
                       </button>`
                    : prompt.isEdited
                    ? `<button type="button" class="pk-btn pk-btn-ghost pk-btn-sm" id="pkDetailReset" title="Kembalikan ke teks default">
                         ${I.rotate(13)} Reset
                       </button>`
                    : ""
                }
              </div>
            </div>

            ${varsHtml}

            <div class="pk-prompt-editor-wrap">
              <div class="pk-editor-bar">
                <span class="pk-editor-label">Isi Prompt (bisa langsung diedit sebelum disisipkan)</span>
                <button type="button" class="pk-btn pk-btn-ghost pk-btn-sm" id="pkSaveInlineBtn" style="display:none;">
                  Simpan Permanen
                </button>
              </div>
              <textarea class="pk-prompt-textarea" id="pkDetailTextarea" spellcheck="false">${E(computedText)}</textarea>
            </div>
          </div>

          <div class="pk-detail-footer">
            ${
              isMasterPrompt
                ? `<div class="pk-field-hint">Ini adalah Master System Prompt (tempel di awal percakapan baru).</div>`
                : `<div class="pk-master-group" role="radiogroup" aria-label="Sertakan Master Prompt">
                    <button type="button" class="pk-seg-btn ${masterMode === "none" ? "pk-active" : ""}" data-master="none" title="Hanya sisipkan prompt ini">Prompt Saja</button>
                    <button type="button" class="pk-seg-btn ${masterMode === "master_693705" ? "pk-active" : ""}" data-master="master_693705" title="Otomatis sertakan Master Prompt PPSPM Satker 693705">+ Master 693705</button>
                    <button type="button" class="pk-seg-btn ${masterMode === "000" ? "pk-active" : ""}" data-master="000" title="Otomatis sertakan Master Prompt Umum (000)">+ Master 000</button>
                  </div>`
            }
            <div class="pk-cta-group">
              <button type="button" class="pk-btn pk-btn-secondary" id="pkCopyBtn" title="Salin ke clipboard">
                ${I.copy(14)}
                <span>Salin</span>
              </button>
              <button type="button" class="pk-btn pk-btn-primary" id="pkInsertBtn" title="Sisipkan langsung ke kolom chat (Enter)">
                ${I.insert(14)}
                <span>Sisipkan ke ${E(platformLabel)}</span>
              </button>
            </div>
          </div>
        </section>
      `;
    }

    _bindBrowseEvents(selected) {
      // Category navigation
      this.rootEl.querySelectorAll(".pk-nav-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeCategory = btn.getAttribute("data-cat");
          this._syncSelectionAfterFilter();
          this.render();
        });
      });

      // Empty state Add CTA
      const emptyAdd = this.$("#pkEmptyAddBtn");
      if (emptyAdd) {
        emptyAdd.addEventListener("click", () => this.openEditor(null));
      }

      // List rows & star buttons
      this.rootEl.querySelectorAll(".pk-row").forEach((row) => {
        row.addEventListener("click", (e) => {
          const starTarget = e.target.closest("[data-star]");
          if (starTarget) {
            e.stopPropagation();
            const id = starTarget.getAttribute("data-star");
            this.store.toggleFavorite(id);
            return;
          }
          const id = row.getAttribute("data-id");
          this._selectPrompt(id);
          this.render();
        });
        row.addEventListener("dblclick", () => {
          const id = row.getAttribute("data-id");
          const p = this.store.getPromptById(id);
          if (p) this._handleInsertOrCopy(p);
        });
      });

      if (!selected) return;

      // Variable filler live sync
      const detailTextarea = this.$("#pkDetailTextarea");
      const saveInlineBtn = this.$("#pkSaveInlineBtn");

      this.rootEl.querySelectorAll(".pk-var-input").forEach((input) => {
        input.addEventListener("input", () => {
          const tok = input.getAttribute("data-token");
          this.variableValues[tok] = input.value;
          this.draftTextOverride = null;
          if (detailTextarea) {
            detailTextarea.value = this._getComputedPromptText(selected);
          }
        });
      });

      const clearVarsBtn = this.$("#pkClearVarsBtn");
      if (clearVarsBtn) {
        clearVarsBtn.addEventListener("click", () => {
          this.variableValues = {};
          this.draftTextOverride = null;
          this.render();
        });
      }

      if (detailTextarea) {
        detailTextarea.addEventListener("input", () => {
          this.draftTextOverride = detailTextarea.value;
          if (saveInlineBtn) {
            saveInlineBtn.style.display = "inline-flex";
          }
        });
      }

      if (saveInlineBtn) {
        saveInlineBtn.addEventListener("click", async () => {
          const val = detailTextarea.value.trim();
          if (!val) return;
          if (selected.isCustom) {
            await this.store.updateCustomPrompt(selected.id, { text: val });
          } else {
            await this.store.saveBuiltInEdit(selected.id, val);
          }
          this.draftTextOverride = null;
          this.showToast("Perubahan prompt tersimpan");
        });
      }

      // Detail toolbar buttons
      this.$("#pkDetailStar")?.addEventListener("click", () => {
        this.store.toggleFavorite(selected.id);
      });

      this.$("#pkDetailDuplicate")?.addEventListener("click", async () => {
        const dup = await this.store.addCustomPrompt({
          title: selected.title + " (Salinan)",
          category: selected.category,
          desc: selected.desc,
          text: this._getComputedPromptText(selected),
          tags: selected.tags
        });
        this.activeCategory = "custom";
        this._selectPrompt(dup.id);
        this.showToast("Berhasil diduplikat ke Prompt Saya");
        this.openEditor(dup.id);
      });

      this.$("#pkDetailEdit")?.addEventListener("click", () => {
        this.openEditor(selected.id);
      });

      this.$("#pkDetailReset")?.addEventListener("click", async () => {
        await this.store.resetBuiltInEdit(selected.id);
        this.draftTextOverride = null;
        this.showToast("Prompt dikembalikan ke default");
      });

      this.$("#pkDetailDelete")?.addEventListener("click", async () => {
        if (this.confirmDeleteId !== selected.id) {
          this.confirmDeleteId = selected.id;
          this.render();
          return;
        }
        await this.store.deleteCustomPrompt(selected.id);
        this.confirmDeleteId = null;
        this._syncSelectionAfterFilter();
        this.showToast("Prompt kustom dihapus");
      });

      // Master mode switcher
      this.rootEl.querySelectorAll("[data-master]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-master");
          this.store.updateSettings({ masterMode: val });
        });
      });

      // Copy & Insert CTAs
      this.$("#pkCopyBtn")?.addEventListener("click", () => {
        this._handleInsertOrCopy(selected, { copyOnly: true });
      });

      this.$("#pkInsertBtn")?.addEventListener("click", (e) => {
        this._handleInsertOrCopy(selected, { autoSend: e.shiftKey });
      });
    }

    _renderEditor() {
      const I = this.ICONS;
      const E = this.Search.escapeHtml;
      const existing = this.editingPromptId
        ? this.store.getPromptById(this.editingPromptId)
        : null;
      const categories = this.store.getCategories().map((c) => c.name);
      const currentCat = existing ? existing.category : categories[0] || "Prompt Kustom";

      this.els.subview.innerHTML = `
        <div class="pk-subview-header">
          <div>
            <h2 class="pk-subview-title">${existing ? "Edit Prompt Kustom" : "Tambah Prompt Baru"}</h2>
            <p class="pk-field-hint">Tersimpan otomatis di browser Chrome Anda dan langsung tersedia di Gemini &amp; ChatGPT.</p>
          </div>
          <button type="button" class="pk-btn pk-btn-secondary" id="pkCancelEditorBtn">Kembali</button>
        </div>

        <form id="pkPromptForm" class="pk-form-grid" novalidate>
          <div class="pk-field pk-field-full">
            <label for="pkFormTitle">Judul Prompt *</label>
            <input
              type="text"
              id="pkFormTitle"
              class="pk-input"
              placeholder="Mis. Telaah Usulan Revisi DIPA Satker 693705"
              value="${E(existing ? existing.title : "")}"
              required
            />
          </div>

          <div class="pk-field">
            <label for="pkFormCategory">Kelompok / Kategori *</label>
            <select id="pkFormCategory" class="pk-select">
              ${categories
                .map((c) => `<option value="${E(c)}" ${c === currentCat ? "selected" : ""}>${E(c)}</option>`)
                .join("")}
              <option value="__new__">+ Buat Kelompok Baru...</option>
            </select>
          </div>

          <div class="pk-field" id="pkNewCatWrap" style="display:none;">
            <label for="pkFormNewCategory">Nama Kelompok Baru *</label>
            <input
              type="text"
              id="pkFormNewCategory"
              class="pk-input"
              placeholder="Mis. 10. Pengadaan Barang/Jasa"
            />
          </div>

          <div class="pk-field">
            <label for="pkFormTags">Kata Kunci / Tags (opsional)</label>
            <input
              type="text"
              id="pkFormTags"
              class="pk-input"
              placeholder="Pisahkan koma, mis. DIPA, revisi, PPK, SPM"
              value="${E(existing && existing.tags ? existing.tags.join(", ") : "")}"
            />
          </div>

          <div class="pk-field pk-field-full">
            <label for="pkFormDesc">Deskripsi Singkat</label>
            <input
              type="text"
              id="pkFormDesc"
              class="pk-input"
              placeholder="Kapan prompt ini digunakan? (muncul sebagai ringkasan di daftar)"
              value="${E(existing ? existing.desc : "")}"
            />
          </div>

          <div class="pk-field pk-field-full">
            <div class="pk-editor-bar">
              <label for="pkFormText">Isi Prompt *</label>
              <button type="button" class="pk-btn pk-btn-ghost pk-btn-sm" id="pkInsertVarBtn">
                ${I.braces(13)} Sisipkan [VARIABEL]
              </button>
            </div>
            <textarea
              id="pkFormText"
              class="pk-prompt-textarea"
              style="min-height:145px;"
              placeholder="Tulis instruksi prompt Anda di sini. Gunakan [NAMA VARIABEL] untuk bagian yang ingin otomatis jadi form isian cepat..."
              required
            >${E(existing ? existing.text : "")}</textarea>
            <div class="pk-field-hint" id="pkFormStats">Gunakan tanda kurung siku seperti [NAMA KEGIATAN] atau [NOMINAL] untuk membuat pengisi variabel otomatis.</div>
          </div>

          <div class="pk-form-actions">
            <button type="button" class="pk-btn pk-btn-secondary" id="pkCancelEditorBtn2">Batal</button>
            <button type="submit" class="pk-btn pk-btn-primary">
              ${I.check(14)}
              <span>${existing ? "Simpan Perubahan" : "Simpan Prompt Baru"}</span>
            </button>
          </div>
        </form>
      `;

      const catSelect = this.$("#pkFormCategory");
      const newCatWrap = this.$("#pkNewCatWrap");
      const newCatInput = this.$("#pkFormNewCategory");
      const formText = this.$("#pkFormText");
      const formStats = this.$("#pkFormStats");

      const updateStats = () => {
        const txt = formText.value || "";
        const phs = this.Search.extractPlaceholders(txt);
        formStats.textContent = `${txt.length} karakter • ${phs.length} variabel terdeteksi${
          phs.length ? ": " + phs.map((p) => p.token).slice(0, 4).join(", ") : ""
        }`;
      };
      updateStats();
      formText.addEventListener("input", updateStats);

      catSelect.addEventListener("change", () => {
        const isNew = catSelect.value === "__new__";
        newCatWrap.style.display = isNew ? "flex" : "none";
        if (isNew) newCatInput.focus();
      });

      this.$("#pkInsertVarBtn").addEventListener("click", () => {
        const start = formText.selectionStart || formText.value.length;
        const end = formText.selectionEnd || formText.value.length;
        const snippet = "[NAMA VARIABEL]";
        formText.value = formText.value.slice(0, start) + snippet + formText.value.slice(end);
        formText.focus();
        formText.setSelectionRange(start + 1, start + snippet.length - 1);
        updateStats();
      });

      const cancel = () => {
        this.viewMode = "browse";
        this.editingPromptId = null;
        this.render();
      };
      this.$("#pkCancelEditorBtn").addEventListener("click", cancel);
      this.$("#pkCancelEditorBtn2").addEventListener("click", cancel);

      this.$("#pkPromptForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = this.$("#pkFormTitle").value.trim();
        const category =
          catSelect.value === "__new__"
            ? newCatInput.value.trim()
            : catSelect.value.trim();
        const desc = this.$("#pkFormDesc").value.trim();
        const tags = this.$("#pkFormTags").value.trim();
        const text = formText.value.trim();

        if (!title) {
          this.showToast("Judul prompt wajib diisi");
          this.$("#pkFormTitle").focus();
          return;
        }
        if (!category) {
          this.showToast("Nama kelompok/kategori wajib diisi");
          newCatInput.focus();
          return;
        }
        if (!text) {
          this.showToast("Isi prompt tidak boleh kosong");
          formText.focus();
          return;
        }

        let saved;
        if (existing) {
          saved = await this.store.updateCustomPrompt(existing.id, {
            title,
            category,
            desc,
            tags,
            text
          });
          this.showToast("Prompt berhasil diperbarui");
        } else {
          saved = await this.store.addCustomPrompt({
            title,
            category,
            desc,
            tags,
            text
          });
          this.showToast("Prompt baru berhasil ditambahkan!");
        }

        this.viewMode = "browse";
        this.editingPromptId = null;
        this.activeCategory = "custom";
        this.searchQuery = "";
        this.els.searchInput.value = "";
        if (saved) this._selectPrompt(saved.id);
        this.render();
      });
    }

    _renderSettings() {
      const I = this.ICONS;
      const E = this.Search.escapeHtml;
      const s = this.store.settings;
      const p = this.store.profile;
      const editsCount = Object.keys(this.store.edits || {}).length;
      const customCount = (this.store.customPrompts || []).length;

      const switchRow = (id, label, desc, checked) => `
        <div class="pk-switch-row">
          <div class="pk-switch-info">
            <span class="pk-switch-label">${E(label)}</span>
            <span class="pk-switch-desc">${E(desc)}</span>
          </div>
          <button type="button" class="pk-toggle" role="switch" id="${id}" aria-checked="${checked ? "true" : "false"}"></button>
        </div>
      `;

      this.els.subview.innerHTML = `
        <div class="pk-subview-header">
          <div>
            <h2 class="pk-subview-title">Pengaturan &amp; Profil Instansi</h2>
            <p class="pk-field-hint">Sesuaikan perilaku popup otomatis, tema, auto-fill profil ASN, serta backup data.</p>
          </div>
          <button type="button" class="pk-btn pk-btn-secondary" id="pkCloseSettingsBtn">Selesai</button>
        </div>

        <div class="pk-settings-card">
          <div class="pk-settings-card-title">${I.sliders(15)} Perilaku di Gemini &amp; ChatGPT</div>
          ${switchRow(
            "pkSetAutoOpen",
            "Auto-buka popup di percakapan baru",
            "Otomatis memunculkan daftar prompt setiap kali membuka New Chat di Gemini atau ChatGPT.",
            s.autoOpenNewChat
          )}
          ${switchRow(
            "pkSetSlash",
            'Pemicu cepat ketik "//" di kolom chat',
            'Ketik // di kolom pesan Gemini/ChatGPT untuk langsung membuka pencarian prompt.',
            s.slashTrigger
          )}
          ${switchRow(
            "pkSetFab",
            "Tampilkan tombol mengambang (Prompt ASN)",
            "Menampilkan tombol kapsul minimalis di pojok kanan bawah halaman chat.",
            s.showFloatingButton
          )}
          ${switchRow(
            "pkSetAutoSend",
            "Langsung kirim pesan setelah disisipkan",
            "Nonaktifkan agar Anda bisa memeriksa ulang isi prompt & data sebelum menekan Kirim.",
            s.autoSendAfterInsert
          )}

          <div class="pk-switch-row" style="padding-top:4px; border-top:1px solid var(--pk-border);">
            <div class="pk-switch-info">
              <span class="pk-switch-label">Tema Antarmuka</span>
              <span class="pk-switch-desc">Otomatis mengikuti mode terang/gelap Gemini &amp; ChatGPT.</span>
            </div>
            <div class="pk-master-group">
              <button type="button" class="pk-seg-btn ${s.theme === "auto" ? "pk-active" : ""}" data-set-theme="auto">Otomatis</button>
              <button type="button" class="pk-seg-btn ${s.theme === "light" ? "pk-active" : ""}" data-set-theme="light">Terang</button>
              <button type="button" class="pk-seg-btn ${s.theme === "dark" ? "pk-active" : ""}" data-set-theme="dark">Gelap</button>
            </div>
          </div>
        </div>

        <div class="pk-settings-card">
          <div class="pk-settings-card-title">${I.user(15)} Profil Instansi (Auto-Fill Variabel)</div>
          <p class="pk-field-hint">Otomatis mengisi placeholder seperti [NAMA INSTANSI DAN UNIT KERJA] dan [JABATAN] di prompt.</p>
          <div class="pk-form-grid">
            <div class="pk-field">
              <label for="pkProfInstansi">Nama Instansi / Unit Kerja</label>
              <input type="text" id="pkProfInstansi" class="pk-input" value="${E(p.instansi || "")}" />
            </div>
            <div class="pk-field">
              <label for="pkProfJenis">Jenis Instansi</label>
              <input type="text" id="pkProfJenis" class="pk-input" value="${E(p.jenisInstansi || "")}" />
            </div>
            <div class="pk-field pk-field-full">
              <label for="pkProfJabatan">Jabatan</label>
              <input type="text" id="pkProfJabatan" class="pk-input" value="${E(p.jabatan || "")}" />
            </div>
            <div class="pk-field pk-field-full">
              <label for="pkProfTugas">Tugas Pokok Unit (opsional)</label>
              <input type="text" id="pkProfTugas" class="pk-input" value="${E(p.tugasPokok || "")}" placeholder="2-3 kalimat ringkas tugas & fungsi unit..." />
            </div>
            <div class="pk-field pk-field-full">
              <label for="pkProfSasaran">Sasaran Strategis Tahun Ini (opsional)</label>
              <input type="text" id="pkProfSasaran" class="pk-input" value="${E(p.sasaranStrategis || "")}" placeholder="Salin dari Perjanjian Kinerja (PK)..." />
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end;">
            <button type="button" class="pk-btn pk-btn-primary pk-btn-sm" id="pkSaveProfileBtn">
              ${I.check(13)} Simpan Profil
            </button>
          </div>
        </div>

        <div class="pk-settings-card">
          <div class="pk-settings-card-title">${I.download(15)} Backup &amp; Pemulihan Data</div>
          <p class="pk-field-hint">Saat ini tersimpan <strong>${customCount}</strong> prompt kustom dan <strong>${editsCount}</strong> suntingan prompt bawaan.</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="pk-btn pk-btn-secondary pk-btn-sm" id="pkExportBtn">
              ${I.download(13)} Ekspor Backup (.json)
            </button>
            <button type="button" class="pk-btn pk-btn-secondary pk-btn-sm" id="pkImportBtn">
              ${I.upload(13)} Impor Backup (.json)
            </button>
            <input type="file" id="pkImportFile" accept="application/json,.json" style="display:none;" />
            ${
              editsCount > 0
                ? `<button type="button" class="pk-btn pk-btn-danger pk-btn-sm" id="pkResetAllEditsBtn">
                     ${I.rotate(13)} ${this.confirmResetAll ? "Klik lagi untuk konfirmasi reset" : "Reset Semua Suntingan Default"}
                   </button>`
                : ""
            }
          </div>
        </div>
      `;

      this.$("#pkCloseSettingsBtn").addEventListener("click", () => {
        this.viewMode = "browse";
        this.render();
      });

      const bindToggle = (id, key) => {
        const el = this.$("#" + id);
        if (!el) return;
        el.addEventListener("click", () => {
          this.store.updateSettings({ [key]: !this.store.settings[key] });
        });
      };
      bindToggle("pkSetAutoOpen", "autoOpenNewChat");
      bindToggle("pkSetSlash", "slashTrigger");
      bindToggle("pkSetFab", "showFloatingButton");
      bindToggle("pkSetAutoSend", "autoSendAfterInsert");

      this.rootEl.querySelectorAll("[data-set-theme]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.store.updateSettings({ theme: btn.getAttribute("data-set-theme") });
        });
      });

      this.$("#pkSaveProfileBtn").addEventListener("click", async () => {
        await this.store.updateProfile({
          instansi: this.$("#pkProfInstansi").value.trim(),
          jenisInstansi: this.$("#pkProfJenis").value.trim(),
          jabatan: this.$("#pkProfJabatan").value.trim(),
          tugasPokok: this.$("#pkProfTugas").value.trim(),
          sasaranStrategis: this.$("#pkProfSasaran").value.trim()
        });
        this.showToast("Profil instansi tersimpan");
      });

      this.$("#pkExportBtn").addEventListener("click", () => {
        const json = this.store.exportBackup();
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `prompt-kit-asn-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        this.showToast("Backup JSON berhasil diunduh");
      });

      const fileInput = this.$("#pkImportFile");
      this.$("#pkImportBtn").addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const content = await file.text();
          const res = await this.store.importBackup(content, { merge: true });
          this.showToast(`Impor berhasil (${res.customCount} prompt kustom)`);
        } catch (err) {
          this.showToast("Gagal impor: file JSON tidak valid");
        }
        fileInput.value = "";
      });

      this.$("#pkResetAllEditsBtn")?.addEventListener("click", async () => {
        if (!this.confirmResetAll) {
          this.confirmResetAll = true;
          this.render();
          return;
        }
        await this.store.resetAllEdits();
        this.confirmResetAll = false;
        this.showToast("Semua suntingan dikembalikan ke default");
      });
    }
  }

  root.PromptKitASN.PromptKitUI = PromptKitUI;
})(typeof globalThis !== "undefined" ? globalThis : window);
