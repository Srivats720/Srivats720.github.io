(function () {
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function list(items, cls) {
    var ul = el("ul", cls);
    items.forEach(function (t) { ul.appendChild(el("li", null, t)); });
    return ul;
  }

  document.title = S.name + " | ECE portfolio";
  $("name").textContent = S.name;
  $("tagline").textContent = S.tagline;
  $("intro").textContent = S.intro;
  $("meta").textContent = S.location + " · " + S.graduation;
  $("year").textContent = new Date().getFullYear();
  $("footname").textContent = S.name;

  var ongoing = S.projects.filter(function (p) { return p.status === "ongoing"; });
  var nowBlock = $("now-block");
  if (ongoing.length && $("now-text")) {
    var titles = ongoing.map(function (p) { return p.title; }).join(" & ");
    $("now-text").textContent = S.currentlyBuilding || ("Working on " + titles + ".");
  } else if (nowBlock) {
    nowBlock.style.display = "none";
  }

  var focus = $("focus");
  S.focus.forEach(function (f) { focus.appendChild(el("li", null, f)); });

  var c = S.contact, links = $("links"), contact = $("contact-links");
  function mailtoHref(email) {
    return "mailto:" + encodeURIComponent(email) + "?subject=" + encodeURIComponent("Internship / ECE inquiry");
  }
  function gmailHref(email) {
    return "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email) + "&su=" + encodeURIComponent("Internship / ECE inquiry");
  }
  function addLink(parent, label, href, cls) {
    var a = el("a", cls, label);
    a.href = href;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    parent.appendChild(a);
  }
  function addCopyEmail(parent, email) {
    var btn = el("button", "btn", "Copy email");
    btn.type = "button";
    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy email"; }, 1600);
        });
      }
    });
    parent.appendChild(btn);
  }

  if (c.resume) addLink(links, "Resume", c.resume, "btn btn-primary");
  addLink(links, "Email", mailtoHref(c.email), c.resume ? "btn" : "btn btn-primary");
  addLink(links, "Gmail", gmailHref(c.email), "btn");
  addCopyEmail(links, c.email);
  if (c.linkedin) addLink(links, "LinkedIn", c.linkedin, "btn");
  if (c.github) addLink(links, "GitHub", c.github, "btn");

  addLink(contact, c.email, mailtoHref(c.email), "contact-mail");
  addLink(contact, "Open in Gmail", gmailHref(c.email), "btn");
  addCopyEmail(contact, c.email);
  if (c.linkedin) addLink(contact, "LinkedIn", c.linkedin, "btn");
  if (c.github) addLink(contact, "GitHub", c.github, "btn");

  function systolic() {
    var ns = "http://www.w3.org/2000/svg", n = 4, s = 34, g = 12, pad = 22;
    var w = pad * 2 + n * s + (n - 1) * g;
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + w + " " + w);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "4 by 4 systolic array of processing elements. Activations flow left to right, partial sums flow top to bottom.");
    svg.setAttribute("class", "systolic");
    function add(tag, attrs) {
      var e = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
      svg.appendChild(e); return e;
    }
    for (var r = 0; r < n; r++) for (var q = 0; q < n; q++) {
      var x = pad + q * (s + g), y = pad + r * (s + g);
      add("rect", { x: x, y: y, width: s, height: s, rx: 3, class: "pe" });
      var t = add("text", { x: x + s / 2, y: y + s / 2 + 3.5, "text-anchor": "middle", class: "pe-label" });
      t.textContent = "PE";
      if (q < n - 1) add("path", { d: "M" + (x + s) + " " + (y + s / 2) + "h" + g, class: "wire-h" });
      if (r < n - 1) add("path", { d: "M" + (x + s / 2) + " " + (y + s) + "v" + g, class: "wire-v" });
    }
    for (var i = 0; i < n; i++) {
      add("path", { d: "M4 " + (pad + i * (s + g) + s / 2) + "h" + (pad - 4), class: "wire-h" });
      add("path", { d: "M" + (pad + i * (s + g) + s / 2) + " 4v" + (pad - 4), class: "wire-v" });
    }
    return svg;
  }

  function renderProjects(items, pg) {
    pg.innerHTML = "";
    // On-going first, otherwise keep the order written in content.js
    var sorted = items.filter(function (p) { return p.status === "ongoing"; })
      .concat(items.filter(function (p) { return p.status !== "ongoing"; }));
    sorted.forEach(function (p) {
      var card = el("article", "card" + (p.status === "ongoing" ? " is-ongoing" : ""));
      var head = el("div", "card-head");
      head.appendChild(el("h3", null, p.title));
      head.appendChild(el("span", "badge badge-" + p.status, p.status === "ongoing" ? "On-going" : "Completed"));
      card.appendChild(head);
      card.appendChild(el("p", "dates", p.dates));
      var body = el("div", "card-body");
      var text = el("div", "card-text");
      text.appendChild(el("p", "summary", p.summary));
      text.appendChild(list(p.bullets, "bullets"));
      body.appendChild(text);
      if (p.diagram === "systolic") {
        var fig = el("figure", "fig");
        fig.appendChild(systolic());
        fig.appendChild(el("figcaption", null, "Target: N\u00d7N systolic array of PEs"));
        body.appendChild(fig);
      }
      card.appendChild(body);
      if (p.progress) {
        var pr = el("ol", "progress");
        p.progress.forEach(function (st) { pr.appendChild(el("li", st.done ? "done" : "todo", st.label)); });
        card.appendChild(pr);
      }
      var foot = el("div", "card-foot");
      var tags = el("ul", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("li", null, t)); });
      foot.appendChild(tags);
      (p.links || []).forEach(function (l) { addLink(foot, l.label, l.url, "text-link"); });
      card.appendChild(foot);
      pg.appendChild(card);
    });
  }

  var selectedItems = S.projects.filter(function (p) { return p.selected; });
  var projectsEl = $("projects");
  function paintSelected(filter) {
    var listToShow = selectedItems.filter(function (p) {
      if (filter === "all") return true;
      return p.status === filter;
    });
    renderProjects(listToShow, projectsEl);
  }
  paintSelected("all");

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var filter = tab.getAttribute("data-filter");
      document.querySelectorAll(".tab").forEach(function (t) {
        var active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      paintSelected(filter);
    });
  });

  renderProjects(S.projects.filter(function (p) { return !p.selected; }), $("other-projects"));

  var ex = $("experience");
  S.experience.forEach(function (e) {
    var row = el("article", "job");
    row.appendChild(el("p", "dates", e.dates));
    var b = el("div", "job-body");
    var h = el("div", "job-head");
    h.appendChild(el("h3", null, e.role));
    if (e.type) h.appendChild(el("span", "badge badge-type", e.type));
    b.appendChild(h);
    b.appendChild(el("p", "org", e.org));
    if (e.bullets) b.appendChild(list(e.bullets, "bullets"));
    (e.subroles || []).forEach(function (r) {
      var sr = el("div", "subrole");
      sr.appendChild(el("h4", null, r.title));
      sr.appendChild(list(r.bullets, "bullets"));
      b.appendChild(sr);
    });
    row.appendChild(b);
    ex.appendChild(row);
  });

  var ed = $("education");
  S.education.forEach(function (e) {
    var row = el("article", "job");
    row.appendChild(el("p", "dates", e.dates));
    var b = el("div", "job-body");
    b.appendChild(el("h3", null, e.school));
    b.appendChild(el("p", "org", e.degree));
    if (e.highlight) b.appendChild(el("p", "highlight", e.highlight));
    if (e.note) b.appendChild(el("p", "note", e.note));
    row.appendChild(b);
    ed.appendChild(row);
  });

  var sk = $("skills");
  S.skills.forEach(function (g) {
    var box = el("div", "skill-group");
    box.appendChild(el("h3", null, g.group));
    var ul = el("ul", "tags");
    g.items.forEach(function (i) { ul.appendChild(el("li", null, i)); });
    box.appendChild(ul);
    sk.appendChild(box);
  });
})();
