/* 2027 Stay 戰鬥陀螺雙城爭霸賽 signup.
   Field IDs and option text are taken from the live Google Form
   FB_PUBLIC_LOAD_DATA_ / data-answer-value (viewform).
   Submissions POST to that form's formResponse. Nothing else is stored. */
(function (factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  if (typeof document !== "undefined") {
    window.StaySignup = api;
    document.addEventListener("DOMContentLoaded", function () {
      api.mount(document);
    });
  }
})(function () {
  const FORM_ACTION =
    "https://docs.google.com/forms/d/e/1FAIpQLScSh0KgIC6GEKhUUgnWL_rxKDvFbW1CngDpuYLqrE5xm6dFmg/formResponse";

  const FIELDS = {
    sessions: "entry.1751303409",
    party: "entry.1117640680",
    competitors: "entry.1366922517",
    names: "entry.1357118426",
    contact: "entry.1109389202",
    phone: "entry.1954806199",
    confirm: "entry.877086558",
    refund: "entry.1659494226",
    line: "entry.924523986",
    question: "entry.443565211",
  };

  const SESSIONS = [
    "📅 台北賽區｜8場資格賽・第一場｜01/06（三）",
    "📅 台北賽區｜8場資格賽・第二場｜01/13（三）",
    "📅 台北賽區｜8場資格賽・第三場｜01/20（三）",
    "📅 台北賽區｜8場資格賽・第四場｜01/27（三）",
    "📅 台北賽區｜8場資格賽・第五場｜02/17（三）",
    "📅 台北賽區｜8場資格賽・第六場｜02/24（三）",
    "📅 台北賽區｜8場資格賽・第七場｜03/03（三）",
    "📅 台北賽區｜8場資格賽・第八場｜03/10（三）",
    "📅 桃園賽區｜8場資格賽・第一場｜01/08（五）",
    "📅 桃園賽區｜8場資格賽・第二場｜01/15（五）",
    "📅 桃園賽區｜8場資格賽・第三場｜01/29（五）",
    "📅 桃園賽區｜8場資格賽・第四場｜02/12（五）",
    "📅 桃園賽區｜8場資格賽・第五場｜02/19（五）",
    "📅 桃園賽區｜8場資格賽・第六場｜02/26（五）",
    "📅 桃園賽區｜8場資格賽・第七場｜03/05（五）",
    "📅 桃園賽區｜8場資格賽・第八場｜03/12（五）",
  ];

  const CONFIRMATIONS = [
    "我已閱讀並同意比賽規則",
    "我了解需攜帶3顆不重複零件的官方正版陀螺。",
    "我了解禁止使用盜版陀螺",
    "我同意尊重裁判當下判決與活動規範",
    "我了解活動期間需自行保管個人財物",
  ];

  const REFUND_VALUE = "好的,我知道了,謝謝";
  const LINE_VALUE = "我會主動聯絡,謝謝";

  /* Published Google Sheet CSV for the 「名額」 tab. Leave empty until the URL is known. */
  const CAPACITY_CSV_URL = "";
  /* Google Apps Script web app for 匯款回報. */
  const REMITTANCE_REPORT_URL = "https://script.google.com/macros/s/AKfycbx6ynWgrk5roO1_-NYEQ6xhsj9e6Lj37Yx9AfzifOfSODI4RntjRIcnqwIEl9Wmmy-B/exec";

  const SESSION_KEYS = {
    "📅 台北賽區｜8場資格賽・第一場｜01/06（三）": "TPE-0106",
    "📅 台北賽區｜8場資格賽・第二場｜01/13（三）": "TPE-0113",
    "📅 台北賽區｜8場資格賽・第三場｜01/20（三）": "TPE-0120",
    "📅 台北賽區｜8場資格賽・第四場｜01/27（三）": "TPE-0127",
    "📅 台北賽區｜8場資格賽・第五場｜02/17（三）": "TPE-0217",
    "📅 台北賽區｜8場資格賽・第六場｜02/24（三）": "TPE-0224",
    "📅 台北賽區｜8場資格賽・第七場｜03/03（三）": "TPE-0303",
    "📅 台北賽區｜8場資格賽・第八場｜03/10（三）": "TPE-0310",
    "📅 桃園賽區｜8場資格賽・第一場｜01/08（五）": "TYN-0108",
    "📅 桃園賽區｜8場資格賽・第二場｜01/15（五）": "TYN-0115",
    "📅 桃園賽區｜8場資格賽・第三場｜01/29（五）": "TYN-0129",
    "📅 桃園賽區｜8場資格賽・第四場｜02/12（五）": "TYN-0212",
    "📅 桃園賽區｜8場資格賽・第五場｜02/19（五）": "TYN-0219",
    "📅 桃園賽區｜8場資格賽・第六場｜02/26（五）": "TYN-0226",
    "📅 桃園賽區｜8場資格賽・第七場｜03/05（五）": "TYN-0305",
    "📅 桃園賽區｜8場資格賽・第八場｜03/12（五）": "TYN-0312",
  };

  const EXAMPLES = [
    { adults: 1, kids: 1, infants: 0, competitors: 1, label: "1大1小・1人參賽" },
    { adults: 1, kids: 1, infants: 0, competitors: 2, label: "1大1小・2人參賽" },
    { adults: 2, kids: 1, infants: 0, competitors: 1, label: "2大1小・1人參賽" },
    { adults: 2, kids: 1, infants: 0, competitors: 2, label: "2大1小・2人參賽" },
    { adults: 3, kids: 1, infants: 0, competitors: 3, label: "3大1小・3人參賽" },
  ];

  function calcFee(adults, kids, competitors, infants) {
    return 499 * competitors + 359 * (adults + kids - competitors) + 150 * infants;
  }

  function partyString(adults, kids, infants) {
    if (infants > 0) return adults + "+" + kids + "+" + infants;
    return adults + "+" + kids;
  }

  function countNames(text) {
    const normalized = String(text || "").replace(/\r\n|\r|\n/g, "、");
    if (!normalized.trim()) return 0;
    return normalized
      .split(/[,，、]+/)
      .map(function (part) { return part.trim(); })
      .filter(Boolean).length;
  }

  function normalizeNames(text) {
    return String(text || "")
      .replace(/\r\n|\r|\n/g, "、")
      .replace(/(?:、){2,}/g, "、")
      .trim();
  }

  function isTaiwanPhone(raw) {
    const s = String(raw || "").trim().replace(/[\s\-().]/g, "");
    if (!s) return false;
    if (/^09\d{8}$/.test(s)) return true;
    if (/^(\+886|886)9\d{8}$/.test(s)) return true;
    if (/^0[2-8]\d{7,8}$/.test(s)) return true;
    if (/^(\+886|886)[2-8]\d{7,8}$/.test(s)) return true;
    return false;
  }

  function formatTWD(amount) {
    return amount.toLocaleString("zh-TW") + "元";
  }

  function sessionMeta(value) {
    const match = value.match(/・(第.+?場)｜(\d{2}\/\d{2}（.+）)$/);
    if (!match) return { round: "", date: value };
    return { round: match[1], date: match[2] };
  }

  function sessionKey(value) {
    if (SESSION_KEYS[value]) return SESSION_KEYS[value];
    const found = String(value || "").match(/(\d{2})\/(\d{2})/);
    if (!found) return "";
    const prefix = value.indexOf("桃園") !== -1 ? "TYN" : value.indexOf("台北") !== -1 ? "TPE" : "";
    return prefix ? prefix + "-" + found[1] + found[2] : "";
  }

  function pad2(part) {
    const text = String(part);
    return text.length === 1 ? "0" + text : text;
  }

  function normalizeMmdd(value) {
    const text = String(value || "").trim();
    const iso = text.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);
    if (iso) return pad2(iso[2]) + "/" + pad2(iso[3]);
    const md = text.match(/(\d{1,2})\s*[\/\-月.]\s*(\d{1,2})/);
    if (md) return pad2(md[1]) + "/" + pad2(md[2]);
    return "";
  }

  function splitCsvLine(line) {
    const out = [];
    let cur = "";
    let quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (quoted && line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          quoted = !quoted;
        }
      } else if (ch === "," && !quoted) {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  }

  function parseCapacityCsv(text) {
    const lines = String(text || "").replace(/^\uFEFF/, "").trim().split(/\r?\n/).filter(function (line) {
      return line.trim();
    });
    if (lines.length < 2) return [];
    const headers = splitCsvLine(lines[0]).map(function (header) { return header.trim(); });
    return lines.slice(1).map(function (line) {
      const cols = splitCsvLine(line);
      const row = {};
      headers.forEach(function (header, index) {
        row[header] = (cols[index] || "").trim();
      });
      return row;
    });
  }

  function sameCity(sessionValue, row) {
    const city = String(row["城市"] || "").trim();
    if (sessionValue.indexOf("台北") !== -1) return city.indexOf("台北") !== -1 || /^tpe/i.test(city);
    if (sessionValue.indexOf("桃園") !== -1) return city.indexOf("桃園") !== -1 || /^tyn/i.test(city);
    return false;
  }

  function remainingFor(rows, sessionValue) {
    if (!rows || !sessionValue) return null;
    const key = sessionKey(sessionValue);
    let row = null;
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i].key || "").trim() === key) {
        row = rows[i];
        break;
      }
    }
    if (!row) {
      const mmdd = normalizeMmdd((String(sessionValue).match(/\d{2}\/\d{2}/) || [""])[0]);
      for (let i = 0; i < rows.length; i++) {
        if (mmdd && sameCity(sessionValue, rows[i]) && normalizeMmdd(rows[i]["日期"]) === mmdd) {
          row = rows[i];
          break;
        }
      }
    }
    if (!row || row["剩餘名額"] === undefined || String(row["剩餘名額"]).trim() === "") return null;
    const count = Number(String(row["剩餘名額"]).replace(/,/g, ""));
    return Number.isFinite(count) ? count : null;
  }

  function capacityBlock(rows, sessionValue, competitors) {
    if (!rows) return null;
    const left = remainingFor(rows, sessionValue);
    if (left === null || competitors <= left) return null;
    return { left: left, competitors: competitors };
  }

  function capacityMessage(block) {
    if (!block) return "";
    if (block.left <= 0) return "此場次已額滿，請改選其他場次。";
    return "此場次剩下 " + block.left + " 位，您填的參賽人數是 " + block.competitors + " 位，已超過剩餘名額。";
  }

  function fetchCapacity() {
    const url = String(CAPACITY_CSV_URL || "").trim();
    if (!url) {
      console.warn("名額表網址未設定，場次不顯示剩餘名額。");
      return Promise.resolve(null);
    }
    const bust = (url.indexOf("?") === -1 ? "?" : "&") + "t=" + Date.now();
    return fetch(url + bust, { cache: "no-store" }).then(function (response) {
      if (!response.ok) throw new Error("名額表讀取失敗 " + response.status);
      return response.text();
    }).then(parseCapacityCsv).catch(function (error) {
      console.error("名額表無法讀取，不限制報名。", error);
      return null;
    });
  }

  function applyCapacity(root, rows) {
    const cards = root.querySelectorAll("#session-list .date-card");
    Array.prototype.forEach.call(cards, function (label) {
      const input = label.querySelector('input[name="session"]');
      let seat = label.querySelector(".seat-left");
      if (!seat) {
        seat = document.createElement("span");
        seat.className = "seat-left";
        label.querySelector(".session-body").appendChild(seat);
      }
      if (!rows) {
        input.disabled = false;
        label.classList.remove("is-full");
        seat.textContent = "";
        return;
      }
      const left = remainingFor(rows, input.value);
      if (left !== null && left <= 0) {
        if (input.checked) input.checked = false;
        input.disabled = true;
        label.classList.add("is-full");
        seat.textContent = "額滿";
      } else if (left !== null) {
        input.disabled = false;
        label.classList.remove("is-full");
        seat.textContent = "剩 " + left + " 位";
      } else {
        input.disabled = false;
        label.classList.remove("is-full");
        seat.textContent = "";
      }
    });
    if (rows && !root.querySelector('input[name="session"]:checked')) {
      const details = root.querySelector("#signup-details");
      if (details) details.hidden = true;
    }
  }

  function validate(state) {
    const errors = [];
    if (!state.sessions.length) {
      errors.push({ field: "sessions", message: "請至少選擇一個場次。" });
    }
    ["adults", "kids", "infants", "competitors"].forEach(function (key) {
      if (!Number.isInteger(state[key]) || state[key] < 0) {
        errors.push({ field: key, message: "人數請填 0 以上的整數。" });
      }
    });
    if (state.kids < 1) {
      errors.push({
        field: "kids",
        message: "每組報名至少須有一位小孩同行，不開放純成人組合報名。",
      });
    }
    if (state.competitors > state.adults + state.kids) {
      errors.push({
        field: "competitors",
        message: "參賽人數不可超過大人＋小孩的人數。",
      });
    }
    if (!String(state.contact || "").trim()) {
      errors.push({ field: "contact", message: "請填寫聯絡人姓名。" });
    }
    if (!isTaiwanPhone(state.phone)) {
      errors.push({
        field: "phone",
        message: "請輸入有效的台灣電話號碼，例如 0912345678 或 02-23456789。",
      });
    }
    const missing = CONFIRMATIONS.filter(function (item) {
      return state.confirmations.indexOf(item) === -1;
    });
    if (missing.length) {
      errors.push({ field: "confirm", message: "請勾選全部活動確認事項。" });
    }
    if (!state.refund) {
      errors.push({
        field: "refund",
        message: "請勾選「" + REFUND_VALUE + "」，確認已知悉無法退費與取消方式。",
      });
    }
    if (!state.line) {
      errors.push({
        field: "line",
        message: "請勾選「" + LINE_VALUE + "」，並加入官方 LINE。",
      });
    }
    const nameCount = countNames(state.names);
    return {
      ok: errors.length === 0,
      errors: errors,
      nameMismatch: nameCount !== state.competitors,
      nameCount: nameCount,
    };
  }

  function buildFields(state) {
    const pairs = [];
    function push(name, value) {
      pairs.push([name, value]);
    }
    SESSIONS.forEach(function (value) {
      if (state.sessions.indexOf(value) !== -1) push(FIELDS.sessions, value);
    });
    push(FIELDS.sessions + "_sentinel", "");
    push(FIELDS.party, partyString(state.adults, state.kids, state.infants));
    push(FIELDS.competitors, String(state.competitors));
    const names = normalizeNames(state.names);
    if (names) push(FIELDS.names, names);
    push(FIELDS.contact, String(state.contact || "").trim());
    push(FIELDS.phone, String(state.phone || "").trim());
    CONFIRMATIONS.forEach(function (value) {
      if (state.confirmations.indexOf(value) !== -1) push(FIELDS.confirm, value);
    });
    push(FIELDS.confirm + "_sentinel", "");
    if (state.refund) {
      push(FIELDS.refund, REFUND_VALUE);
      push(FIELDS.refund + "_sentinel", "");
    }
    if (state.line) {
      push(FIELDS.line, LINE_VALUE);
      push(FIELDS.line + "_sentinel", "");
    }
    const question = String(state.question || "").trim();
    if (question) push(FIELDS.question, question);
    const fbzx = state.fbzx || String(Math.floor(Math.random() * 9e15 + 1e15));
    push("fvv", "1");
    push("pageHistory", "0");
    push("fbzx", fbzx);
    push("partialResponse", '[null,null,"' + fbzx + '"]');
    push("submissionTimestamp", "-1");
    return pairs;
  }

  function submitToGoogle(pairs) {
    return new Promise(function (resolve) {
      const iframe = document.getElementById("gform-target");
      let settled = false;
      function finish() {
        if (settled) return;
        settled = true;
        iframe.onload = null;
        if (form.parentNode) form.parentNode.removeChild(form);
        resolve();
      }
      const form = document.createElement("form");
      form.method = "POST";
      form.action = FORM_ACTION;
      form.target = "gform-target";
      form.acceptCharset = "UTF-8";
      form.enctype = "application/x-www-form-urlencoded";
      pairs.forEach(function (pair) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = pair[0];
        input.value = pair[1];
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
      iframe.onload = finish;
      setTimeout(finish, 1600);
    });
  }

  function readCount(root, id) {
    const input = root.querySelector("#" + id);
    const n = Math.floor(Number(input.value));
    const clamped = Number.isFinite(n) ? Math.min(20, Math.max(0, n)) : 0;
    input.value = String(clamped);
    return clamped;
  }

  function collectState(root) {
    return {
      sessions: Array.prototype.map.call(
        root.querySelectorAll('input[name="session"]:checked'),
        function (el) { return el.value; }
      ),
      adults: readCount(root, "adults"),
      kids: readCount(root, "kids"),
      infants: readCount(root, "infants"),
      competitors: readCount(root, "competitors"),
      names: root.querySelector("#names").value,
      contact: root.querySelector("#contact").value,
      phone: root.querySelector("#phone").value,
      question: root.querySelector("#question").value,
      confirmations: Array.prototype.map.call(
        root.querySelectorAll('input[name="confirm"]:checked'),
        function (el) { return el.value; }
      ),
      refund: root.querySelector("#refund").checked,
      line: root.querySelector("#line").checked,
    };
  }

  function sessionsForCity(city) {
    if (city === "taipei") {
      return SESSIONS.filter(function (value) { return value.indexOf("台北") !== -1; });
    }
    if (city === "taoyuan") {
      return SESSIONS.filter(function (value) { return value.indexOf("桃園") !== -1; });
    }
    return SESSIONS.slice();
  }

  function mount(doc) {
    const root = doc;
    if (!root.querySelector("#signup-form")) return;
    renderSessions(root);
    renderConfirmations(root);
    renderExamples(root);

    const form = root.querySelector("#signup-form");
    let submitting = false;
    let allowMismatch = false;

    function refresh() {
      const state = collectState(root);
      paintFee(root, state);
      paintNameHint(root, state);
      paintSessionCount(root, state);
    }

    root.addEventListener("click", function (event) {
      const step = event.target.closest("[data-step]");
      if (step) {
        const input = root.querySelector("#" + step.dataset.step);
        const next = Math.min(20, Math.max(0, Number(input.value) + Number(step.dataset.dir)));
        input.value = String(next);
        refresh();
        return;
      }
      const example = event.target.closest("[data-example]");
      if (example) {
        const sample = EXAMPLES[Number(example.dataset.example)];
        ["adults", "kids", "infants", "competitors"].forEach(function (key) {
          root.querySelector("#" + key).value = String(sample[key]);
        });
        refresh();
      }
    });

    form.addEventListener("input", refresh);
    form.addEventListener("change", function (event) {
      refresh();
      if (!event.target || event.target.name !== "session") return;
      const details = root.querySelector("#signup-details");
      const wasHidden = details && details.hidden;
      if (details) details.hidden = false;
      const picked = root.querySelector("#picked-session");
      if (picked) {
        const meta = sessionMeta(event.target.value);
        picked.textContent = meta.date + "　" + meta.round;
      }
      if (wasHidden && details) details.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submitting) return;
      const state = collectState(root);
      const result = validate(state);
      showErrors(root, result.errors);
      if (!result.ok) {
        const summary = root.querySelector("#form-errors");
        summary.hidden = false;
        summary.focus();
        return;
      }
      if (result.nameMismatch && !allowMismatch) {
        openNameWarn(root, result.nameCount, state.competitors);
        return;
      }
      allowMismatch = false;
      submitting = true;
      const button = root.querySelector("#submit-btn");
      button.disabled = true;
      button.textContent = "確認名額…";
      fetchCapacity().then(function (rows) {
        applyCapacity(root, rows);
        const block = state.sessions.length ? capacityBlock(rows, state.sessions[0], state.competitors) : null;
        if (block) {
          submitting = false;
          button.disabled = false;
          button.textContent = "送出報名";
          showErrors(root, [{ field: "sessions", message: capacityMessage(block) }]);
          const summary = root.querySelector("#form-errors");
          if (summary) {
            summary.hidden = false;
            summary.focus();
          }
          return;
        }
        button.textContent = "送出中…";
        return api.submitToGoogle(buildFields(state)).then(function () {
          submitting = false;
          button.disabled = false;
          button.textContent = "送出報名";
          showSuccess(root, state);
        });
      });
    });

    const warn = root.querySelector("#name-warn");
    warn.querySelector("[data-warn='back']").addEventListener("click", function () {
      warn.close();
      root.querySelector("#names").focus();
    });
    warn.querySelector("[data-warn='go']").addEventListener("click", function () {
      warn.close();
      allowMismatch = true;
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
    });

    root.querySelectorAll("[data-scroll]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        const target = root.querySelector(el.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    root.querySelector("#success-back").addEventListener("click", function () {
      root.querySelector("#success").hidden = true;
      root.querySelector("#page").hidden = false;
      root.querySelector("#dock").hidden = false;
      root.querySelector("#signup").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    root.querySelectorAll("[data-copy], #copy-amount").forEach(function (button) {
      const label = button.dataset.label || button.textContent;
      button.addEventListener("click", function () {
        const value = button.id === "copy-amount" ? (button.dataset.amount || "") : (button.dataset.copy || "");
        if (!value) return;
        const done = function () {
          button.textContent = "已複製";
          setTimeout(function () { button.textContent = label; }, 1600);
        };
        const fallbackCopy = function (text) {
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.left = "-9999px";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value).then(done).catch(function () {
            fallbackCopy(value);
            done();
          });
        } else {
          fallbackCopy(value);
          done();
        }
      });
    });

    refresh();
    bindRemittance(root);
    fetchCapacity().then(function (rows) {
      applyCapacity(root, rows);
    });
  }

  function renderSessions(root) {
    const list = root.querySelector("#session-list");
    if (!list) return;
    const city = root.body && root.body.dataset.city;
    sessionsForCity(city).forEach(function (value) {
      const meta = sessionMeta(value);
      const label = document.createElement("label");
      label.className = "date-card";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "session";
      input.value = value;
      input.setAttribute("aria-label", value);
      const body = document.createElement("span");
      body.className = "session-body";
      const top = document.createElement("span");
      top.className = "session-top";
      const date = document.createElement("span");
      date.className = "session-date";
      date.textContent = meta.date;
      const round = document.createElement("span");
      round.className = "session-round";
      round.textContent = meta.round;
      const seat = document.createElement("span");
      seat.className = "seat-left";
      top.append(date, round);
      const exact = document.createElement("span");
      exact.className = "session-exact";
      exact.textContent = value;
      body.append(top, seat, exact);
      label.append(input, body);
      list.appendChild(label);
    });
  }

  function renderConfirmations(root) {
    const list = root.querySelector("#confirm-list");
    CONFIRMATIONS.forEach(function (value) {
      const label = document.createElement("label");
      label.className = "check";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "confirm";
      input.value = value;
      const text = document.createElement("span");
      text.textContent = value;
      label.append(input, text);
      list.appendChild(label);
    });
  }

  function renderExamples(root) {
    const box = root.querySelector("#examples");
    EXAMPLES.forEach(function (sample, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip";
      button.dataset.example = String(index);
      button.textContent = sample.label;
      box.appendChild(button);
    });
  }

  function paintFee(root, state) {
    const partyEl = root.querySelector("#party-string");
    if (partyEl) partyEl.textContent = partyString(state.adults, state.kids, state.infants);
    const companion = state.adults + state.kids - state.competitors;
    const quoteOk = state.kids >= 1 && companion >= 0;
    const total = quoteOk ? calcFee(state.adults, state.kids, state.competitors, state.infants) : null;
    const totalEl = root.querySelector("#fee-total");
    const note = root.querySelector("#fee-note");
    const lines = root.querySelector("#fee-lines");
    totalEl.textContent = total === null ? "—" : formatTWD(total);
    if (!quoteOk && state.kids < 1) {
      note.textContent = "至少要有一位小孩同行，才能試算可報名的費用。";
    } else if (!quoteOk) {
      note.textContent = "參賽人數不可超過大人＋小孩，請調整人數後再看費用。";
    } else if (state.sessions.length > 1) {
      note.textContent = "已選 " + state.sessions.length + " 場。參賽費用為每場計算（499元／人／場）。上方為單一場次預估。預估費用，以現場為準。";
    } else {
      note.textContent = "預估費用，以現場為準。";
    }
    lines.replaceChildren();
    const dock = root.querySelector("#dock-total");
    if (dock) dock.textContent = total === null ? "—" : formatTWD(total);
    if (total === null) return;
    [
      ["參賽者", state.competitors, 499],
      ["未參賽同行者", companion, 359],
      ["未滿1歲嬰兒", state.infants, 150],
    ].forEach(function (row) {
      const li = document.createElement("li");
      li.textContent = row[0] + " " + row[1] + " 人 × " + row[2] + "元 = " + formatTWD(row[1] * row[2]);
      lines.appendChild(li);
    });
  }

  function paintNameHint(root, state) {
    const count = countNames(state.names);
    const hint = root.querySelector("#name-hint");
    hint.textContent = "目前辨識 " + count + " 位姓名。";
    const warn = root.querySelector("#name-warn-inline");
    if (count !== state.competitors) {
      warn.hidden = false;
      warn.textContent = "已辨識 " + count + " 位姓名，與參賽人數 " + state.competitors + " 不同。多位請用頓號、逗號或換行分隔。";
    } else {
      warn.hidden = true;
      warn.textContent = "";
    }
  }

  function paintSessionCount(root, state) {
    const countEl = root.querySelector("#session-count");
    if (!countEl) return;
    if (!state.sessions.length) {
      countEl.textContent = "請先點選一天。";
      return;
    }
    const meta = sessionMeta(state.sessions[0]);
    countEl.textContent = "這場：" + meta.date + " " + meta.round;
  }

  function showErrors(root, errors) {
    const summary = root.querySelector("#form-errors");
    summary.innerHTML = "";
    root.querySelectorAll("[aria-invalid='true']").forEach(function (el) {
      el.removeAttribute("aria-invalid");
    });
    root.querySelectorAll(".field-error").forEach(function (el) {
      el.hidden = true;
      el.textContent = "";
    });
    if (!errors.length) {
      summary.hidden = true;
      return;
    }
    const title = document.createElement("p");
    title.textContent = "還有項目需要確認：";
    const list = document.createElement("ul");
    errors.forEach(function (error) {
      const li = document.createElement("li");
      li.textContent = error.message;
      list.appendChild(li);
      const slot = root.querySelector('[data-error="' + error.field + '"]');
      if (slot) {
        slot.hidden = false;
        slot.textContent = error.message;
      }
      const field = root.querySelector("#" + error.field) || root.querySelector('[data-field="' + error.field + '"]');
      if (field) field.setAttribute("aria-invalid", "true");
    });
    summary.append(title, list);
    summary.hidden = false;
  }

  function openNameWarn(root, nameCount, competitors) {
    const dialog = root.querySelector("#name-warn");
    root.querySelector("#name-warn-copy").textContent =
      "參賽者姓名辨識到 " + nameCount + " 位，參賽人數為 " + competitors + "。請確認是否仍要送出。";
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function showSuccess(root, state) {
    const box = root.querySelector("#success");
    const summary = root.querySelector("#success-summary");
    summary.innerHTML = "";
    const items = [
      ["場次", state.sessions.map(sessionMeta).map(function (meta) { return meta.date + " " + meta.round; }).join("、")],
      ["同行人數", partyString(state.adults, state.kids, state.infants)],
      ["參賽人數", String(state.competitors)],
      ["單場預估", state.kids >= 1 && state.competitors <= state.adults + state.kids
        ? formatTWD(calcFee(state.adults, state.kids, state.competitors, state.infants))
        : "—"],
    ];
    items.forEach(function (item) {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = item[0];
      li.append(strong, document.createTextNode("　" + item[1]));
      summary.appendChild(li);
    });
    const payable = state.kids >= 1 && state.competitors <= state.adults + state.kids
      ? calcFee(state.adults, state.kids, state.competitors, state.infants)
      : null;
    const amountEl = box.querySelector("#pay-amount");
    const copyBtn = box.querySelector("#copy-amount");
    if (amountEl) amountEl.textContent = payable === null ? "—" : "NT$" + payable.toLocaleString("zh-TW");
    if (copyBtn) {
      copyBtn.dataset.amount = payable === null ? "" : String(payable);
      copyBtn.disabled = payable === null;
      copyBtn.textContent = "複製金額";
    }
    const remitName = root.querySelector("#remit-name");
    const remitPhone = root.querySelector("#remit-phone");
    if (remitName) remitName.value = String(state.contact || "").trim();
    if (remitPhone) remitPhone.value = String(state.phone || "").trim();
    box.dataset.session = state.sessions[0] || "";
    box.dataset.amount = payable === null ? "" : String(payable);
    const heading = box.querySelector("h2");
    if (heading) heading.textContent = "表單已送出";
    const summaryList = root.querySelector("#success-summary");
    if (summaryList) summaryList.hidden = false;
    const back = root.querySelector("#success-back");
    if (back) back.textContent = "返回修改（請勿重複送出已成功的報名）";
    resetRemitStatus(root);
    root.querySelector("#page").hidden = true;
    root.querySelector("#dock").hidden = true;
    box.hidden = false;
    window.scrollTo(0, 0);
  }

  function lineHandle(root) {
    return (root.body && root.body.dataset.city) === "taoyuan" ? "@stay2022" : "@stay2018";
  }

  function remitFailText(root) {
    return "匯款回報暫時無法送出，請再試一次，或改由官方 LINE " + lineHandle(root) + " 傳送帳號後五碼。";
  }

  function resetRemitStatus(root) {
    const form = root.querySelector("#remit-form");
    const done = root.querySelector("#remit-done");
    const error = root.querySelector("#remit-error");
    const button = root.querySelector("#remit-submit");
    if (form) form.hidden = false;
    if (done) done.hidden = true;
    if (error) {
      error.hidden = true;
      error.textContent = "";
    }
    if (button) {
      button.disabled = false;
      button.textContent = "送出匯款回報";
    }
  }

  function clearRemitFile(root) {
    const input = root.querySelector("#remit-file");
    const meta = root.querySelector("#remit-file-meta");
    const preview = root.querySelector("#remit-preview");
    if (preview && preview.dataset.url) {
      URL.revokeObjectURL(preview.dataset.url);
      delete preview.dataset.url;
      preview.removeAttribute("src");
    }
    if (input) input.value = "";
    if (meta) meta.hidden = true;
  }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error("讀取圖片失敗")); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error("無法開啟圖片")); };
        img.onload = function () {
          const max = 1600;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
          resolve(dataUrl.indexOf(",") === -1 ? "" : dataUrl.slice(dataUrl.indexOf(",") + 1));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function openRemittance(root) {
    const box = root.querySelector("#success");
    if (!box) return;
    resetRemitStatus(root);
    clearRemitFile(root);
    const name = root.querySelector("#remit-name");
    const phone = root.querySelector("#remit-phone");
    const last5 = root.querySelector("#remit-last5");
    if (name) name.value = "";
    if (phone) phone.value = "";
    if (last5) last5.value = "";
    box.dataset.session = "";
    box.dataset.amount = "";
    const amountEl = box.querySelector("#pay-amount");
    const copyBtn = box.querySelector("#copy-amount");
    if (amountEl) amountEl.textContent = "—";
    if (copyBtn) {
      copyBtn.dataset.amount = "";
      copyBtn.disabled = true;
      copyBtn.textContent = "複製金額";
    }
    const heading = box.querySelector("h2");
    if (heading) heading.textContent = "匯款回報";
    const summary = root.querySelector("#success-summary");
    if (summary) summary.hidden = true;
    const back = root.querySelector("#success-back");
    if (back) back.textContent = "返回報名表";
    root.querySelector("#page").hidden = true;
    root.querySelector("#dock").hidden = true;
    box.hidden = false;
    window.scrollTo(0, 0);
  }

  function bindRemittance(root) {
    const opener = root.querySelector("#open-remittance");
    if (opener) opener.addEventListener("click", function () { openRemittance(root); });
    const fileInput = root.querySelector("#remit-file");
    const clearBtn = root.querySelector("#remit-clear");
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        const file = fileInput.files && fileInput.files[0];
        const meta = root.querySelector("#remit-file-meta");
        const preview = root.querySelector("#remit-preview");
        const filename = root.querySelector("#remit-filename");
        if (!file) {
          clearRemitFile(root);
          return;
        }
        if (preview && preview.dataset.url) URL.revokeObjectURL(preview.dataset.url);
        const url = URL.createObjectURL(file);
        if (preview) {
          preview.src = url;
          preview.dataset.url = url;
        }
        if (filename) filename.textContent = file.name;
        if (meta) meta.hidden = false;
      });
    }
    if (clearBtn) clearBtn.addEventListener("click", function () { clearRemitFile(root); });
    const form = root.querySelector("#remit-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = root.querySelector("#remit-name").value.trim();
      const phone = root.querySelector("#remit-phone").value.trim();
      const last5 = root.querySelector("#remit-last5").value.trim();
      const error = root.querySelector("#remit-error");
      const button = root.querySelector("#remit-submit");
      function fail(message) {
        error.hidden = false;
        error.textContent = message;
        button.disabled = false;
        button.textContent = "送出匯款回報";
      }
      if (!name || !phone) {
        fail("請填寫姓名與電話。");
        return;
      }
      if (!/^\d{5}$/.test(last5)) {
        fail("帳號後五碼請輸入 5 位數字。");
        return;
      }
      const url = String(REMITTANCE_REPORT_URL || "").trim();
      if (!url) {
        fail(remitFailText(root));
        return;
      }
      button.disabled = true;
      button.textContent = "傳送中...";
      error.hidden = true;
      const file = root.querySelector("#remit-file").files && root.querySelector("#remit-file").files[0];
      const ready = file ? compressImage(file) : Promise.resolve("");
      ready.then(function (fileBase64) {
        const box = root.querySelector("#success");
        const payload = {
          venue: (root.body && root.body.dataset.city) === "taoyuan" ? "桃園" : "台北",
          session: box.dataset.session || "",
          amount: box.dataset.amount || "",
          name: name,
          phone: phone,
          last5: last5,
          mimeType: file ? "image/jpeg" : "",
          fileBase64: fileBase64 || "",
        };
        return fetch(url, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        }).then(function (response) {
          return response.text();
        }).then(function (text) {
          let data = {};
          try { data = JSON.parse(text); } catch (e) { data = {}; }
          if (!data || data.ok !== true) throw new Error("匯款回報未成功");
          form.hidden = true;
          root.querySelector("#remit-done").hidden = false;
          button.disabled = false;
          button.textContent = "送出匯款回報";
        });
      }).catch(function (err) {
        console.error(err);
        fail(remitFailText(root));
      });
    });
  }

  const api = {
    FORM_ACTION: FORM_ACTION,
    FIELDS: FIELDS,
    SESSIONS: SESSIONS,
    SESSION_KEYS: SESSION_KEYS,
    CAPACITY_CSV_URL: CAPACITY_CSV_URL,
    REMITTANCE_REPORT_URL: REMITTANCE_REPORT_URL,
    sessionKey: sessionKey,
    parseCapacityCsv: parseCapacityCsv,
    remainingFor: remainingFor,
    capacityBlock: capacityBlock,
    capacityMessage: capacityMessage,
    CONFIRMATIONS: CONFIRMATIONS,
    REFUND_VALUE: REFUND_VALUE,
    LINE_VALUE: LINE_VALUE,
    EXAMPLES: EXAMPLES,
    calcFee: calcFee,
    partyString: partyString,
    countNames: countNames,
    normalizeNames: normalizeNames,
    isTaiwanPhone: isTaiwanPhone,
    formatTWD: formatTWD,
    sessionMeta: sessionMeta,
    sessionsForCity: sessionsForCity,
    validate: validate,
    buildFields: buildFields,
    submitToGoogle: submitToGoogle,
    mount: mount,
  };
  return api;
});
