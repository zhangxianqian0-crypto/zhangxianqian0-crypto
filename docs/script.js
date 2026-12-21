(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const mod = (value, length = 4) => ((value % length) + length) % length;
  const clamp = (min, value, max) => Math.max(min, Math.min(value, max));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // FRAME 与作者信息来自本人提供的公开 GitHub 主页；其余为设计概念项目。
  const projects = [
    {
      id: "frame", name: "FRAME", number: "01", year: "2026", categoryKey: "web", category: "AI 应用 / 前端",
      summary: "从一张商品照，开始一次自在的创作。",
      title: "FRAME — 商品图创作工作台",
      description: "一个本地运行的商品图 Agent：从商品照开始，压缩图片、选择画幅和拍摄场景，生成适配的商品图。",
      background: "一个创作输入框、聊天流、真实 Dify Chatflow 生图、实时进度和可下载图片墙。没有嵌入 Dify 网页。",
      role: "TypeScript / Dify Chatflow / 浏览器端图片压缩",
      solution: "实时步骤依据 Dify SSE 事件更新，活动条不虚构百分比。生成的图片可以放大、下载，并在本机保留创作记录。",
      conceptCaption: "商品图工作台：上传、参数选择、实时步骤与图片墙。",
      conceptAlt: "FRAME 公开预览的真实界面：商品图上传、画幅和场景选择及创作对话。",
      conceptExtension: "png", conceptType: "PUBLIC PREVIEW / 公开项目界面",
      site: "https://frame-product-studio.vercel.app/",
      repository: "https://github.com/zhangxianqian0-crypto/frame-product-studio",
    },
    {
      id: "mori", name: "Mori", number: "02", year: "2025", categoryKey: "web", category: "网页设计概念",
      summary: "在独立家居商店里，先看一件家具如何融入房间。",
      title: "Mori — 为日常，选择更好的",
      description: "一个强调材质、故事与安静美学的独立家居商店，让线上选购也有触摸质感的温度。",
      background: "独立家居品牌需要完整展示产品细节与设计理念，同时避免信息过载打断浏览体验。",
      role: "负责品牌网站的视觉方向、响应式设计与前端实现，建立统一的商品页面和内容组件。",
      solution: "用大量留白、自然材质与克制动效衬托产品，让商品故事、材质参数和购买流程清晰共存。",
      conceptCaption: "商品、材质与使用场景，按阅读顺序自然展开。",
      conceptAlt: "Mori 概念示意：米白色家居商店与木椅商品浏览界面。",
    },
    {
      id: "afterglow", name: "Afterglow", number: "03", year: "2025", categoryKey: "brand", category: "品牌视觉概念",
      summary: "把日落的余晖留在咖啡杯上。",
      title: "Afterglow — 一杯咖啡的余温",
      description: "为一家社区咖啡店建立完整的品牌语言，从标志、色彩到每一张咖啡卡片。",
      background: "这家社区咖啡店希望在精品与日常之间取得平衡，既保持品质感，也不让新客人觉得有距离。",
      role: "完成品牌定位、标志与字体系统、物料延展和包装视觉，建立可持续扩展的品牌规范。",
      solution: "以余晖的暖橙色和手绘感字体传达松弛氛围，用简洁的版式平衡个性与日常实用性。",
      conceptCaption: "同一道落日弧线，延伸为咖啡杯套与品牌识别。",
      conceptAlt: "Afterglow 概念示意：砖红与奶油色的落日咖啡杯套。",
    },
    {
      id: "orbit", name: "Orbit", number: "04", year: "2024", categoryKey: "product", category: "产品设计概念",
      summary: "把团队的数据和讨论放在同一处。",
      title: "Orbit — 让团队的每一步清晰可见",
      description: "为小型创意团队打造的轻量数据协作工作台，让任务、进度和沟通回到同一个轨道。",
      background: "小团队常常在多个工具间切换，进度信息分散，管理者难以快速发现真正需要关注的问题。",
      role: "梳理核心工作流，负责仪表盘、任务视图和数据组件设计，并与工程师完善响应式布局。",
      solution: "将团队概览与个人待办分层展示，突出异常和下一步行动，用一致的视觉规则降低数据理解成本。",
      conceptCaption: "项目进度、任务与团队讨论，在同一个工作台汇合。",
      conceptAlt: "Orbit 概念示意：墨绿色侧边栏、任务状态和团队讨论工作台。",
    },
  ];
  const projectIndex = (index) => projects[mod(Number(index), projects.length)];
  const icons = {
    frame: '<rect x="2" y="4" width="12" height="14"/><path d="M5 4V1h6v3m-8 6 3-3 4 4m-7 3h10" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    mori: '<path d="M3 3h10v8H3Zm-1 8h12M4 11 3 21m9-10 1 10M5 14h6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
    afterglow: '<path d="M2 8a6 6 0 0 1 12 0M2 10h12l-2 8H4Zm12 2c5-1 4 5 0 4" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    orbit: '<ellipse cx="8" cy="10" rx="8" ry="4" transform="rotate(-35 8 10)"/><ellipse cx="8" cy="10" rx="8" ry="4" transform="rotate(35 8 10)"/><circle cx="8" cy="10" r="2"/>',
  };
  const objectMarkup = (index, virtual) => {
    const project = projectIndex(index);
    const virtualAttr = Number.isFinite(virtual) ? ` data-virtual="${virtual}"` : "";
    return `<div class="vhs-object">
      <div class="vhs-spine vhs-spine-left" aria-hidden="true"><div class="spine-inner"><span class="spine-number">${project.number}</span><span class="spine-title">${project.name.toUpperCase()}</span><svg class="spine-symbol" viewBox="0 0 16 22" fill="currentColor">${icons[project.id]}</svg><span class="spine-year">${project.year}</span></div></div>
      <div class="vhs-spine vhs-spine-right" aria-hidden="true"><div class="spine-inner"><span class="spine-number">${project.number}</span><span class="spine-title">${project.name.toUpperCase()}</span><svg class="spine-symbol" viewBox="0 0 16 22" fill="currentColor">${icons[project.id]}</svg><span class="spine-year">${project.year}</span></div></div>
      <div class="vhs-back" aria-hidden="true"></div>
      <button class="vhs-front" type="button" data-project="${project.id}"${virtualAttr} tabindex="-1" aria-label="选择 ${project.number} ${project.name}"><img src="./assets/${project.id}-cover.svg" alt="" width="230" height="435" draggable="false" /></button>
    </div>`;
  };

  const dom = {
    header: $("#site-header"), stage: $("#vhs-stage"), world: $("#vhs-world"),
    title: $("#project-title"), summary: $("#project-summary"), currentIndex: $("#current-index"),
    announcement: $("#project-announcement"), ruler: $("#project-ruler"), caption: $("#project-caption"),
    dialog: $("#project-dialog"), menu: $("#mobile-nav"), menuButton: $(".menu-toggle"),
    copyResult: $("#copy-result"),
  };
  let activeIndex = 0;
  let position = 0;
  let frame = 0;
  let animation = null;
  let currentView = "works";
  let hoveredVirtual = null;
  let captionAnimations = [];
  const volumes = [];
  for (let virtual = -10; virtual <= 9; virtual++) {
    const index = mod(virtual);
    const volume = document.createElement("div");
    volume.className = `vhs-volume tape-${projects[index].id}`;
    volume.dataset.project = projects[index].id;
    volume.dataset.virtual = String(virtual);
    volume.setAttribute("aria-hidden", "true");
    volume.innerHTML = objectMarkup(index);
    volume.addEventListener("pointerenter", () => {
      if (Math.abs(virtual - position) > .2 && !drag) { hoveredVirtual = virtual; renderRack(); }
    });
    volume.addEventListener("pointerleave", () => {
      if (hoveredVirtual === virtual) { hoveredVirtual = null; renderRack(); }
    });
    dom.world.append(volume);
    volumes.push({ element: volume, virtual, index, front: $(".vhs-front", volume) });
  }

  /* 纸色切换沿用原有偏好键。首次打开保持规范指定的纸白色。 */
  const themeButton = $(".theme-toggle");
  const readTheme = () => { try { return localStorage.getItem("portfolio-theme"); } catch { return null; } };
  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.setAttribute("aria-label", `切换到${dark ? "浅色" : "深色"}模式`);
    $(".theme-text", themeButton).textContent = dark ? "浅色" : "深色";
    $('meta[name="theme-color"]').content = dark ? "#292327" : "#fbf6f2";
  }
  applyTheme(readTheme() === "dark" ? "dark" : "light");
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch { /* 隐私模式也可以切换 */ }
  });

  /* 将当前位置映射为一整排有厚度的盒子。透明从不应用在实物本身。 */
  function renderRack() {
    const width = $(".vhs-volume").offsetWidth;
    const depth = parseFloat(getComputedStyle(dom.stage).getPropertyValue("--box-depth")) || 36;
    const mobile = window.innerWidth <= 600;
    const firstGap = width * .5 + depth * .85;
    const spacing = width * (mobile ? .33 : .43);
    for (const item of volumes) {
      const offset = item.virtual - position;
      const distance = Math.abs(offset);
      const side = Math.sign(offset);
      const visible = distance < 5.85;
      item.element.classList.toggle("is-distant", !visible);
      if (!visible) continue;
      const angle = -side * Math.min(79 + distance * 1.5, 88) * Math.min(1, distance * 1.28);
      const lateral = side * (firstGap * Math.min(1, distance) + (distance > 1 ? spacing * Math.pow(distance - 1, .8) : 0));
      const hover = hoveredVirtual === item.virtual && distance > .2 ? 4 : 0;
      const vertical = distance * 4.4 - hover;
      const depthOffset = -distance * 48;
      const scale = 1 - Math.min(Math.max(0, distance - 1), 5) * .047;
      item.element.style.transform = `translate3d(${lateral.toFixed(2)}px, ${vertical.toFixed(2)}px, ${depthOffset.toFixed(2)}px) rotateY(${angle.toFixed(3)}deg)`;
      item.element.style.zIndex = String(100 - Math.round(distance * 10));
      item.element.style.setProperty("--shadow-strength", String(clamp(.14, .86 - distance * .13, .86)));
    }
    updateAccessibleVolume();
  }
  function primaryVolume() {
    const target = animation ? animation.to : position;
    return volumes.filter((item) => item.index === activeIndex && !item.element.classList.contains("is-distant"))
      .sort((a, b) => Math.abs(a.virtual - target) - Math.abs(b.virtual - target))[0];
  }
  function updateAccessibleVolume() {
    const primary = primaryVolume();
    for (const item of volumes) {
      const selected = item === primary;
      item.element.setAttribute("aria-hidden", String(!selected));
      item.element.classList.toggle("is-active", selected);
      item.front.tabIndex = selected ? 0 : -1;
      item.front.setAttribute("aria-label", `打开 ${projectIndex(item.index).number} ${projectIndex(item.index).name}`);
    }
  }
  function animatePosition(target) {
    cancelAnimationFrame(frame);
    const to = Math.round(target);
    const from = position;
    activeIndex = mod(to);
    updateProjectText();
    if (reduceMotion.matches) {
      animation = null;
      position = activeIndex;
      renderRack();
      dom.stage.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 150 });
      return;
    }
    animation = { from, to, start: performance.now() };
    const tick = (now) => {
      const progress = clamp(0, (now - animation.start) / 590, 1);
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
      position = from + (to - from) * eased;
      renderRack();
      if (progress < 1) frame = requestAnimationFrame(tick);
      else {
        animation = null;
        // 循环跳转完成后归一化，避免无限浏览后离开重复纹理范围。
        position = activeIndex;
        renderRack();
      }
    };
    frame = requestAnimationFrame(tick);
  }
  function selectProject(index) {
    const base = Math.round(position);
    const delta = mod(index - mod(base) + 2, 4) - 2;
    animatePosition(base + delta);
  }
  function nextProject(direction) { selectProject(mod(activeIndex + direction)); }
  function updateProjectText() {
    const project = projects[activeIndex];
    captionAnimations.forEach((item) => item.cancel());
    captionAnimations = [];
    dom.title.textContent = project.name;
    dom.summary.textContent = project.summary;
    dom.currentIndex.textContent = project.number;
    $("#project-meta").textContent = `${project.category} / ${project.year}`;
    dom.announcement.textContent = `当前作品：${project.number} ${project.name}，${project.category}，${project.year}。`;
    $$(".ruler-tick").forEach((button) => {
      const selected = Number(button.dataset.index) === activeIndex;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (!reduceMotion.matches) {
      captionAnimations = [dom.title, dom.summary].map((element) => element.animate([
        { opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" },
      ], { duration: 290, delay: 130, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" }));
    }
  }

  $("#previous-project").addEventListener("click", () => nextProject(-1));
  $("#next-project").addEventListener("click", () => nextProject(1));
  dom.ruler.addEventListener("click", (event) => {
    const button = event.target.closest(".ruler-tick");
    if (button) { selectProject(Number(button.dataset.index)); return; }
    const rect = dom.ruler.getBoundingClientRect();
    const index = Math.round(clamp(0, (event.clientX - rect.left) / rect.width, 1) * 3);
    selectProject(index);
  });
  dom.world.addEventListener("click", (event) => {
    const front = event.target.closest(".vhs-front");
    if (!front) return;
    const volume = front.closest(".vhs-volume");
    const item = volumes.find((entry) => entry.element === volume);
    if (!item) return;
    if (Math.abs(item.virtual - position) < .2) openProject(item.index, front);
    else selectProject(item.index);
  });
  $("#open-project").addEventListener("click", (event) => openProject(activeIndex, event.currentTarget));
  dom.stage.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") { event.preventDefault(); nextProject(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); nextProject(1); }
    if (event.key === "Home") { event.preventDefault(); selectProject(0); }
    if (event.key === "End") { event.preventDefault(); selectProject(3); }
    if (event.key === "Enter" && event.target === dom.stage) { event.preventDefault(); openProject(activeIndex, dom.stage); }
  });

  /* 横拖取材于实物：精确跟手，松手吸附，不堆积历史动画。 */
  let drag = null;
  let suppressClickUntil = 0;
  dom.stage.addEventListener("dragstart", (event) => event.preventDefault());
  dom.stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
    cancelAnimationFrame(frame);
    animation = null;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, start: position, lastX: event.clientX, lastTime: performance.now(), velocity: 0, moved: false };
    dom.stage.setPointerCapture(event.pointerId);
    if (event.pointerType === "mouse") event.preventDefault();
  });
  dom.stage.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) return;
    if (!drag.moved && Math.abs(dx) >= 8) drag.moved = true;
    if (!drag.moved) return;
    event.preventDefault();
    const unit = clamp(92, window.innerWidth * .23, 185);
    position = drag.start - dx / unit;
    position = clamp(drag.start - 2.5, position, drag.start + 2.5);
    const now = performance.now();
    const elapsed = Math.max(1, now - drag.lastTime);
    const instantVelocity = -(event.clientX - drag.lastX) / unit / elapsed * 1000;
    drag.velocity = drag.velocity * .65 + instantVelocity * .35;
    drag.lastX = event.clientX;
    drag.lastTime = now;
    renderRack();
  });
  function finishDrag(event, cancelled = false) {
    if (!drag || event.pointerId !== drag.id) return;
    const wasMoved = drag.moved;
    const momentum = cancelled ? 0 : clamp(-.2, drag.velocity * .04, .2);
    drag = null;
    hoveredVirtual = null;
    if (dom.stage.hasPointerCapture(event.pointerId)) dom.stage.releasePointerCapture(event.pointerId);
    if (wasMoved) {
      suppressClickUntil = performance.now() + 350;
      const target = Math.round(position + momentum);
      animatePosition(target);
    } else renderRack();
  }
  dom.stage.addEventListener("pointerup", (event) => finishDrag(event));
  dom.stage.addEventListener("pointercancel", (event) => finishDrag(event, true));
  dom.stage.addEventListener("click", (event) => {
    if (performance.now() < suppressClickUntil) { event.preventDefault(); event.stopImmediatePropagation(); }
  }, true);

  // 一次滚轮手势只换一盒；触控板惯性不会连续触发。
  let wheelActive = false;
  let wheelEndTimer;
  dom.stage.addEventListener("wheel", (event) => {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 2) return;
    event.preventDefault();
    clearTimeout(wheelEndTimer);
    wheelEndTimer = setTimeout(() => { wheelActive = false; }, 170);
    if (wheelActive) return;
    wheelActive = true;
    nextProject(delta > 0 ? 1 : -1);
  }, { passive: false });

  /* 四个分区，而不是第二层作品轮播。 */
  const chapterLabels = { works: ["作品 / WORKS", "01 / 04"], directory: ["目录 / CONTENTS", "02 / 04"], about: ["关于 / ABOUT", "03 / 04"], contact: ["联系 / CONTACT", "04 / 04"] };
  function closeMenu(returnFocus = false) {
    dom.menu.hidden = true;
    dom.menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (returnFocus) dom.menuButton.focus();
  }
  function showView(view) {
    if (!chapterLabels[view]) view = "works";
    currentView = view;
    $$("[data-page]").forEach((page) => { page.hidden = page.dataset.page !== view; });
    $$(".side-link").forEach((link) => {
      const selected = link.dataset.view === view;
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    $("#chapter-label").textContent = chapterLabels[view][0];
    $("#chapter-number").textContent = chapterLabels[view][1];
    document.title = view === "works" ? "张先千 · 灵感档案室" : `${chapterLabels[view][0].split(" / ")[0]} · 张先千`;
    const page = $(`#${view}`);
    page.classList.remove("page-enter");
    void page.offsetWidth;
    page.classList.add("page-enter");
    window.scrollTo(0, 0);
    closeMenu();
    if (view === "works") { cancelAnimationFrame(frame); renderRack(); }
  }
  function navigate(view) {
    if (currentView === view) { closeMenu(); return; }
    history.pushState({ view }, "", `#${view}`);
    showView(view);
  }
  $$('[data-view]').forEach((link) => link.addEventListener("click", (event) => { event.preventDefault(); navigate(link.dataset.view); }));
  window.addEventListener("popstate", () => showView(location.hash.slice(1)));
  dom.menuButton.addEventListener("click", () => {
    const opening = dom.menu.hidden;
    dom.menu.hidden = !opening;
    dom.menuButton.setAttribute("aria-expanded", String(opening));
    document.body.classList.toggle("menu-open", opening);
  });
  document.addEventListener("click", (event) => {
    if (!dom.menu.hidden && !dom.menu.contains(event.target) && !dom.menuButton.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dom.menu.hidden && !dom.dialog.open) closeMenu(true);
    if (event.key === "Tab" && !dom.menu.hidden) {
      const items = [...$$("a, button", dom.header), ...$$("a", dom.menu)].filter((element) => element.offsetParent !== null);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 600 && !dom.menu.hidden) closeMenu();
    cancelAnimationFrame(frame);
    if (animation) { position = activeIndex; animation = null; updateAccessibleVolume(); }
    renderRack();
  });

  /* 目录筛选只对文字列表生效，不更改盒架位置。 */
  $$(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visible = 0;
      $$(".filter-button").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      $$(".directory-row").forEach((row) => {
        row.hidden = filter !== "all" && row.dataset.category !== filter;
        if (!row.hidden) visible++;
      });
      $(".filter-status").textContent = `共 ${visible} 个项目`;
    });
  });
  $$(".directory-open").forEach((button) => button.addEventListener("click", () => { navigate("works"); selectProject(projects.findIndex((project) => project.id === button.dataset.project)); }));
  $("#about-back").addEventListener("click", () => { navigate("works"); dom.stage.focus({ preventScroll: true }); });

  /* 详情：封面从原位置飞向纸页右栏；退出时回到当前那一盒。 */
  let returnFocus = null;
  let flyingCover = null;
  let flightAnimation = null;
  let sheetAnimation = null;
  let closing = false;
  function populateDetail(index) {
    const project = projects[index];
    $("#dialog-number").textContent = `ARCHIVE ${project.number}`;
    $("#dialog-category").textContent = `${project.number} / ${project.category} / CASE NOTES`;
    $("#dialog-title").textContent = project.title;
    $("#dialog-description").textContent = project.description;
    $("#dialog-year").textContent = project.year;
    ["background", "role", "solution"].forEach((field) => { $(`#dialog-${field}`).textContent = project[field]; });
    const cover = $("#dialog-cover");
    cover.className = `detail-cover tape-${project.id}`;
    cover.innerHTML = objectMarkup(index);
    cover.setAttribute("role", "img");
    cover.setAttribute("aria-label", `${project.name} 录像带封套展开图`);
    $("#cover-number").textContent = project.number;
    const concept = $("#dialog-concept");
    concept.src = `./assets/${project.id}-concept.${project.conceptExtension || "svg"}`;
    concept.alt = project.conceptAlt;
    $("#concept-type").textContent = project.conceptType || "CONCEPT STUDY / 概念示意";
    $("#concept-caption").textContent = project.conceptCaption;
    for (const [selector, field] of [["#project-site", "site"], ["#project-repository", "repository"]]) {
      const link = $(selector);
      link.hidden = !project[field];
      if (project[field]) link.href = project[field];
      else link.removeAttribute("href");
    }
    $("#next-project-name").textContent = projectIndex(index + 1).name;
  }
  function removeFlying() {
    if (flightAnimation) flightAnimation.cancel();
    if (flyingCover) flyingCover.remove();
    flyingCover = null;
    flightAnimation = null;
  }
  function makeFlying(index, rect) {
    removeFlying();
    const element = document.createElement("div");
    element.className = `flying-cover tape-${projects[index].id}`;
    element.setAttribute("aria-hidden", "true");
    element.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;`;
    element.innerHTML = objectMarkup(index);
    dom.dialog.append(element);
    flyingCover = element;
    return element;
  }
  function openProject(index, trigger) {
    if (dom.dialog.open && !closing) {
      selectProject(index);
      populateDetail(index);
      dom.dialog.scrollTo({ top: 0, behavior: reduceMotion.matches ? "instant" : "smooth" });
      return;
    }
    if (closing || dom.dialog.open) return;
    if (sheetAnimation) { sheetAnimation.cancel(); sheetAnimation = null; }
    removeFlying();
    cancelAnimationFrame(frame);
    animation = null;
    activeIndex = index;
    updateProjectText();
    renderRack();
    const primary = primaryVolume();
    const source = trigger?.getBoundingClientRect?.() || primary?.front.getBoundingClientRect();
    if (!source || source.width < 2) return;
    const origin = { left: source.left, top: source.top, width: source.width, height: source.height };
    returnFocus = trigger;
    populateDetail(index);
    dom.dialog.showModal();
    document.body.classList.add("modal-open");
    dom.dialog.scrollTop = 0;
    dom.dialog.classList.remove("detail-enter");
    void dom.dialog.offsetWidth;
    dom.dialog.classList.add("detail-enter");
    const target = $(".vhs-object", $("#dialog-cover"));
    const targetRect = target.getBoundingClientRect();
    const destination = { left: targetRect.left, top: targetRect.top, width: targetRect.width, height: targetRect.height };
    const duration = reduceMotion.matches ? 150 : 550;
    const rectPath = (rect) => `inset(${Math.max(0, rect.top)}px ${Math.max(0, innerWidth - rect.left - rect.width)}px ${Math.max(0, innerHeight - rect.top - rect.height)}px ${Math.max(0, rect.left)}px)`;
    sheetAnimation = dom.dialog.animate([{ clipPath: rectPath(origin) }, { clipPath: "inset(0px)" }], { duration, easing: "cubic-bezier(.22,.72,.22,1)" });
    target.style.opacity = "0";
    const flying = makeFlying(index, origin);
    flightAnimation = flying.animate([
      { transform: "translate(0px, 0px) scale(1, 1)" },
      { transform: `translate(${destination.left - origin.left}px, ${destination.top - origin.top}px) scale(${destination.width / origin.width}, ${destination.height / origin.height})` },
    ], { duration, easing: "cubic-bezier(.22,.72,.22,1)", fill: "forwards" });
    flightAnimation.finished.then(() => { removeFlying(); target.style.opacity = ""; }).catch(() => {});
  }
  function closeProject() {
    if (!dom.dialog.open || closing) return;
    closing = true;
    if (sheetAnimation) sheetAnimation.cancel();
    const primary = primaryVolume();
    const origin = primary?.front.getBoundingClientRect();
    const target = $(".vhs-object", $("#dialog-cover"));
    const targetRect = target.getBoundingClientRect();
    const duration = reduceMotion.matches ? 150 : 410;
    const finish = () => {
      if (sheetAnimation) { sheetAnimation.cancel(); sheetAnimation = null; }
      removeFlying();
      target.style.opacity = "";
      dom.dialog.close();
      document.body.classList.remove("modal-open");
      closing = false;
      dom.dialog.classList.remove("detail-enter");
      position = activeIndex;
      animation = null;
      renderRack();
      const focusFallback = $("#open-project");
      if (returnFocus?.isConnected && returnFocus.getBoundingClientRect().width > 0 && returnFocus.closest('[aria-hidden="true"]') === null) returnFocus.focus({ preventScroll: true });
      else focusFallback.focus({ preventScroll: true });
    };
    if (!origin || origin.width < 2 || !targetRect.width || reduceMotion.matches) {
      const fade = dom.dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration, fill: "forwards" });
      fade.finished.then(finish).catch(finish);
      return;
    }
    const flying = makeFlying(activeIndex, targetRect);
    const dx = origin.left - targetRect.left, dy = origin.top - targetRect.top;
    target.style.opacity = "0";
    flightAnimation = flying.animate([
      { transform: "translate(0px, 0px) scale(1, 1)" },
      { transform: `translate(${dx}px, ${dy}px) scale(${origin.width / targetRect.width}, ${origin.height / targetRect.height})` },
    ], { duration, easing: "cubic-bezier(.65,0,.78,.28)", fill: "forwards" });
    const rectPath = `inset(${Math.max(0, origin.top)}px ${Math.max(0, innerWidth - origin.left - origin.width)}px ${Math.max(0, innerHeight - origin.top - origin.height)}px ${Math.max(0, origin.left)}px)`;
    sheetAnimation = dom.dialog.animate([{ clipPath: "inset(0px)" }, { clipPath: rectPath }], { duration, easing: "cubic-bezier(.65,0,.78,.28)", fill: "forwards" });
    sheetAnimation.finished.then(finish).catch(finish);
  }
  $(".dialog-close").addEventListener("click", closeProject);
  $(".dialog-return").addEventListener("click", closeProject);
  dom.dialog.addEventListener("cancel", (event) => { event.preventDefault(); if (!closing) closeProject(); });
  $("#dialog-next").addEventListener("click", () => {
    const index = mod(activeIndex + 1);
    selectProject(index);
    populateDetail(index);
    dom.dialog.scrollTo({ top: 0, behavior: reduceMotion.matches ? "instant" : "smooth" });
    const content = $(".detail-main");
    content.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: reduceMotion.matches ? 150 : 230 });
  });

  /* 联系链接：真实反馈，不假装复制成功。 */
  let copyTimer;
  function showCopyResult(message) {
    clearTimeout(copyTimer);
    dom.copyResult.textContent = message;
    copyTimer = setTimeout(() => { dom.copyResult.textContent = ""; }, 4500);
  }
  function legacyCopy(text) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
    document.body.append(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    if (!copied) throw new Error("未能调用剪贴板");
  }
  $(".copy-email").addEventListener("click", async (event) => {
    const address = event.currentTarget.dataset.copy;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(address);
      else legacyCopy(address);
      showCopyResult("GitHub 地址已复制，期待与你交流。");
    } catch {
      showCopyResult("未能自动复制，请选中上方地址后手动复制。");
    }
  });
  $("#current-year").textContent = new Date().getFullYear();

  updateProjectText();
  renderRack();
  showView(chapterLabels[location.hash.slice(1)] ? location.hash.slice(1) : "works");
  requestAnimationFrame(() => {
    volumes.forEach((item) => {
      const distance = Math.abs(item.virtual);
      if (distance > .1 && distance < 5.85) {
        item.element.animate([{ opacity: 0 }, { opacity: 1 }], { duration: reduceMotion.matches ? 150 : 480, delay: reduceMotion.matches ? 0 : distance * 45, fill: "backwards" });
      }
    });
  });
})();
