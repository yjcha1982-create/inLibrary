(async function () {
  const params = new URLSearchParams(location.search);
  const bookId = params.get("book");
  const playMode = params.get("play");

  if (!bookId) {
    renderLibrary();
    return;
  }

  const bookRoot = `../books/${bookId}/`;
  await loadScript(`${bookRoot}book.config.js`);

  const config = window.BOOK_CONFIG;
  if (!config) throw new Error(`Missing BOOK_CONFIG for ${bookId}`);

  const metaKey = `interactive-book-meta:${config.id}`;
  const saveKey = `interactive-book:${config.id}`;
  const meta = loadMeta(metaKey);

  if (!playMode) {
    renderBookMenu(config, bookRoot, meta, metaKey, saveKey);
    return;
  }

  if (playMode === "new") {
    localStorage.removeItem(saveKey);
  }

  document.body.classList.remove("libraryMode");
  document.body.classList.add("stealth");
  document.getElementById("library").hidden = true;
  document.getElementById("bookMenu").hidden = true;
  document.getElementById("readerShell").hidden = false;

  if (config.theme) applyTheme(config.theme);
  if (config.customCss) loadCss(resolveBookPath(config.customCss, bookRoot));

  const book = await loadBook(config, bookRoot);
  const state = loadState(book, saveKey, meta);

  const els = {
    kind: document.getElementById("bookKind"),
    title: document.getElementById("bookTitle"),
    subtitle: document.getElementById("bookSubtitle"),
    image: document.getElementById("sceneImage"),
    stats: document.getElementById("stats"),
    statStrip: document.getElementById("statStrip"),
    pageInfo: document.getElementById("pageInfo"),
    sceneTitle: document.getElementById("sceneTitle"),
    progress: document.getElementById("progressBar"),
    text: document.getElementById("text"),
    choices: document.getElementById("choices"),
    view: document.getElementById("viewBtn"),
    restart: document.getElementById("restartBtn"),
    sideRestart: document.getElementById("sideRestartBtn"),
    compact: document.getElementById("compactBtn"),
    sideCompact: document.getElementById("sideCompactBtn"),
    theme: document.getElementById("themeBtn"),
    sideTheme: document.getElementById("sideThemeBtn")
  };

  document.title = `${book.title} Reader`;
  els.kind.textContent = config.kind || "Interactive Book";
  els.title.textContent = book.title;
  els.subtitle.textContent = book.subtitle || "";

  els.view.addEventListener("click", () => {
    document.body.classList.toggle("stealth");
    els.view.textContent = document.body.classList.contains("stealth") ? "VIEW" : "TEXT";
  });

  [els.restart, els.sideRestart].forEach((button) => button.addEventListener("click", () => {
    localStorage.removeItem(saveKey);
    location.href = `?book=${encodeURIComponent(book.id)}&play=new`;
  }));

  [els.compact, els.sideCompact].forEach((button) => button.addEventListener("click", () => {
    document.body.classList.toggle("compact");
  }));

  [els.theme, els.sideTheme].forEach((button) => button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  }));

  render();

  async function loadBook(bookConfig, root) {
    const sceneList = [];

    for (const chapter of bookConfig.chapters) {
      const path = `${root}${chapter}`;
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Cannot load chapter: ${path}`);
      const source = await response.text();
      sceneList.push(...window.StoryParser.parseStory(source, chapter));
    }

    const scenes = {};
    sceneList.forEach((scene, index) => {
      if (scenes[scene.id]) throw new Error(`Duplicate scene id: ${scene.id}`);
      scenes[scene.id] = {
        ...scene,
        page: index + 1,
        image: resolveBookPath(scene.image || bookConfig.cover, root)
      };
    });

    validateBook(bookConfig, scenes);

    return {
      ...bookConfig,
      cover: resolveBookPath(bookConfig.cover, root),
      pageCount: sceneList.length,
      scenes
    };
  }

  function validateBook(bookConfig, scenes) {
    if (!scenes[bookConfig.start]) throw new Error(`Start scene not found: ${bookConfig.start}`);
    Object.values(scenes).forEach((scene) => {
      scene.choices.forEach((choice) => {
        if (!choice.to) throw new Error(`Choice missing target in scene: ${scene.id}`);
        if (!scenes[choice.to]) throw new Error(`Choice target not found: ${choice.to}`);
        choice.randomRoutes.forEach((route) => {
          if (!scenes[route.to]) throw new Error(`Random route target not found: ${route.to}`);
        });
      });
    });
  }

  function loadState(activeBook, key, activeMeta) {
    const upgradedStats = { ...activeBook.stats };
    Object.entries(activeMeta.upgrades || {}).forEach(([stat, value]) => {
      upgradedStats[stat] = (upgradedStats[stat] || 0) + value;
    });

    const base = {
      scene: activeBook.start,
      stats: upgradedStats,
      flags: { ...(activeBook.flags || {}) },
      visited: []
    };

    try {
      return { ...base, ...JSON.parse(localStorage.getItem(key) || "{}") };
    } catch {
      return base;
    }
  }

  function saveState() {
    localStorage.setItem(saveKey, JSON.stringify(state));
    localStorage.setItem(metaKey, JSON.stringify(meta));
  }

  function render() {
    const scene = book.scenes[state.scene];
    if (!scene) throw new Error(`Scene not found: ${state.scene}`);

    if (!state.visited.includes(state.scene)) state.visited.push(state.scene);
    awardSceneVisit(scene);

    els.image.src = scene.image || book.cover;
    els.pageInfo.textContent = `${scene.page} / ${book.pageCount} page | ${scene.id}`;
    els.sceneTitle.textContent = scene.title;
    els.progress.style.width = `${Math.max(1, Math.round((scene.page / book.pageCount) * 100))}%`;
    els.text.innerHTML = scene.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");

    renderStats();
    renderChoices(scene);
    saveState();
  }

  function awardSceneVisit(scene) {
    meta.visitedScenes = meta.visitedScenes || {};
    meta.endings = meta.endings || {};

    if (!meta.visitedScenes[scene.id]) {
      meta.visitedScenes[scene.id] = true;
      meta.memoryPoints += 1;
    }

    if (scene.id.includes("ending") && !meta.endings[scene.id]) {
      meta.endings[scene.id] = true;
      meta.memoryPoints += 10;
    }
  }

  function renderStats() {
    const entries = Object.entries(book.statLabels).map(([key, label]) => ({
      key,
      label,
      value: state.stats[key] || 0,
      width: Math.min(100, Math.max(0, (state.stats[key] || 0) * 16))
    }));

    els.stats.innerHTML = entries.map((stat) => `
      <div class="stat">
        <span>${escapeHtml(stat.label)}</span>
        <div class="meter"><span style="width:${stat.width}%"></span></div>
        <strong>${stat.value}</strong>
      </div>
    `).join("");

    els.statStrip.innerHTML = `
      <span class="statPill pointPill" title="memory points">
        <b>기억</b>
        <strong>${meta.memoryPoints}</strong>
      </span>
    ` + entries.map((stat) => `
      <span class="statPill" title="${escapeHtml(stat.key)}">
        <b>${escapeHtml(stat.label)}</b>
        <strong>${stat.value}</strong>
      </span>
    `).join("");
  }

  function renderChoices(scene) {
    els.choices.innerHTML = "";
    scene.choices.forEach((choice) => {
      const ok = isChoiceAvailable(choice);
      const button = document.createElement("button");
      button.className = `choice${ok ? "" : " locked"}`;
      button.type = "button";
      const notes = [...describeChanceNotes(choice), ...(choice.conditions.length ? [describeConditions(choice.conditions)] : [])];
      button.innerHTML = `<span>${escapeHtml(choice.text)}</span>${notes.length ? `<span class="requirement">${escapeHtml(notes.join(" | "))}</span>` : ""}`;
      if (ok) button.addEventListener("click", () => choose(choice));
      els.choices.appendChild(button);
    });
  }

  function choose(choice) {
    Object.entries(choice.effects.stats).forEach(([key, delta]) => {
      state.stats[key] = Math.max(0, (state.stats[key] || 0) + delta);
    });

    choice.effects.randomStats.forEach((effect) => {
      const delta = randomInt(effect.min, effect.max);
      state.stats[effect.key] = Math.max(0, (state.stats[effect.key] || 0) + delta);
    });

    choice.effects.chanceStats.forEach((effect) => {
      if (roll(effect.chance)) {
        const delta = effect.range ? randomInt(effect.min, effect.max) : effect.delta;
        state.stats[effect.key] = Math.max(0, (state.stats[effect.key] || 0) + delta);
      }
    });

    Object.entries(choice.effects.flags).forEach(([key, value]) => {
      state.flags[key] = value;
    });

    state.scene = chooseTarget(choice);
    render();
  }

  function chooseTarget(choice) {
    for (const route of choice.randomRoutes) {
      if (roll(route.chance)) return route.to;
    }
    return choice.to;
  }

  function isChoiceAvailable(choice) {
    return choice.conditions.every(checkCondition);
  }

  function checkCondition(condition) {
    const value = condition.stat ? state.stats[condition.stat] || 0 : state.flags[condition.flag];
    if (condition.op === ">=") return value >= condition.value;
    if (condition.op === "<=") return value <= condition.value;
    if (condition.op === ">") return value > condition.value;
    if (condition.op === "<") return value < condition.value;
    if (condition.op === "!=") return value !== condition.value;
    return value === condition.value;
  }

  function describeConditions(conditions) {
    return conditions.map((condition) => {
      const key = condition.stat || condition.flag;
      const label = book.statLabels[key] || key;
      return `${label} ${condition.op} ${condition.value}`;
    }).join(", ");
  }

  function describeChanceNotes(choice) {
    const notes = [];

    choice.randomRoutes.forEach((route) => {
      notes.push(`${route.chance}% route`);
    });

    choice.effects.randomStats.forEach((effect) => {
      const label = book.statLabels[effect.key] || effect.key;
      notes.push(`${label} +${effect.min}..${effect.max}`);
    });

    choice.effects.chanceStats.forEach((effect) => {
      const label = book.statLabels[effect.key] || effect.key;
      const amount = effect.range ? `+${effect.min}..${effect.max}` : `+${effect.delta}`;
      notes.push(`${effect.chance}% ${label} ${amount}`);
    });

    return notes;
  }

  function roll(chance) {
    return Math.random() * 100 < chance;
  }

  function randomInt(min, max) {
    const low = Math.min(min, max);
    const high = Math.max(min, max);
    return Math.floor(Math.random() * (high - low + 1)) + low;
  }

  function renderBookMenu(bookConfig, root, activeMeta, key, runKey) {
    document.title = `${bookConfig.title} Menu`;
    document.body.classList.add("libraryMode");
    document.getElementById("library").hidden = true;
    document.getElementById("readerShell").hidden = true;
    document.getElementById("bookMenu").hidden = false;

    const menu = {
      cover: document.getElementById("menuCover"),
      kind: document.getElementById("menuKind"),
      title: document.getElementById("menuTitle"),
      subtitle: document.getElementById("menuSubtitle"),
      points: document.getElementById("menuPoints"),
      newRun: document.getElementById("newRunBtn"),
      continue: document.getElementById("continueBtn"),
      shop: document.getElementById("shopBtn"),
      shopPanel: document.getElementById("shopPanel"),
      shopItems: document.getElementById("shopItems")
    };

    menu.cover.src = `${root}${bookConfig.cover}`;
    menu.kind.textContent = bookConfig.kind || "Interactive Book";
    menu.title.textContent = bookConfig.title;
    menu.subtitle.textContent = bookConfig.subtitle || "";
    menu.continue.disabled = !localStorage.getItem(runKey);

    menu.newRun.addEventListener("click", () => {
      location.href = `?book=${encodeURIComponent(bookConfig.id)}&play=new`;
    });
    menu.continue.addEventListener("click", () => {
      location.href = `?book=${encodeURIComponent(bookConfig.id)}&play=continue`;
    });
    menu.shop.addEventListener("click", () => {
      menu.shopPanel.hidden = !menu.shopPanel.hidden;
    });

    drawShop();

    function drawShop() {
      menu.points.textContent = `Memory points: ${activeMeta.memoryPoints}`;
      menu.shopItems.innerHTML = Object.entries(bookConfig.statLabels).map(([key, label]) => {
        const level = activeMeta.upgrades[key] || 0;
        const cost = 8 + level * 6;
        const disabled = activeMeta.memoryPoints < cost;
        return `
          <div class="shopItem">
            <span>
              <strong>${escapeHtml(label)} +${level}</strong>
              <small>Next runs start with ${escapeHtml(label)} +${level + 1}</small>
            </span>
            <button type="button" data-stat="${escapeHtml(key)}" ${disabled ? "disabled" : ""}>${cost} MP</button>
          </div>
        `;
      }).join("");

      menu.shopItems.querySelectorAll("button[data-stat]").forEach((button) => {
        button.addEventListener("click", () => {
          const stat = button.dataset.stat;
          const level = activeMeta.upgrades[stat] || 0;
          const cost = 8 + level * 6;
          if (activeMeta.memoryPoints < cost) return;
          activeMeta.memoryPoints -= cost;
          activeMeta.upgrades[stat] = level + 1;
          localStorage.setItem(key, JSON.stringify(activeMeta));
          drawShop();
        });
      });
    }
  }

  function renderLibrary() {
    const library = document.getElementById("library");
    const list = document.getElementById("bookList");
    const search = document.getElementById("bookSearch");
    const books = window.BOOK_LIBRARY || [];

    document.title = "Interactive Book Library";
    document.body.classList.add("libraryMode");
    library.hidden = false;
    document.getElementById("bookMenu").hidden = true;
    document.getElementById("readerShell").hidden = true;

    search.addEventListener("input", () => draw(search.value));
    draw("");

    function draw(query) {
      const normalized = query.trim().toLowerCase();
      const filtered = books.filter((bookItem) => {
        const haystack = [bookItem.id, bookItem.title, bookItem.subtitle, ...(bookItem.tags || [])].join(" ").toLowerCase();
        return haystack.includes(normalized);
      });

      list.innerHTML = filtered.map((bookItem) => `
        <a class="bookItem" href="?book=${encodeURIComponent(bookItem.id)}">
          <img src="../books/${encodeURIComponent(bookItem.id)}/${escapeHtml(bookItem.cover)}" alt="">
          <span>
            <strong>${escapeHtml(bookItem.title)}</strong>
            <small>${escapeHtml(bookItem.subtitle || bookItem.id)}</small>
          </span>
          <em>${escapeHtml((bookItem.tags || []).join(" / "))}</em>
        </a>
      `).join("") || `<p class="empty">No books found.</p>`;
    }
  }

  function loadMeta(key) {
    const base = {
      memoryPoints: 0,
      upgrades: {},
      visitedScenes: {},
      endings: {}
    };

    try {
      return { ...base, ...JSON.parse(localStorage.getItem(key) || "{}") };
    } catch {
      return base;
    }
  }

  function resolveBookPath(path, root = bookRoot) {
    if (!path) return "";
    if (/^(https?:)?\/\//.test(path)) return path;
    return `${root}${path}`;
  }

  function applyTheme(theme) {
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(`--${key}`, value);
    });
  }

  function loadCss(path) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = path;
    document.head.appendChild(link);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Cannot load script: ${src}`));
      document.head.appendChild(script);
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
})();
