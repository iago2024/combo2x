/* Combo 2X — landing page (interações sem dependências) */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var THEME_KEY = "combo2x-theme";

  /* ---------- Tema ---------- */
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var themeToggle = document.querySelector("[data-theme-toggle]");

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f5f5fb" : "#08080f");
    if (themeToggle) {
      var isLight = theme === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute("aria-label", isLight ? "Ativar tema escuro" : "Ativar tema claro");
      themeToggle.setAttribute("title", isLight ? "Tema claro ativo — trocar para escuro" : "Tema escuro ativo — trocar para claro");
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (error) { /* armazenamento indisponível */ }
    }
  }

  applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(root.dataset.theme === "light" ? "dark" : "light", true);
    });
  }

  /* ---------- Header com borda ao rolar ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      var first = mobileMenu.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1060 && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
    });
  }

  /* ---------- Reveal ao rolar ---------- */
  var revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- Link ativo na navegação ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[data-nav]"));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- Contagem dos números do hero ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function runCounter(el) {
    var target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    var duration = 1100;
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && !reduceMotion) {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (counter) { counterObserver.observe(counter); });
  }

  /* ---------- FAQ (acordeão) ---------- */
  var faqButtons = Array.prototype.slice.call(document.querySelectorAll(".faq__q"));
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq__item");
      var willOpen = button.getAttribute("aria-expanded") !== "true";
      faqButtons.forEach(function (other) {
        var otherItem = other.closest(".faq__item");
        if (other === button) return;
        other.setAttribute("aria-expanded", "false");
        if (otherItem) otherItem.classList.remove("is-open");
      });
      button.setAttribute("aria-expanded", String(willOpen));
      if (item) item.classList.toggle("is-open", willOpen);
    });
  });

  /* ---------- Brilho que segue o cursor nos cartões ---------- */
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer && !reduceMotion) {
    var spots = document.querySelectorAll(".spot");
    spots.forEach(function (spot) {
      spot.addEventListener("pointermove", function (event) {
        var rect = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        spot.style.setProperty("--my", (event.clientY - rect.top) + "px");
      });
    });
  }

  /* ---------- Login Plus (Base44) ---------- */
  var AUTH_STORAGE_KEY = "combo2x-plus-session";
  var AUTH_APP_ID = "69ebd0ec6769f142f5703ee2";
  var AUTH_TOKEN = "b44u_39121e730d42c3bc9bd35ae5e041ea48c26228545b163e77d4553cf04e8a2faf";
  var AUTH_TIMEOUT_MS = 10000;

  function authReject(message) {
    var error = new Error(message);
    error.authMessage = message;
    return error;
  }

  function authErrorMessage(error) {
    if (error && error.authMessage) return error.authMessage;
    return "Erro de conexão. Verifique sua internet.";
  }

  function detectLicensePlan(obj) {
    if (!obj || typeof obj !== "object") return "plus";
    var direct = String(obj.plan || obj.plano || obj.tier || "").trim().toLowerCase();
    var notes = String(obj.notes || "").trim().toLowerCase();
    if (/\b(plus|pro|vip)\b/.test(direct) || /\b(plus|pro|vip)\b/.test(notes)) return "plus";
    if (/\bfree\b/.test(direct) || /\bfree\b/.test(notes)) return "free";
    return "plus";
  }

  function authRequestLicense(login) {
    if (typeof window.fetch !== "function") {
      return Promise.reject(authReject("Erro de conexão. Verifique sua internet."));
    }
    var url = "https://app.base44.com/api/apps/" + AUTH_APP_ID + "/entities/License?q=" +
      encodeURIComponent(JSON.stringify({ login: login }));
    var controller = typeof window.AbortController === "function" ? new window.AbortController() : null;
    var timedOut = false;
    var timer = null;
    var options = {
      method: "GET",
      headers: {
        "Authorization": "Bearer " + AUTH_TOKEN,
        "Accept": "application/json"
      },
      cache: "no-store"
    };
    if (controller) {
      options.signal = controller.signal;
      timer = window.setTimeout(function () {
        timedOut = true;
        controller.abort();
      }, AUTH_TIMEOUT_MS);
    }
    return window.fetch(url, options).then(function (response) {
      if (timer) window.clearTimeout(timer);
      return response.text().then(function (text) {
        return { status: response.status, text: text };
      }, function () {
        throw authReject("Erro de conexão. Verifique sua internet.");
      });
    }, function (error) {
      if (timer) window.clearTimeout(timer);
      if (timedOut || (error && error.name === "AbortError")) {
        throw authReject("Tempo limite de conexão com o servidor excedido.");
      }
      throw authReject("Erro de conexão. Verifique sua internet.");
    });
  }

  function authenticateLicense(login, password) {
    return authRequestLicense(login).then(function (response) {
      if (response.status >= 500) throw authReject("Servidor indisponível (HTTP " + response.status + ").");
      if (response.status < 200 || response.status >= 300) throw authReject("Falha na resposta do servidor (HTTP " + response.status + ").");
      var raw = response.text == null ? "" : String(response.text).trim();
      if (!raw || raw === "[]") throw authReject("Usuário não encontrado.");
      var data;
      try {
        data = JSON.parse(raw);
      } catch (error) {
        throw authReject("Erro ao processar resposta do servidor.");
      }
      var obj;
      if (Array.isArray(data)) {
        if (!data.length) throw authReject("Usuário não encontrado.");
        obj = data[0];
      } else if (data && typeof data === "object") {
        obj = data;
      } else {
        throw authReject("Usuário não encontrado.");
      }
      obj = obj || {};
      var dbId = String(obj.id || "").trim();
      var dbPass = String(obj.password || "").trim();
      var status = String(obj.status || "").trim().toLowerCase();
      var plan = detectLicensePlan(obj);
      if (!dbId) throw authReject("Erro crítico ao ler ID.");
      if (!dbPass) throw authReject("A API não retornou a senha. Verifique sua conexão.");
      if (dbPass !== password) throw authReject("Senha incorreta.");
      if (status === "banned") throw authReject("Conta banida!");
      if (status === "expired") throw authReject("Licença expirada!");
      if (status !== "active" && status !== "ativo") throw authReject("Conta inativa. Status: " + status);
      if (plan !== "plus") throw authReject("Esta conta é do plano Free. O login do site é exclusivo para assinantes Plus — baixe o Free sem login.");
      var expires = String(obj.expiration_date || "").trim() || "never";
      return { login: login, expires: expires, plan: "plus" };
    });
  }

  var authDialog = document.querySelector("[data-auth-dialog]");
  var authSession = null;
  var authLastFocus = null;
  var authPendingDownload = false;
  var authBusy = false;

  function readAuthSession() {
    try {
      var raw = window.sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      if (typeof parsed.login !== "string" || !parsed.login.trim()) return null;
      if (parsed.plan !== "plus") return null;
      return { login: parsed.login.trim(), expires: String(parsed.expires || "never"), plan: "plus", at: Number(parsed.at) || 0 };
    } catch (error) {
      return null;
    }
  }

  function writeAuthSession(session) {
    try { window.sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session)); } catch (error) { /* armazenamento indisponível */ }
  }

  function clearAuthSession() {
    try { window.sessionStorage.removeItem(AUTH_STORAGE_KEY); } catch (error) { /* armazenamento indisponível */ }
  }

  function formatAuthExpires(value) {
    var raw = String(value || "").trim();
    if (!raw || raw.toLowerCase() === "never") return "Sem expiração";
    var date = new Date(raw);
    if (isNaN(date.getTime())) return raw;
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) {
      var day = ("0" + date.getUTCDate()).slice(-2);
      var month = ("0" + (date.getUTCMonth() + 1)).slice(-2);
      return day + "/" + month + "/" + date.getUTCFullYear();
    }
    return date.toLocaleDateString("pt-BR");
  }

  if (authDialog) {
    var authCard = authDialog.querySelector(".auth__card");
    var authLoginView = authDialog.querySelector('[data-auth-view="login"]');
    var authAccountView = authDialog.querySelector('[data-auth-view="account"]');
    var authForm = authDialog.querySelector("[data-auth-form]");
    var authLoginInput = authDialog.querySelector("#auth-login");
    var authPasswordInput = authDialog.querySelector("#auth-password");
    var authPeekBtn = authDialog.querySelector("[data-auth-peek]");
    var authErrorEl = authDialog.querySelector("[data-auth-error]");
    var authNoticeEl = authDialog.querySelector("[data-auth-notice]");
    var authSuccessEl = authDialog.querySelector("[data-auth-success]");
    var authSubmitBtn = authDialog.querySelector("[data-auth-submit]");
    var authSubmitLabel = authDialog.querySelector("[data-auth-submit-label]");
    var authLogoutBtn = authDialog.querySelector("[data-auth-logout]");

    var setAuthLabels = function () {
      var logged = Boolean(authSession);
      var labels = document.querySelectorAll("[data-auth-label]");
      labels.forEach(function (el) {
        var text = logged ? el.getAttribute("data-label-on") : el.getAttribute("data-label-off");
        if (text) el.textContent = text;
      });
      var openers = document.querySelectorAll(".site-header [data-auth-open]");
      openers.forEach(function (btn) {
        btn.setAttribute("aria-label", logged ? "Minha conta Plus" : "Entrar na conta Plus");
      });
    };

    var showAuthView = function (view) {
      if (authLoginView) authLoginView.hidden = view !== "login";
      if (authAccountView) authAccountView.hidden = view !== "account";
      if (authCard) {
        authCard.setAttribute("aria-labelledby", view === "account" ? "auth-title-account" : "auth-title");
        authCard.setAttribute("aria-describedby", view === "account" ? "auth-desc-account" : "auth-desc");
      }
    };

    var renderAuthAccount = function (session) {
      if (!session) return;
      var loginEls = authDialog.querySelectorAll("[data-auth-login]");
      loginEls.forEach(function (el) { el.textContent = session.login; });
      var expiresEl = authDialog.querySelector("[data-auth-expires]");
      if (expiresEl) expiresEl.textContent = formatAuthExpires(session.expires);
    };

    var setAuthError = function (message) {
      if (!authErrorEl) return;
      authErrorEl.textContent = message || "";
      authErrorEl.hidden = !message;
    };

    var setAuthNotice = function (message) {
      if (!authNoticeEl) return;
      authNoticeEl.textContent = message || "";
      authNoticeEl.hidden = !message;
    };

    var setAuthSuccess = function (message) {
      if (!authSuccessEl) return;
      authSuccessEl.textContent = message || "";
      authSuccessEl.hidden = !message;
    };

    var markInvalid = function (input, invalid) {
      if (!input) return;
      if (invalid) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    };

    var setAuthBusy = function (busy) {
      authBusy = busy;
      if (authSubmitBtn) {
        authSubmitBtn.disabled = busy;
        authSubmitBtn.classList.toggle("is-loading", busy);
        authSubmitBtn.setAttribute("aria-busy", String(busy));
      }
      if (authSubmitLabel) authSubmitLabel.textContent = busy ? "Entrando..." : "Entrar";
    };

    var openAuth = function (options) {
      options = options || {};
      if (menuToggle && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
      if (authDialog.hidden) authLastFocus = document.activeElement;
      setAuthError("");
      setAuthSuccess("");
      if (authSession) {
        renderAuthAccount(authSession);
        showAuthView("account");
        setAuthNotice(options.notice || "");
      } else {
        showAuthView("login");
        setAuthNotice(options.notice || "");
      }
      authDialog.hidden = false;
      document.body.classList.add("auth-open");
      window.setTimeout(function () {
        if (authDialog.hidden) return;
        if (authSession) {
          var downloadBtn = authAccountView ? authAccountView.querySelector("[data-download]") : null;
          if (downloadBtn) downloadBtn.focus({ preventScroll: true });
          else if (authCard) authCard.focus({ preventScroll: true });
        } else if (authLoginInput) {
          authLoginInput.focus({ preventScroll: true });
        } else if (authCard) {
          authCard.focus({ preventScroll: true });
        }
      }, 30);
    };

    var closeAuth = function () {
      if (authDialog.hidden) return;
      authDialog.hidden = true;
      document.body.classList.remove("auth-open");
      if (authLastFocus && typeof authLastFocus.focus === "function") {
        try { authLastFocus.focus({ preventScroll: true }); } catch (error) { authLastFocus.focus(); }
      }
      authLastFocus = null;
    };

    var getAuthFocusable = function () {
      var nodes = authDialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      return Array.prototype.filter.call(nodes, function (el) {
        return !el.closest("[hidden]") && el.getClientRects().length > 0;
      });
    };

    var handleAuthSubmit = function (event) {
      event.preventDefault();
      if (authBusy) return;
      var login = authLoginInput ? authLoginInput.value.trim() : "";
      var password = authPasswordInput ? authPasswordInput.value : "";
      setAuthError("");
      setAuthNotice("");
      markInvalid(authLoginInput, false);
      markInvalid(authPasswordInput, false);
      if (!login) {
        markInvalid(authLoginInput, true);
        setAuthError("Digite o usuário.");
        if (authLoginInput) authLoginInput.focus();
        return;
      }
      if (!password) {
        markInvalid(authPasswordInput, true);
        setAuthError("Digite a senha.");
        if (authPasswordInput) authPasswordInput.focus();
        return;
      }
      if (password.length < 3) {
        markInvalid(authPasswordInput, true);
        setAuthError("Senha muito curta ou inválida.");
        if (authPasswordInput) authPasswordInput.focus();
        return;
      }
      setAuthBusy(true);
      authenticateLicense(login, password).then(function (result) {
        var session = { login: result.login, expires: result.expires, plan: "plus", at: Date.now() };
        authSession = session;
        writeAuthSession(session);
        setAuthBusy(false);
        if (authPasswordInput) authPasswordInput.value = "";
        setAuthLabels();
        renderAuthAccount(session);
        showAuthView("account");
        var message = "Login confirmado! Escolha abaixo a versão Plus para Windows ou Linux.";
        authPendingDownload = false;
        setAuthNotice("");
        setAuthSuccess(message);
        var downloadBtn = authAccountView ? authAccountView.querySelector("[data-download]") : null;
        if (downloadBtn) downloadBtn.focus();
      }).catch(function (error) {
        setAuthBusy(false);
        setAuthError(authErrorMessage(error));
        if (authPasswordInput) authPasswordInput.focus();
      });
    };

    var handleAuthLogout = function () {
      var lastLogin = authSession ? authSession.login : (authLoginInput ? authLoginInput.value.trim() : "");
      clearAuthSession();
      authSession = null;
      authPendingDownload = false;
      if (authPasswordInput) authPasswordInput.value = "";
      if (authLoginInput) authLoginInput.value = lastLogin;
      setAuthError("");
      setAuthSuccess("");
      setAuthBusy(false);
      setAuthLabels();
      showAuthView("login");
      setAuthNotice("Você saiu da conta. Entre novamente para baixar o exe do Plus.");
      if (authLoginInput) authLoginInput.focus();
    };

    authSession = readAuthSession();
    setAuthLabels();
    if (authSession) renderAuthAccount(authSession);
    showAuthView(authSession ? "account" : "login");

    if (authForm) authForm.addEventListener("submit", handleAuthSubmit);
    if (authLogoutBtn) authLogoutBtn.addEventListener("click", handleAuthLogout);

    if (authPeekBtn && authPasswordInput) {
      authPeekBtn.addEventListener("click", function () {
        var show = authPasswordInput.type === "password";
        authPasswordInput.type = show ? "text" : "password";
        authPeekBtn.setAttribute("aria-pressed", String(show));
        authPeekBtn.setAttribute("aria-label", show ? "Ocultar senha" : "Mostrar senha");
      });
    }

    [authLoginInput, authPasswordInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener("input", function () {
        markInvalid(input, false);
        if (authErrorEl && !authErrorEl.hidden) setAuthError("");
      });
    });

    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var opener = target.closest("[data-auth-open]");
      if (opener) {
        event.preventDefault();
        authPendingDownload = false;
        openAuth();
        return;
      }
      if (!authDialog.hidden && target.closest("[data-auth-close]")) {
        closeAuth();
        return;
      }
      var plusLink = target.closest('a[data-download="plus"], a[data-download="linux_x64"], a[data-download="linux_arm64"]');
      if (plusLink && !authSession) {
        event.preventDefault();
        authPendingDownload = true;
        openAuth({ notice: "Entre na sua conta Plus para liberar os downloads do Plus (Windows e Linux)." });
      }
    });

    authDialog.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusables = getAuthFocusable();
      if (!focusables.length) {
        event.preventDefault();
        if (authCard) authCard.focus();
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      var active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !authDialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !authDialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !authDialog.hidden) {
        event.preventDefault();
        closeAuth();
      }
    });
  }

  /* ---------- Versão publicada e downloads (versao.json) ---------- */
  var versionEls = document.querySelectorAll("[data-version]");
  var downloadEls = document.querySelectorAll("[data-download]");
  var sizeEls = document.querySelectorAll("[data-size]");
  var notesEls = document.querySelectorAll("[data-version-notes]");

  function formatFileSize(bytes) {
    var value = Number(bytes);
    if (!value || isNaN(value) || value <= 0) return "";
    var mb = value / (1024 * 1024);
    return (mb >= 100 ? mb.toFixed(0) : mb.toFixed(1)).replace(".", ",") + " MB";
  }

  function pickManifestBlock(manifest, edition) {
    var key = edition && edition !== "current" ? edition : "";
    if (key && manifest.downloads && manifest.downloads[key]) {
      var entry = manifest.downloads[key];
      return { block: entry, version: entry.version || manifest.version || "" };
    }
    return { block: manifest, version: manifest.version || "" };
  }

  function applyManifest(manifest, manifestUrl) {
    if (!manifest || typeof manifest !== "object") return;

    versionEls.forEach(function (el) {
      var picked = pickManifestBlock(manifest, el.getAttribute("data-version"));
      if (picked.version) el.textContent = String(picked.version);
    });

    sizeEls.forEach(function (el) {
      var picked = pickManifestBlock(manifest, el.getAttribute("data-size"));
      var label = formatFileSize(picked.block.size);
      if (label) el.textContent = label;
    });

    downloadEls.forEach(function (el) {
      var picked = pickManifestBlock(manifest, el.getAttribute("data-download"));
      var url = picked.block && picked.block.url;
      if (!url) return;
      try {
        var resolved = new URL(String(url), manifestUrl).href;
        el.setAttribute("href", resolved);
        var name = decodeURIComponent(resolved.split("?")[0].split("/").pop() || "");
        if (name) el.setAttribute("download", name);
        var label = "Baixar Combo2X " + (picked.version ? "v" + picked.version : "atualizado");
        var size = formatFileSize(picked.block.size);
        el.setAttribute("title", label + (size ? " · " + size : ""));
      } catch (error) { /* mantém o link de fallback */ }
    });

    notesEls.forEach(function (el) {
      var picked = pickManifestBlock(manifest, el.getAttribute("data-version-notes"));
      var notes = manifest.notes || picked.block.notes;
      if (notes) el.textContent = String(notes);
    });
  }

  function loadVersionManifest() {
    if (!versionEls.length && !downloadEls.length && !sizeEls.length && !notesEls.length) return;
    if (typeof window.fetch !== "function") return;
    var manifestUrl;
    try {
      manifestUrl = new URL("versao.json", window.location.href).href;
    } catch (error) { return; }
    var requestUrl = manifestUrl + (manifestUrl.indexOf("?") >= 0 ? "&" : "?") + "t=" + Date.now();
    window.fetch(requestUrl, { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (manifest) { applyManifest(manifest, manifestUrl); })
      .catch(function () { /* file:// ou offline: mantém os dados v2.5.4 do HTML */ });
  }

  loadVersionManifest();

  /* ---------- Ano no rodapé ---------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
