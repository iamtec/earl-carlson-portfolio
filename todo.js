/* TEMP: launch to-do panel. Remove this file and its <script> tag (inside the TEMP-SHOW-ALL block) before launch. */
(function () {
  var KEY = "ec-launch-todo-v1";
  var LIST = [
    ["Decide", [
      ["pick-docker", "Docker row: keep the main layout, or port in the alternative from revised-docker-alt.html", "#w-docker"],
      ["nokia", "Nokia: keep as a full row or shrink to an “Earlier work” line", "#w-nokia"],
      ["public", "OK making these public: $7.2M (settings mgmt), Gordon ~60K / MCP ~50K monthly users", "#w-revenue"]
    ]],
    ["Screens: Docker billing & admin", [
      ["s-plans", "Consolidated plans + plan-change checkout (docker.com/pricing works as a start)", "#w-revenue"],
      ["s-down", "Downgrade flow", "#w-revenue"],
      ["s-insights", "Insights → unassociated machines → require sign-in", "#w-revenue"],
      ["s-settings", "Settings management in Docker Home, with compliance reporting", "#w-revenue"],
      ["s-sso", "Custom roles or multi-IdP SSO setup", "#w-revenue"],
      ["s-thumb", "Thumbnail for the billing & admin row", "#w-revenue"]
    ]],
    ["Screens: everything else", [
      ["s-agents", "Agent spend limits and permissions in team settings", "#w-agents"],
      ["s-mcp", "MCP Catalog / Gordon screen for the Agents row", "#w-agents"],
      ["s-do-roles", "DigitalOcean team & roles settings, before and after", "#w-digitalocean"],
      ["s-do-acq", "DigitalOcean acquired product, before and after", "#w-digitalocean"],
      ["s-do-thumb", "DigitalOcean thumbnail (first stand-in a reviewer sees)", "#w-digitalocean"],
      ["s-fb", "Facebook About This Publisher panel, as shipped", "#w-facebook"],
      ["s-diagrams", "Diagrams: 8 Staff designers → one practice; agent delegation flow; DO org 2019 → 2022 (Claude can draw these)", "#how"]
    ]],
    ["Copy you need to write or confirm", [
      ["c-agents", "Rewrite Agents & governance: it mixes stories and products (red badge on revised)", "#w-agents"],
      ["c-do", "Finish the DigitalOcean opener (“I started working at a developer tooling startup…”)", "#w-digitalocean"],
      ["c-do-facts", "DigitalOcean: name the 3 acquisitions; confirm 75% faster and WCAG AA; confirm 5 designers + content strategist", "#w-digitalocean"],
      ["c-fb", "Rework the Facebook notes (flagged on revised)", "#w-facebook"],
      ["c-hub", "Add one Hub call that was yours: a direction you backed, or who you got it in front of", "#w-docker"],
      ["c-136", "Prep the $13.6M answer: what was your part, given it shipped mostly during your leave", "#w-revenue"],
      ["c-cases", "Case study pages (one-page.html) match the homepage’s numbers and wording"]
    ]],
    ["Before you hit apply", [
      ["r-resume", "Resume matches the site: title, numbers, LinkedIn; PDF download works"],
      ["r-linkedin", "LinkedIn headline and Docker entry match the site"],
      ["r-phone", "Read the whole site on a phone"],
      ["r-friend", "One outside person skims it in 5 minutes and tells you what you do"],
      ["r-meta", "Link preview: description + share image + favicon"],
      ["r-temp", "Remove the TEMP show-all button and this panel"],
      ["r-deploy", "Deploy to earlc.com (it’s still serving the old site)"]
    ]]
  ];

  var done = {};
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }

  var css = document.createElement("style");
  css.textContent =
    "#tmp-todo-tab{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:99998;writing-mode:vertical-rl;padding:16px 10px;font:800 15px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#000;background:repeating-linear-gradient(45deg,#ff0 0 12px,#000 12px 24px);border:4px solid #f0f;border-right:0;cursor:pointer}" +
    "#tmp-todo-tab span{background:#f0f;color:#fff;padding:8px 3px}" +
    "#tmp-todo{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);z-index:99999;background:#fff;color:#000;border-left:6px solid #f0f;box-shadow:-20px 0 60px rgba(0,0,0,.25);transform:translateX(105%);transition:transform .35s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;font:14px/1.4 system-ui,sans-serif;cursor:auto}" +
    "#tmp-todo.on{transform:none}" +
    "#tmp-todo header{padding:16px 18px;background:repeating-linear-gradient(45deg,#ff0 0 14px,#000 14px 28px);display:flex;align-items:center;gap:10px}" +
    "#tmp-todo header b{background:#f0f;color:#fff;padding:4px 8px;font-size:15px;text-transform:uppercase;letter-spacing:.04em}" +
    "#tmp-todo header button{margin-left:auto;background:#000;color:#fff;font:700 18px/1 system-ui;width:34px;height:34px;cursor:pointer}" +
    "#tmp-todo .bar{height:8px;background:#eee}#tmp-todo .bar i{display:block;height:100%;background:#0c0;transition:width .3s}" +
    "#tmp-todo .body{overflow:auto;padding:6px 18px 24px}" +
    "#tmp-todo h4{margin:18px 0 6px;font:700 11px/1 system-ui;text-transform:uppercase;letter-spacing:.08em;color:#888}" +
    "#tmp-todo label{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #eee;cursor:pointer}" +
    "#tmp-todo input{margin-top:2px;width:16px;height:16px;accent-color:#f0f;flex:none;cursor:pointer}" +
    "#tmp-todo label.d span{color:#aaa;text-decoration:line-through}" +
    "#tmp-todo label a{margin-left:auto;flex:none;color:#f0f;font-weight:700;text-decoration:none}" +
    "#tmp-todo .foot{padding:10px 18px;border-top:1px solid #eee;color:#888;font-size:12px}";
  document.head.appendChild(css);

  var tab = document.createElement("button");
  tab.type = "button"; tab.id = "tmp-todo-tab";
  var panel = document.createElement("aside");
  panel.id = "tmp-todo"; panel.setAttribute("aria-label", "Launch to-do list");
  var html = '<header><b>⚠ Launch to-do · TEMP</b><button type="button" aria-label="Close">×</button></header><div class="bar"><i></i></div><div class="body">';
  LIST.forEach(function (g) {
    html += "<h4>" + g[0] + "</h4>";
    g[1].forEach(function (it) {
      html += '<label data-id="' + it[0] + '"><input type="checkbox"><span>' + it[1] + "</span>" +
        (it[2] ? '<a href="' + it[2] + '" title="Go to this row">→</a>' : "") + "</label>";
    });
  });
  html += '</div><div class="foot">Checks save in this browser. Shared across the main page, the previous index and the Docker alt.</div>';
  panel.innerHTML = html;
  document.body.appendChild(tab); document.body.appendChild(panel);

  var labels = panel.querySelectorAll("label");
  function render() {
    var n = 0;
    labels.forEach(function (l) {
      var on = !!done[l.dataset.id]; l.querySelector("input").checked = on; l.classList.toggle("d", on); if (on) n++;
    });
    tab.innerHTML = "<span>To do " + n + "/" + labels.length + "</span>";
    panel.querySelector(".bar i").style.width = (100 * n / labels.length) + "%";
  }
  labels.forEach(function (l) {
    l.querySelector("input").addEventListener("change", function (e) {
      if (e.target.checked) done[l.dataset.id] = 1; else delete done[l.dataset.id];
      save(); render();
    });
    var a = l.querySelector("a");
    if (a) a.addEventListener("click", function (e) {
      e.preventDefault();
      var row = document.querySelector(a.getAttribute("href"));
      if (!row) return;
      var btn = row.querySelector(".r-title button");
      if (btn && !row.classList.contains("open")) btn.click();
      row.scrollIntoView({ behavior: "smooth", block: "start" });
      if (innerWidth < 700) panel.classList.remove("on");
    });
  });
  tab.addEventListener("click", function () { panel.classList.toggle("on"); });
  panel.querySelector("header button").addEventListener("click", function () { panel.classList.remove("on"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") panel.classList.remove("on"); });
  render();
})();
