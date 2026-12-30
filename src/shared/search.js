// Smart ranked search & dynamic [PLACEHOLDER] variable engine
(function (root) {
  "use strict";
  root.PromptKitASN = root.PromptKitASN || {};

  // Markers that are instructions to the AI rather than user input placeholders
  const OUTPUT_ONLY_MARKERS = new Set([
    "[DATA]",
    "[ASUMSI]",
    "[PERATURAN]",
    "[LAYAK PROSES / PERLU PERBAIKAN / TOLAK SPP]"
  ]);

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /**
   * Score and filter prompts by category view and multi-token search query.
   */
  function filterAndRank(prompts, { view = "all", query = "", recents = [] } = {}) {
    let list = prompts;

    if (view === "favorites") {
      list = list.filter((p) => p.isFavorite);
    } else if (view === "recent") {
      const recentSet = new Set(recents);
      list = list
        .filter((p) => recentSet.has(p.id))
        .sort((a, b) => recents.indexOf(a.id) - recents.indexOf(b.id));
    } else if (view === "custom") {
      list = list.filter((p) => p.isCustom);
    } else if (view !== "all") {
      list = list.filter((p) => p.category === view);
    }

    const q = normalize(query).trim();
    if (!q) {
      return list;
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];

    for (const p of list) {
      const idN = normalize(p.id);
      const titleN = normalize(p.title);
      const catN = normalize(p.category);
      const descN = normalize(p.desc);
      const tagsN = normalize((p.tags || []).join(" "));
      const textN = normalize(p.text);
      const combined = `${idN} ${titleN} ${catN} ${descN} ${tagsN} ${textN}`;

      // Every token must match somewhere
      let allMatch = true;
      let score = 0;

      for (const tok of tokens) {
        if (!combined.includes(tok)) {
          allMatch = false;
          break;
        }
        if (idN === tok) score += 120;
        else if (idN.includes(tok)) score += 70;

        if (titleN.startsWith(tok)) score += 90;
        else if (titleN.includes(tok)) score += 55;

        if (tagsN.includes(tok)) score += 45;
        if (catN.includes(tok)) score += 30;
        if (descN.includes(tok)) score += 22;
        if (textN.includes(tok)) score += 10;
      }

      if (!allMatch) continue;

      // Exact phrase bonus
      if (titleN.includes(q)) score += 60;
      if (descN.includes(q)) score += 25;

      // Small boost for favorites & frequently used
      if (p.isFavorite) score += 12;
      if (p.isCustom) score += 8;
      if (p.useCount > 0) score += Math.min(15, p.useCount * 2);

      scored.push({ prompt: p, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.map((s) => s.prompt);
  }

  /**
   * Highlight search terms cleanly inside escaped HTML text.
   */
  function highlightText(text, query) {
    const safe = escapeHtml(text);
    const q = String(query || "").trim();
    if (!q) return safe;
    const tokens = Array.from(
      new Set(
        q
          .split(/\s+/)
          .map((t) => t.trim())
          .filter((t) => t.length >= 2)
      )
    );
    if (!tokens.length) return safe;
    const escapedTokens = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escapedTokens.join("|")})`, "gi");
    return safe.replace(regex, '<mark class="pk-mark">$1</mark>');
  }

  /**
   * Extract unique editable [PLACEHOLDER] tokens from prompt text.
   */
  function extractPlaceholders(text) {
    const matches = String(text || "").match(/\[[^\]\n]{2,80}\]/g) || [];
    const unique = [];
    const seen = new Set();

    for (const raw of matches) {
      if (OUTPUT_ONLY_MARKERS.has(raw)) continue;
      if (seen.has(raw)) continue;
      seen.add(raw);
      const inner = raw.slice(1, -1).trim();
      const isLong =
        /tempel|daftar|uraian|sasaran|isi|ringkasan|data|draft|draf|lampiran|tuliskan/i.test(inner) ||
        inner.length > 34;
      unique.push({
        token: raw,
        label: inner,
        isLong
      });
    }
    return unique;
  }

  /**
   * Suggest automatic default value for a placeholder using saved ASN Profile.
   */
  function getProfileSuggestion(token, profile) {
    if (!profile) return "";
    const low = token.toLowerCase();
    if (low.includes("nama instansi") || low.includes("unit kerja") || low === "[instansi]") {
      return profile.instansi || "";
    }
    if (low.includes("jenis instansi") || low.includes("kementerian / lembaga")) {
      return profile.jenisInstansi || "";
    }
    if (low === "[jabatan]" || low.includes("jabatanku") || low.includes("jabatan anda")) {
      return profile.jabatan || "";
    }
    if (low.includes("tugas dan fungsi") || low.includes("tugas pokok")) {
      return profile.tugasPokok || "";
    }
    if (low.includes("tulis sasaran") || low.includes("sasaran strategis")) {
      return profile.sasaranStrategis || "";
    }
    return "";
  }

  /**
   * Replace placeholders in text using a key-value map.
   */
  function applyPlaceholderValues(text, valuesMap) {
    let out = String(text || "");
    if (!valuesMap) return out;
    Object.keys(valuesMap).forEach((token) => {
      const val = valuesMap[token];
      if (val && String(val).trim() !== "") {
        out = out.split(token).join(String(val));
      }
    });
    return out;
  }

  /**
   * Auto-fill common profile placeholders in text.
   */
  function applyProfileDefaults(text, profile) {
    const placeholders = extractPlaceholders(text);
    const map = {};
    placeholders.forEach((ph) => {
      const sug = getProfileSuggestion(ph.token, profile);
      if (sug) map[ph.token] = sug;
    });
    return applyPlaceholderValues(text, map);
  }

  root.PromptKitASN.Search = {
    escapeHtml,
    filterAndRank,
    highlightText,
    extractPlaceholders,
    getProfileSuggestion,
    applyPlaceholderValues,
    applyProfileDefaults
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
