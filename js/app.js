(() => {
  const app = document.getElementById("app");
  const nav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const data = window.IDEA_DATA;

  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const category = id => data.categories.find(item => item.id === id);
  const skill = id => data.skills.find(item => item.id === id);
  const route = () => (location.hash.replace(/^#\/?/, "") || "home").split("/").filter(Boolean);

  function card(item, href, icon = item.icon) {
    return `<a class="category-card" href="${href}">
      <div class="card-icon">${esc(icon || "✦")}</div><h3>${esc(item.title)}</h3>
      <p>${esc(item.description || item.summary || "")}</p>
      <div class="card-arrow"><span>Explore</span><span>↗</span></div>
    </a>`;
  }

  function breadcrumb(parts) {
    return `<div class="breadcrumb"><a href="#home">Home</a>${parts.map(p => `<span> / </span>${p.href ? `<a href="${p.href}">${esc(p.label)}</a>` : `<span>${esc(p.label)}</span>`}`).join("")}</div>`;
  }

  function home() {
    return `<section class="hero"><div class="hero-content">
      <div class="eyebrow">An unofficial community archive</div>
      <h1>Ideas for a <span>wilder</span> Dragonwilds.</h1>
      <p class="lead">A collection of concepts, suggestions and possible improvements for RuneScape: Dragonwilds. Explore new content ideas, skill expansions and gameplay changes.</p>
      <div class="hero-actions"><a class="button primary" href="#skills">Explore skill ideas <span>→</span></a><a class="button" href="#mobs">Browse all ideas</a></div>
    </div></section>
    <section class="section"><div class="section-heading"><div><div class="eyebrow">The archive</div><h2>Explore categories</h2></div><p>Choose a topic to get started.</p></div>
      <div class="card-grid">${data.categories.map(c => card(c, `#${c.id}`)).join("")}</div>
    </section>
    <section class="section"><div class="section-heading"><div><div class="eyebrow">Recently drafted</div><h2>Featured ideas</h2></div><p>Early concepts and proposals.</p></div>
      <div class="card-grid">${data.ideas.slice(0,3).map(i => card(i, `#${i.category}/${i.subcategory}/${i.id}`, "✧")).join("")}</div>
    </section>`;
  }

  function categoryPage(id) {
    const c = category(id);
    if (!c) return notFound();
    if (id === "skills") {
      return `${breadcrumb([{label:"Skills"}])}<div class="page-intro"><div class="eyebrow">Skill directory</div><h1>Skills</h1><p class="lead">${esc(c.intro)} Select a skill to explore its proposed changes.</p></div>
        <div class="card-grid">${data.skills.map(s => `<a class="skill-card" href="#skills/${s.id}"><div class="skill-symbol">${esc(s.icon)}</div><span class="pill">${esc(s.status)}</span><h3 style="margin-top:13px">${esc(s.title)}</h3><p>${esc(s.description)}</p><div class="card-arrow"><span>View skill ideas</span><span>↗</span></div></a>`).join("")}</div>`;
    }
    const ideas = data.ideas.filter(i => i.category === id);
    return `${breadcrumb([{label:c.title}])}<div class="page-intro"><div class="eyebrow">Suggestion category</div><h1>${esc(c.title)}</h1><p class="lead">${esc(c.intro)}</p></div>
      ${ideas.length ? `<div class="card-grid">${ideas.map(i => card(i, `#${i.category}/${i.subcategory || ""}/${i.id}`, "✧")).join("")}</div>` : `<div class="empty-state">No proposals here yet. New ideas for this category can be added in <code>js/data.js</code>.</div>`}`;
  }

  function skillPage(id) {
    const s = skill(id);
    if (!s) return notFound();
    const ideas = data.ideas.filter(i => i.category === "skills" && i.subcategory === id);
    return `${breadcrumb([{label:"Skills",href:"#skills"},{label:s.title}])}<div class="page-intro"><div class="eyebrow">Skill proposals</div><h1>${esc(s.title)}</h1><p class="lead">${esc(s.description)} Browse concepts and proposed changes for this skill.</p></div>
      ${ideas.length ? `<div class="card-grid">${ideas.map(i => card(i, `#skills/${id}/${i.id}`, s.icon)).join("")}</div>` : `<div class="empty-state">No proposals for ${esc(s.title)} yet.</div>`}`;
  }

  function ideaPage(id) {
    const idea = data.ideas.find(i => i.id === id);
    if (!idea) return notFound();
    const c = category(idea.category);
    const s = idea.subcategory ? skill(idea.subcategory) : null;
    return `${breadcrumb([{label:c?.title || "Ideas",href:`#${idea.category}`}, ...(s ? [{label:s.title,href:`#skills/${s.id}`} ] : []), {label:idea.title}])}
      <div class="page-intro"><span class="pill">${esc(idea.tag)}</span><h1>${esc(idea.title)}</h1><p class="lead">${esc(idea.summary)}</p></div>
      <div class="idea-layout"><article class="content-panel"><h2>The idea</h2><p>${esc(idea.body)}</p><h2>Proposed features</h2><ul>${idea.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul><h2>Why this could work</h2><p>This proposal aims to add more meaningful choices and progression while complementing the existing game systems. Details can be refined as the idea develops.</p></article>
      <aside class="side-panel"><h3>Proposal details</h3><p><strong>Status</strong><br>${esc(idea.status)}</p><p><strong>Category</strong><br>${esc(c?.title || "Other")}</p>${s ? `<p><strong>Skill</strong><br>${esc(s.title)}</p>` : ""}<a class="button" href="${s ? `#skills/${s.id}` : `#${idea.category}`}">← Back to ${esc(s?.title || c?.title || "ideas")}</a></aside></div>`;
  }

  function notFound() {
    return `${breadcrumb([{label:"Not found"}])}<div class="empty-state"><h2>Nothing here yet</h2><p>This page may not exist, or the idea has not been added yet.</p><a class="button" href="#home">Return home</a></div>`;
  }

  function render() {
    const parts = route();
    let html;
    if (parts[0] === "home") html = home();
    else if (parts.length === 1) html = categoryPage(parts[0]);
    else if (parts[0] === "skills" && parts.length === 2) html = skillPage(parts[1]);
    else if (parts.length >= 3) html = ideaPage(parts[parts.length - 1]);
    else html = notFound();
    app.innerHTML = html;
    app.focus({ preventScroll: true });
    document.title = `${parts[0] === "home" ? "Home" : parts[parts.length - 1].replace(/-/g," ").replace(/\b\w/g, x => x.toUpperCase())} | Dragonwilds Ideas`;
    document.querySelectorAll(".main-nav a").forEach(a => a.classList.toggle("active", a.dataset.route === parts[0]));
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", render);
  render();
})();
