(function () {
  const catalog = window.STYLE_CATALOG;
  if (!catalog) return;

  const STORAGE_KEY = "style_catalog_favorites_v1";
  let favorites = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) favorites = new Set(saved);
  } catch (e) {
    favorites = new Set();
  }

  let activeCategory = "all";
  let searchQuery = "";
  let onlyFavorites = false;
  let currentFiltered = catalog.styles;
  let activeModalSlug = null;
  let lastFocusedEl = null;

  const searchInput = document.getElementById("searchInput");
  const favFilterBtn = document.getElementById("favFilterBtn");
  const resultCount = document.getElementById("resultCount");
  const categoryBar = document.getElementById("categoryBar");
  const catalogGrid = document.getElementById("catalogGrid");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  const styleModal = document.getElementById("styleModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalGif = document.getElementById("modalGif");
  const modalSlug = document.getElementById("modalSlug");
  const copySlugBtn = document.getElementById("copySlugBtn");
  const modalFavBtn = document.getElementById("modalFavBtn");
  const modalMeta = document.getElementById("modalMeta");
  const modalLook = document.getElementById("modalLook");
  const modalEssence = document.getElementById("modalEssence");
  const modalUsage = document.getElementById("modalUsage");
  const modalPalette = document.getElementById("modalPalette");
  const modalType = document.getElementById("modalType");
  const prevStyleBtn = document.getElementById("prevStyleBtn");
  const nextStyleBtn = document.getElementById("nextStyleBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...favorites]));
    } catch (e) {
      // Ignore storage quota errors
    }
    updateFavButtonLabel();
  }

  function updateFavButtonLabel() {
    favFilterBtn.textContent = `Favoris (${favorites.size})`;
    favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
  }

  function normalize(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function copyText(text, btn, defaultLabel) {
    navigator.clipboard.writeText(text).then(
      () => {
        btn.textContent = "Copié";
        setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 1600);
      },
      () => {
        btn.textContent = text;
        setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 1600);
      }
    );
  }

  function renderCategories() {
    categoryBar.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.role = "tab";
    allBtn.className = `cat-btn${activeCategory === "all" ? " is-active" : ""}`;
    allBtn.setAttribute("aria-selected", String(activeCategory === "all"));
    allBtn.innerHTML = `Tous <span class="cat-count">(${catalog.total})</span>`;
    allBtn.addEventListener("click", () => {
      activeCategory = "all";
      renderCategories();
      renderGrid();
    });
    categoryBar.appendChild(allBtn);

    catalog.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      const isAct = activeCategory === cat.id;
      btn.className = `cat-btn${isAct ? " is-active" : ""}`;
      btn.setAttribute("aria-selected", String(isAct));
      btn.dataset.category = cat.id;
      btn.innerHTML = `${cat.nameFr} <span class="cat-count">(${cat.count})</span>`;
      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderCategories();
        renderGrid();
      });
      categoryBar.appendChild(btn);
    });
  }

  function getFilteredStyles() {
    const q = normalize(searchQuery);
    return catalog.styles.filter((s) => {
      if (activeCategory !== "all" && s.category !== activeCategory) return false;
      if (onlyFavorites && !favorites.has(s.slug)) return false;
      if (!q) return true;
      const haystack = normalize(
        [
          s.name,
          s.slug,
          s.categoryFr,
          s.categoryEn,
          s.look,
          s.bestFor,
          s.engine,
          s.palette.map((p) => `${p.token} ${p.hex}`).join(" "),
        ].join(" ")
      );
      return haystack.includes(q);
    });
  }

  function toggleFavorite(slug) {
    if (favorites.has(slug)) {
      favorites.delete(slug);
    } else {
      favorites.add(slug);
    }
    saveFavorites();
    renderGrid();
    if (activeModalSlug === slug) {
      syncModalFavButton(slug);
    }
  }

  function renderGrid() {
    currentFiltered = getFilteredStyles();
    resultCount.textContent = `${currentFiltered.length} / ${catalog.total} styles`;
    catalogGrid.innerHTML = "";

    if (!currentFiltered.length) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    const frag = document.createDocumentFragment();
    currentFiltered.forEach((s) => {
      const card = document.createElement("article");
      card.className = "style-card";

      const mediaBtn = document.createElement("button");
      mediaBtn.type = "button";
      mediaBtn.className = "style-media-btn";
      mediaBtn.setAttribute("aria-label", `Ouvrir la fiche du style ${s.name}`);
      const img = document.createElement("img");
      img.src = s.preview;
      img.alt = `Aperçu animé ${s.name} (${s.slug})`;
      img.width = 360;
      img.height = 640;
      img.loading = "lazy";
      mediaBtn.appendChild(img);
      mediaBtn.addEventListener("click", () => openModal(s.slug, mediaBtn));

      const body = document.createElement("div");
      body.className = "style-body";

      const cat = document.createElement("span");
      cat.className = "style-cat";
      cat.textContent = s.categoryFr;

      const nameBtn = document.createElement("button");
      nameBtn.type = "button";
      nameBtn.className = "style-name-btn";
      nameBtn.textContent = s.name;
      nameBtn.addEventListener("click", () => openModal(s.slug, nameBtn));

      const slugCode = document.createElement("code");
      slugCode.className = "style-slug";
      slugCode.textContent = s.slug;

      const swatches = document.createElement("div");
      swatches.className = "swatch-strip";
      swatches.setAttribute("aria-label", "Couleurs principales");
      s.palette.slice(0, 5).forEach((p) => {
        const dot = document.createElement("span");
        dot.className = "swatch-dot";
        dot.style.backgroundColor = p.hex;
        dot.title = `${p.token} : ${p.hex}`;
        swatches.appendChild(dot);
      });

      const look = document.createElement("p");
      look.className = "style-look";
      look.textContent = s.look;

      body.appendChild(cat);
      body.appendChild(nameBtn);
      body.appendChild(slugCode);
      body.appendChild(swatches);
      body.appendChild(look);

      const actions = document.createElement("div");
      actions.className = "style-actions";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "card-btn card-btn--primary";
      inspectBtn.textContent = "Voir la fiche";
      inspectBtn.addEventListener("click", () => openModal(s.slug, inspectBtn));

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "card-btn card-btn--copy";
      copyBtn.textContent = "Copier";
      copyBtn.addEventListener("click", () => copyText(s.slug, copyBtn, "Copier"));

      const favBtn = document.createElement("button");
      favBtn.type = "button";
      const isFav = favorites.has(s.slug);
      favBtn.className = `card-btn card-btn--fav${isFav ? " is-fav" : ""}`;
      favBtn.textContent = isFav ? "★" : "☆";
      favBtn.setAttribute("aria-label", `${isFav ? "Retirer" : "Ajouter"} ${s.name} des favoris`);
      favBtn.setAttribute("aria-pressed", String(isFav));
      favBtn.addEventListener("click", () => toggleFavorite(s.slug));

      actions.appendChild(inspectBtn);
      actions.appendChild(copyBtn);
      actions.appendChild(favBtn);

      card.appendChild(mediaBtn);
      card.appendChild(body);
      card.appendChild(actions);
      frag.appendChild(card);
    });

    catalogGrid.appendChild(frag);
  }

  function syncModalFavButton(slug) {
    const isFav = favorites.has(slug);
    modalFavBtn.classList.toggle("is-fav", isFav);
    modalFavBtn.setAttribute("aria-pressed", String(isFav));
    modalFavBtn.textContent = isFav ? "★ Favori" : "☆ Ajouter aux favoris";
  }

  function openModal(slug, triggerEl) {
    const s = catalog.styles.find((item) => item.slug === slug);
    if (!s) return;
    if (triggerEl) lastFocusedEl = triggerEl;
    activeModalSlug = slug;

    modalCategory.textContent = `${s.categoryFr} (${s.categoryEn})`;
    modalTitle.textContent = s.name;
    modalGif.src = s.preview;
    modalGif.alt = `Aperçu complet ${s.name}`;
    modalSlug.textContent = s.slug;
    copySlugBtn.textContent = "Copier le nom";
    syncModalFavButton(slug);

    modalMeta.textContent = `Moteur : ${s.engine || "hyperframes"} · Effort : ${s.effort || "standard"}`;
    modalLook.textContent = s.look;

    modalEssence.innerHTML = "";
    s.essence.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      modalEssence.appendChild(li);
    });

    modalUsage.innerHTML = "";
    if (s.bestFor) {
      const p = document.createElement("div");
      p.innerHTML = `<strong>Idéal pour :</strong> ${s.bestFor}`;
      modalUsage.appendChild(p);
    }
    if (s.useFor) {
      const p = document.createElement("div");
      p.innerHTML = `<strong>À privilégier :</strong> ${s.useFor}`;
      modalUsage.appendChild(p);
    }
    if (s.avoidFor) {
      const p = document.createElement("div");
      p.innerHTML = `<strong>À éviter :</strong> ${s.avoidFor}`;
      modalUsage.appendChild(p);
    }

    modalPalette.innerHTML = "";
    s.palette.forEach((p) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "palette-chip";
      chip.innerHTML = `
        <span class="palette-color" style="background-color: ${p.hex}"></span>
        <span class="palette-text">
          <span class="palette-hex">${p.hex} · ${p.token}</span>
          <span class="palette-job">${p.job}</span>
        </span>
      `;
      const hexLabel = `${p.hex} · ${p.token}`;
      chip.addEventListener("click", () => {
        const hexSpan = chip.querySelector(".palette-hex");
        navigator.clipboard.writeText(p.hex).then(
          () => {
            hexSpan.textContent = `Copié (${p.hex})`;
            setTimeout(() => { hexSpan.textContent = hexLabel; }, 1400);
          },
          () => {}
        );
      });
      modalPalette.appendChild(chip);
    });

    modalType.innerHTML = "";
    s.typography.forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      modalType.appendChild(li);
    });

    styleModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function closeModal() {
    styleModal.hidden = true;
    activeModalSlug = null;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function stepModal(delta) {
    if (!activeModalSlug) return;
    const pool = currentFiltered.length ? currentFiltered : catalog.styles;
    const idx = pool.findIndex((s) => s.slug === activeModalSlug);
    const nextIdx = idx === -1 ? 0 : (idx + delta + pool.length) % pool.length;
    openModal(pool[nextIdx].slug);
  }

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderGrid();
  });

  favFilterBtn.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    updateFavButtonLabel();
    renderGrid();
  });

  resetFiltersBtn.addEventListener("click", () => {
    activeCategory = "all";
    searchQuery = "";
    searchInput.value = "";
    onlyFavorites = false;
    updateFavButtonLabel();
    renderCategories();
    renderGrid();
  });

  copySlugBtn.addEventListener("click", () => {
    if (activeModalSlug) copyText(activeModalSlug, copySlugBtn, "Copier le nom");
  });

  modalFavBtn.addEventListener("click", () => {
    if (activeModalSlug) toggleFavorite(activeModalSlug);
  });

  prevStyleBtn.addEventListener("click", () => stepModal(-1));
  nextStyleBtn.addEventListener("click", () => stepModal(1));
  closeModalBtn.addEventListener("click", closeModal);

  styleModal.addEventListener("click", (ev) => {
    if (ev.target === styleModal) closeModal();
  });

  document.addEventListener("keydown", (ev) => {
    if (styleModal.hidden) return;
    if (ev.key === "Escape") closeModal();
    if (ev.key === "ArrowLeft") stepModal(-1);
    if (ev.key === "ArrowRight") stepModal(1);
  });

  updateFavButtonLabel();
  renderCategories();
  renderGrid();
})();
