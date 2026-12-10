/* TEMP: launch to-do panel. Remove this file and its <script> tag (inside the TEMP-SHOW-ALL block) before launch. */
(function () {
  if (window.self !== window.top) return; /* the page inside the docked frame gets no panel of its own */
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
    ["Lens: Bruce Mau, the experiment and the bigger change", [
      ["mau-thesis", "Name the big change you’re working on, once, up top: agents becoming users of software", "#w-agents", "The agents row is the most original thing here but sits fourth with a Needs work badge. Mau’s question is what change are you designing for, beyond the product. Consider making it the thesis the About line and How I lead point to."],
      ["mau-process", "Show one piece of messy process, not just finished screens", "#w-agents", "A whiteboard, a prototype iteration, the 5-persona test grid in progress. He’d want to see how you think, and that you love the experiment, not only outcomes."],
      ["mau-fail", "Turn Nokia into a lesson, not a credit line", "#w-nokia", "Cut before launch is fine. Say what you learned or carried forward (pushing back on the brief?). Make mistakes faster reads better than Best of Behance views."],
      ["mau-growth", "Show you’re still growing: what changed in how you work in the last year", "#w-docker", "Designing in code with Claude Code is the seed. One line on what it changed for you personally, not just the team."]
    ]],
    ["Lens: Virgil Abloh, voice, codes, who you open doors for", [
      ["va-voice", "Give the copy a voice. Right now it’s correct but anonymous", "#how", "The best line on the site is Great designers don’t automatically make a great design team. Most other copy reads like a strong performance review. Find 2–3 more lines only you would write."],
      ["va-codes", "Own your codes: the ( parentheses ), the ink name, the plus cursor", null, "You already have a visual signature. Use it on purpose and consistently. Reviewers already noted the parentheses style is used unevenly. Decide what the codes are and repeat them."],
      ["va-3pct", "Tell Hub as a reframe, not a redesign", "#w-docker", "Storage with a search bar → a marketplace where trust is the currency is a small shift with a big effect. Lead the Hub line with the reframe. That’s the move he’d notice."],
      ["va-doors", "Make generosity visible: who you brought up, what you gave away", "#how", "You have three promotion/growth stories. Add one thing you shared beyond your team (a talk, a playbook, the agent-readable vault, mentoring outside work)."],
      ["va-range", "Let some range show: hardware (Nokia), civic (Neighborland), consumer (Facebook)", null, "One line in About on what connects them. Cross-disciplinary range is an asset, not noise."]
    ]],
    ["Lens: Julie Zhuo, the manager’s job (purpose, people, process)", [
      ["jz-hiring", "Add a hiring story. It’s missing, and it’s a top Director question", "#w-digitalocean", "8 → 16 says you grew the team, not how. Your bar, one hire you fought for, how you built the leads layer."],
      ["jz-purpose", "Put strategy and exec partnership back in How I lead", "#how", "The previous version had Set: direction in executive planning with product and engineering leadership. The rewrite dropped it. People is covered, process partly, purpose not at all."],
      ["jz-hard", "One hard call: a tough piece of feedback, a reorg, a no", "#how", "Disagreement on purpose says you make the call. Show one that cost something. Keep it about your judgment, never about a named person."],
      ["jz-self", "One thing you’d do differently", null, "Self-awareness is what she’d probe in a manager. A single honest sentence somewhere (How I lead or the Docker row) carries a lot."],
      ["jz-fb", "Facebook row: state the judgment call that was yours", "#w-facebook", "Partnering with fact-checkers was Facebook’s decision. What was yours: the India research, what you made visible, what you argued against? (Already flagged Needs work.)"],
      ["jz-dupes", "Cut repeats: 8 → 16 is in the sidebar twice; the billing mentor pairing is told twice", "#w-revenue", "Leadership: 16 designers at peak and Selected impact: 8 → 16 designers say the same thing. The promotion appears in How I lead and the billing row. Keep each fact in one place."]
    ]],
    ["Before you hit apply", [
      ["r-resume", "Resume matches the site: title, numbers, LinkedIn; PDF download works"],
      ["r-linkedin", "LinkedIn headline and Docker entry match the site"],
      ["r-phone", "Read the whole site on a phone"],
      ["r-friend", "One outside person skims it in 5 minutes and tells you what you do"],
      ["r-meta", "Link preview: description + share image + favicon"],
      ["r-midwidth", "Fix the squeezed titles between about 1000 and 1200px wide (small laptops, split screens)", "#how", "The title column collapses to a word per line: the 22vw figure column and the About column don’t give way. Claude can fix this."],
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
    "#tmp-todo{position:fixed;top:0;right:0;bottom:0;width:min(520px,100vw);z-index:99999;background:#fff;color:#000;border-left:6px solid #f0f;box-shadow:-20px 0 60px rgba(0,0,0,.25);transform:translateX(105%);transition:transform .35s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;font:16px/1.45 system-ui,sans-serif;cursor:auto}" +
    "#tmp-todo.on{transform:none}" +
    /* docked: on wide screens the page runs in a frame to the left and the panel sits beside it,
       so the page lays out exactly as it would at that width */
    "#tmp-dockwrap{position:fixed;inset:0;z-index:99990;background:#fff}#tmp-dockwrap iframe{position:absolute;left:0;top:0;border:0;background:#fff}" +
    "html.tmp-dock{overflow:hidden}html.tmp-dock #tmp-todo{width:var(--tdw);transform:none;box-shadow:none;transition:none}html.tmp-dock #tmp-todo-tab,html.tmp-dock #tmp-show-all,html.tmp-dock #cx,html.tmp-dock site-comments-ui,html.tmp-dock #site-drop-host{display:none!important}" +
    "html.tmp-dock #tmp-todo,html.tmp-dock #tmp-todo *{cursor:auto!important}html.tmp-dock #tmp-todo button,html.tmp-dock #tmp-todo a,html.tmp-dock #tmp-todo label,html.tmp-dock #tmp-todo input{cursor:pointer!important}html.tmp-dock #tmp-todo textarea{cursor:text!important}" +
    "#tmp-todo header .dk{margin-left:auto;width:auto;height:34px;padding:0 10px;font-size:12px;letter-spacing:.04em;text-transform:uppercase}#tmp-todo header .dk+button{margin-left:6px}" +
    "#tmp-todo header{padding:16px 18px;background:repeating-linear-gradient(45deg,#ff0 0 14px,#000 14px 28px);display:flex;align-items:center;gap:10px}" +
    "#tmp-todo header b{background:#f0f;color:#fff;padding:4px 8px;font-size:15px;text-transform:uppercase;letter-spacing:.04em}" +
    "#tmp-todo header button{background:#000;color:#fff;font:700 18px/1 system-ui;width:34px;height:34px;cursor:pointer}" +
    "#tmp-todo .bar{height:8px;background:#eee}#tmp-todo .bar i{display:block;height:100%;background:#0c0;transition:width .3s}" +
    "#tmp-todo .body{overflow:auto;padding:6px 18px 24px}" +
    "#tmp-todo h4{margin:20px 0 6px;font:700 12px/1.2 system-ui;text-transform:uppercase;letter-spacing:.08em;color:#888}" +
    "#tmp-todo .it{border-bottom:1px solid #eee;padding:7px 0}" +
    "#tmp-todo .row1{display:flex;gap:10px;align-items:flex-start}" +
    "#tmp-todo label{display:flex;gap:10px;align-items:flex-start;flex:1;cursor:pointer}" +
    "#tmp-todo input[type=checkbox]{margin-top:2px;width:16px;height:16px;accent-color:#f0f;flex:none;cursor:pointer;margin-top:4px}" +
    "#tmp-todo .it.d label span{color:#aaa;text-decoration:line-through}" +
    "#tmp-todo .go,#tmp-todo .cm{flex:none;color:#f0f;font:700 15px/1.3 system-ui;text-decoration:none;background:none;border:0;padding:0 2px;cursor:pointer}" +
    "#tmp-todo .cm b{display:inline-block;min-width:16px;padding:0 4px;margin-left:2px;border-radius:8px;background:#f0f;color:#fff;font-size:11px;text-align:center}" +
    "#tmp-todo .cm b[hidden]{display:none}" +
    "#tmp-todo .why{display:block;margin-top:3px;font-style:normal;font-size:14px;line-height:1.4;color:#777}#tmp-todo .it.d .why{text-decoration:none}" +
    "#tmp-todo .th{display:none;margin:8px 0 2px 26px}#tmp-todo .it.open .th{display:block}" +
    "#tmp-todo .msg{padding:6px 8px;margin-bottom:6px;background:#faf5ff;border-left:3px solid #f0f;font-size:15px;white-space:pre-wrap}" +
    "#tmp-todo .msg.done{border-left-color:#0c0;background:#f3fff3}#tmp-todo .msg.wait{border-left-color:#fb0;background:#fffbea}" +
    "#tmp-todo .msg small{display:block;color:#888;font-size:12px;margin-bottom:2px}" +
    "#tmp-todo .msg .re{margin-top:5px;padding-top:5px;border-top:1px dashed #ccc}" +
    "#tmp-todo textarea{width:100%;min-height:58px;box-sizing:border-box;padding:6px 8px;font:15px/1.4 system-ui;border:2px solid #000;resize:vertical}" +
    "#tmp-todo .send{margin-top:4px;background:#000;color:#fff;font:700 12px/1 system-ui;padding:7px 12px;cursor:pointer;border:0}" +
    "#tmp-todo .send:disabled{opacity:.4}#tmp-todo .err{color:#d0021b;font-size:12px;margin-left:8px}" +
    "#tmp-todo .foot{padding:10px 18px;border-top:1px solid #eee;color:#888;font-size:13px}";
  document.head.appendChild(css);

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var tab = document.createElement("button");
  tab.type = "button"; tab.id = "tmp-todo-tab";
  var panel = document.createElement("aside");
  panel.id = "tmp-todo"; panel.setAttribute("aria-label", "Launch to-do list");
  var html = '<header><b>⚠ Launch to-do · TEMP</b><button type="button" class="dk" title="Pin beside the page, or float over it">Unpin</button><button type="button" class="x" aria-label="Close">×</button></header><div class="bar"><i></i></div><div class="body">';
  LIST.forEach(function (g) {
    html += "<h4>" + g[0] + "</h4>";
    g[1].forEach(function (it) {
      html += '<div class="it" data-id="' + it[0] + '"><div class="row1"><label><input type="checkbox"><span>' + it[1] + (it[3] ? '<em class="why">' + it[3] + "</em>" : "") + "</span></label>" +
        '<button type="button" class="cm" title="Comment on this">Note<b hidden></b></button>' +
        (it[2] ? '<a class="go" href="' + it[2] + '" title="Go to this row">→</a>' : "") + "</div>" +
        '<div class="th"><div class="msgs"></div><textarea placeholder="Your call, a question, a fact for Claude…"></textarea>' +
        '<button type="button" class="send">Send to Claude</button><span class="err"></span></div></div>';
    });
  });
  html += '</div><div class="foot">Checks save in this browser. Notes go to Claude’s comment inbox (run /fix-comments); replies show up here.</div>';
  panel.innerHTML = html;
  document.body.appendChild(tab); document.body.appendChild(panel);

  var items = panel.querySelectorAll(".it");
  var textOf = {};
  LIST.forEach(function (g) { g[1].forEach(function (it) { textOf[it[0]] = it[1]; }); });

  function render() {
    var n = 0;
    items.forEach(function (l) {
      var on = !!done[l.dataset.id]; l.querySelector("input").checked = on; l.classList.toggle("d", on); if (on) n++;
    });
    tab.innerHTML = "<span>To do " + n + "/" + items.length + "</span>";
    panel.querySelector(".bar i").style.width = (100 * n / items.length) + "%";
  }

  /* comments live in the site-comments store, on route /#todo-<id>, so `sitecomments.py list` and /fix-comments see them */
  var API = "/__comments/api";
  function loadComments() {
    fetch(API, { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      var by = {};
      d.comments.forEach(function (c) {
        var h = (c.page && c.page.hash) || "";
        if (h.indexOf("#todo-") === 0) (by[h.slice(6)] = by[h.slice(6)] || []).push(c);
      });
      items.forEach(function (l) {
        var cs = by[l.dataset.id] || [], badge = l.querySelector(".cm b");
        badge.hidden = !cs.length; badge.textContent = cs.length;
        l.querySelector(".msgs").innerHTML = cs.map(function (c) {
          var st = c.status === "resolved" ? "done" : c.status === "flagged" ? "wait" : "";
          var lab = c.status === "resolved" ? "Done" : c.status === "flagged" ? "Claude replied, waiting on you" : "Sent, not read yet";
          return '<div class="msg ' + st + '"><small>#' + c.id + " · " + (c.author ? esc(c.author) + " · " : "") + lab + "</small>" +
            esc(c.text.replace(/^\[To-do: [^\]]*\]\s*/, "")) +
            (c.resolution ? '<div class="re"><small>Claude</small>' + esc(c.resolution) + "</div>" : "") + "</div>";
        }).join("");
      });
    }).catch(function () {});
  }

  items.forEach(function (l) {
    var id = l.dataset.id;
    l.querySelector("input").addEventListener("change", function (e) {
      if (e.target.checked) done[id] = 1; else delete done[id];
      save(); render();
    });
    l.querySelector(".cm").addEventListener("click", function () {
      l.classList.toggle("open");
      if (l.classList.contains("open")) l.querySelector("textarea").focus();
    });
    var send = l.querySelector(".send"), ta = l.querySelector("textarea"), err = l.querySelector(".err");
    send.addEventListener("click", function () {
      var t = ta.value.trim(); if (!t) return;
      var who = ""; try { who = localStorage.getItem("site-comments-author") || "earl"; } catch (e) { who = "earl"; }
      send.disabled = true; err.textContent = "";
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        text: "[To-do: " + textOf[id] + "] " + t, kind: /\?\s*$/.test(t) ? "question" : "feedback", author: who,
        page: { path: "/", hash: "#todo-" + id, url: location.origin + "/#todo-" + id, title: "Launch to-do" },
        target: { text: textOf[id], breadcrumb: "Launch to-do panel" }
      }) }).then(function (r) {
        if (!r.ok) throw 0;
        ta.value = ""; loadComments();
      }).catch(function () { err.textContent = "Couldn’t send. Is the site-comments server running?"; })
        .then(function () { send.disabled = false; });
    });
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send.click(); });
    var a = l.querySelector(".go");
    if (a) a.addEventListener("click", function (e) {
      e.preventDefault();
      var doc = docked() && frame ? frame.contentDocument : document;
      var row = doc && doc.querySelector(a.getAttribute("href"));
      if (!row) return;
      var btn = row.querySelector(".r-title button");
      if (btn && !row.classList.contains("open")) btn.click();
      row.scrollIntoView({ behavior: "smooth", block: "start" });
      if (!docked()) panel.classList.remove("on");
    });
  });
  /* docked by default; the choice is remembered. Narrow screens always float over the page. */
  var DK = "ec-launch-todo-dock", root = document.documentElement, dkBtn = panel.querySelector(".dk"), wrap = null, frame = null;
  var pinned = true; try { pinned = localStorage.getItem(DK) !== "0"; } catch (e) {}
  function docked() { return pinned && innerWidth >= 1100; }
  function apply() {
    var on = docked();
    root.style.setProperty("--tdw", Math.min(460, Math.round(innerWidth * .3)) + "px");
    root.classList.toggle("tmp-dock", on);
    dkBtn.textContent = pinned ? "Unpin" : "Pin";
    dkBtn.hidden = innerWidth < 1100;
    if (on && !wrap) {
      wrap = document.createElement("div"); wrap.id = "tmp-dockwrap";
      frame = document.createElement("iframe"); frame.title = "The page";
      frame.src = location.pathname + location.search + location.hash;
      wrap.appendChild(frame); document.body.insertBefore(wrap, panel);
    } else if (!on && wrap) {
      try { var h = frame.contentWindow.location.hash; if (h) history.replaceState(null, "", h); } catch (e) {}
      wrap.remove(); wrap = frame = null;
    }
    if (on) {
      /* below 1280px of room, lay the page out at 1280 (a small laptop) and scale it down to fit */
      var tdw = parseInt(root.style.getPropertyValue("--tdw"), 10), avail = innerWidth - tdw, k = Math.min(1, avail / 1280);
      frame.style.width = (k < 1 ? 1280 : avail) + "px";
      frame.style.height = (innerHeight / k) + "px";
      frame.style.transformOrigin = "0 0";
      frame.style.transform = k < 1 ? "scale(" + k + ")" : "none";
      panel.classList.add("on");
    }
  }
  function setPin(v) { pinned = v; try { localStorage.setItem(DK, v ? "1" : "0"); } catch (e) {} apply(); }
  apply();
  window.addEventListener("resize", apply);
  dkBtn.addEventListener("click", function () { setPin(!pinned); if (!pinned) panel.classList.add("on"); });
  tab.addEventListener("click", function () { panel.classList.toggle("on"); if (panel.classList.contains("on")) loadComments(); });
  panel.querySelector("header .x").addEventListener("click", function () { if (pinned) setPin(false); panel.classList.remove("on"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.activeElement.tagName !== "TEXTAREA") panel.classList.remove("on"); });
  setInterval(function () { if (panel.classList.contains("on") || docked()) loadComments(); }, 8000);
  render(); loadComments();
})();
