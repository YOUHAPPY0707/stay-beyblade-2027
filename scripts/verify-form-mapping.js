#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const api = require("../app.js");

const root = path.join(__dirname, "..");
const html = [
  "index.html",
  "taipei/index.html",
  "taoyuan/index.html",
  "fees/index.html",
  "rules/index.html",
  "app.js",
].map((file) => fs.readFileSync(path.join(root, file), "utf8")).join("\n");
const taipeiHtml = fs.readFileSync(path.join(root, "taipei/index.html"), "utf8");
const taoyuanHtml = fs.readFileSync(path.join(root, "taoyuan/index.html"), "utf8");
const homeHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

let failed = 0;
function assert(cond, message) {
  if (!cond) {
    failed += 1;
    console.error("FAIL:", message);
  }
}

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

assert(api.FORM_ACTION === "https://docs.google.com/forms/d/e/1FAIpQLScSh0KgIC6GEKhUUgnWL_rxKDvFbW1CngDpuYLqrE5xm6dFmg/formResponse", "form action");
assert(html.includes(api.FORM_ACTION.replace("/formResponse", "/viewform")), "viewform link");
assert(JSON.stringify(api.SESSIONS) === JSON.stringify(SESSIONS), "session options drifted");
assert(JSON.stringify(api.CONFIRMATIONS) === JSON.stringify(CONFIRMATIONS), "confirmation options drifted");
assert(api.REFUND_VALUE === "好的,我知道了,謝謝", "refund option");
assert(api.LINE_VALUE === "我會主動聯絡,謝謝", "line option");
assert(html.includes("我已知悉活動無法退費，取消需自行找救火,並且告知我們"), "refund question text");
assert(html.includes("填單後一周內未主動聯絡者視同報名失效.匯款後方才報名成功！"), "line question text");
assert(SESSIONS.every((value) => value.includes("\u30fb")), "katakana middle dot");
assert(SESSIONS.every((value) => !value.includes("\u00b7")), "no ascii middle dot");

assert(api.FIELDS.sessions === "entry.1751303409", "sessions entry");
assert(api.FIELDS.party === "entry.1117640680", "party entry");
assert(api.FIELDS.competitors === "entry.1366922517", "competitors entry");
assert(api.FIELDS.names === "entry.1357118426", "names entry");
assert(api.FIELDS.contact === "entry.1109389202", "contact entry");
assert(api.FIELDS.phone === "entry.1954806199", "phone entry");
assert(api.FIELDS.confirm === "entry.877086558", "confirm entry");
assert(api.FIELDS.refund === "entry.1659494226", "refund entry");
assert(api.FIELDS.line === "entry.924523986", "line entry");
assert(api.FIELDS.question === "entry.443565211", "question entry");
assert(api.sessionsForCity("taipei").length === 8, "taipei count");
assert(api.sessionsForCity("taoyuan").length === 8, "taoyuan count");
assert(api.sessionsForCity("taipei").every((value) => value.includes("台北") && !value.includes("桃園")), "taipei only");
assert(api.sessionsForCity("taoyuan").every((value) => value.includes("桃園") && !value.includes("台北")), "taoyuan only");
assert(homeHtml.includes("台北賽區") && homeHtml.includes(">台北<") && homeHtml.includes(">桃園<"), "home buttons");
assert(homeHtml.includes("入場收費") && homeHtml.includes("陀螺規則"), "home nav");
assert(!homeHtml.includes("signup-form"), "home has no form");
assert(taipeiHtml.includes('data-city="taipei"') && taipeiHtml.includes("台北市松山區健康路305號"), "taipei venue");
assert(!taipeiHtml.includes("付費停車場"), "taipei does not invent parking");
assert(taoyuanHtml.includes('data-city="taoyuan"') && taoyuanHtml.includes("桃園市桃園區經國二路85號3樓"), "taoyuan venue");
assert(taoyuanHtml.includes("對面設有付費停車場"), "taoyuan parking");
assert(taipeiHtml.includes('content="台北賽區｜2027 Stay 戰鬥陀螺雙城爭霸賽"'), "taipei og title");
assert(taipeiHtml.includes("line@stay2018") && taipeiHtml.includes("加入 LINE @stay2018"), "taipei line account");
assert(taipeiHtml.includes("https://line.me/R/ti/p/@stay2018"), "taipei line url");
assert(!taipeiHtml.includes("stay2022") && !taipeiHtml.includes("lin.ee/I23cCGm"), "taipei does not use taoyuan line");
assert(taoyuanHtml.includes("line@stay2022") && taoyuanHtml.includes("加入 LINE @stay2022") && taoyuanHtml.includes("https://lin.ee/I23cCGm"), "taoyuan line account");
assert(taoyuanHtml.includes('content="桃園賽區｜2027 Stay 戰鬥陀螺雙城爭霸賽"'), "taoyuan og title");

const fees = [
  [1, 1, 1, 0, 858],
  [1, 1, 2, 0, 998],
  [2, 1, 1, 0, 1217],
  [2, 1, 2, 0, 1357],
  [3, 1, 3, 0, 1856],
];
fees.forEach(function (row) {
  const got = api.calcFee(row[0], row[1], row[2], row[3]);
  assert(got === row[4], "fee " + row.join(",") + " got " + got);
});
assert(api.calcFee(2, 1, 1, 1) === 1367, "infant fee");

assert(api.partyString(2, 1, 0) === "2+1", "party 2+1");
assert(api.partyString(2, 1, 1) === "2+1+1", "party 2+1+1");
assert(api.partyString(1, 2, 1) === "1+2+1", "party 1+2+1");

assert(api.countNames("王小明、K文、藍哥") === 3, "names ideographic comma");
assert(api.countNames("王小明,K文") === 2, "names comma");
assert(api.countNames("王小明，K文") === 2, "names fullwidth comma");
assert(api.countNames("王小明\nK文") === 2, "names newline");
assert(api.countNames("   ") === 0, "names blank");
assert(api.normalizeNames("王小明\nK文") === "王小明、K文", "normalize newline");

assert(api.isTaiwanPhone("0912345678"), "mobile");
assert(api.isTaiwanPhone("0912-345-678"), "mobile dashes");
assert(api.isTaiwanPhone("+886912345678"), "mobile intl");
assert(api.isTaiwanPhone("02-23456789"), "taipei landline");
assert(api.isTaiwanPhone("03-3332222"), "regional landline");
assert(!api.isTaiwanPhone("12345"), "too short");
assert(!api.isTaiwanPhone("091234567"), "mobile short");
assert(!api.isTaiwanPhone(""), "empty phone");

const adultsOnly = api.validate({
  sessions: [SESSIONS[0]],
  adults: 2,
  kids: 0,
  infants: 0,
  competitors: 1,
  names: "王小明",
  contact: "王大明",
  phone: "0912345678",
  confirmations: CONFIRMATIONS.slice(),
  refund: true,
  line: true,
  question: "",
});
assert(!adultsOnly.ok, "adults only blocked");
assert(adultsOnly.errors.some((error) => error.field === "kids"), "kids error");

const tooMany = api.validate({
  sessions: [SESSIONS[0]],
  adults: 1,
  kids: 1,
  infants: 0,
  competitors: 3,
  names: "A、B、C",
  contact: "王大明",
  phone: "0912345678",
  confirmations: CONFIRMATIONS.slice(),
  refund: true,
  line: true,
  question: "",
});
assert(!tooMany.ok, "competitors over party blocked");

const valid = {
  sessions: [SESSIONS[0], SESSIONS[8]],
  adults: 2,
  kids: 1,
  infants: 0,
  competitors: 1,
  names: "王小明",
  contact: "王大明",
  phone: "0912-345-678",
  confirmations: CONFIRMATIONS.slice(),
  refund: true,
  line: true,
  question: "請問可以借陀螺嗎",
  fbzx: "99",
};
const checked = api.validate(valid);
assert(checked.ok, "valid state: " + JSON.stringify(checked.errors));
assert(!checked.nameMismatch, "names match");

const mismatch = api.validate(Object.assign({}, valid, { names: "王小明、K文", competitors: 1 }));
assert(mismatch.ok && mismatch.nameMismatch && mismatch.nameCount === 2, "name mismatch warns but does not block");

const pairs = api.buildFields(valid);
function values(name) {
  return pairs.filter((pair) => pair[0] === name).map((pair) => pair[1]);
}
assert(JSON.stringify(values("entry.1751303409")) === JSON.stringify([SESSIONS[0], SESSIONS[8]]), "posted sessions");
assert(values("entry.1117640680").join() === "2+1", "posted party");
assert(values("entry.1366922517").join() === "1", "posted competitors");
assert(values("entry.1357118426").join() === "王小明", "posted names");
assert(values("entry.1109389202").join() === "王大明", "posted contact");
assert(values("entry.1954806199").join() === "0912-345-678", "posted phone raw");
assert(JSON.stringify(values("entry.877086558")) === JSON.stringify(CONFIRMATIONS), "posted confirmations");
assert(values("entry.1659494226").join() === "好的,我知道了,謝謝", "posted refund");
assert(values("entry.924523986").join() === "我會主動聯絡,謝謝", "posted line");
assert(values("entry.443565211").join() === "請問可以借陀螺嗎", "posted question");
assert(values("entry.1751303409_sentinel").length === 1, "session sentinel");
assert(values("entry.877086558_sentinel").length === 1, "confirm sentinel");
assert(values("partialResponse").join() === '[null,null,"99"]', "partial response");

const withBaby = api.buildFields(Object.assign({}, valid, { infants: 1, question: "  " }));
assert(valuesFrom(withBaby, "entry.1117640680").join() === "2+1+1", "posted party with infant");
assert(valuesFrom(withBaby, "entry.443565211").length === 0, "blank question omitted");

function valuesFrom(list, name) {
  return list.filter((pair) => pair[0] === name).map((pair) => pair[1]);
}

[
  "爸媽安心打陀螺，孩子開心有人陪！",
  "BEYBLADE X CHAMPIONSHIP",
  "2027年1月6日－3月14日",
  "18:30準時開打",
  "滿1人即開賽，上限16人",
  "499元／人／場（含本人3小時入場門票）",
  "359元／人",
  "150元／位",
  "499＋359＝858元",
  "1,217元",
  "1,856元",
  "2,854元",
  "台北市松山區健康路305號",
  "桃園市桃園區經國二路85號3樓",
  "對面設有付費停車場",
  "價值200元獎品",
  "金神杖三套組",
  "2027年3月14日（日）",
  "14:00－17:00",
  "2月1日公布",
  "單淘汰制",
  "率先取得4分者獲勝",
  "正版 BEYBLADE X",
  "G3賽制",
  "轉停勝 Spin Finish",
  "擊飛勝 Over Finish",
  "爆裂勝 Burst Finish",
  "極限勝 Xtreme Finish",
  "穿著襪子入場",
  "預估費用，以現場為準",
  "https://lin.ee/I23cCGm",
  "加入 LINE @stay2022",
  "01/06（三）",
  "03/10（三）",
  "01/08（五）",
  "01/29（五）",
  "03/12（五）",
].forEach(function (phrase) {
  assert(html.includes(phrase), "missing copy: " + phrase);
});

const mockCsv = fs.readFileSync(path.join(root, "fixtures/capacity-mock.csv"), "utf8");
const mockRows = api.parseCapacityCsv(mockCsv);
const tpe0106 = api.SESSIONS[0];
const tpe0113 = api.SESSIONS[1];
const tyn0108 = api.SESSIONS[8];
const tyn0115 = api.SESSIONS[9];
assert(api.CAPACITY_CSV_URL === "", "capacity url stays empty until the sheet is published");
assert(api.sessionKey(tpe0106) === "TPE-0106", "taipei key");
assert(api.sessionKey(tyn0108) === "TYN-0108", "taoyuan key");
assert(api.remainingFor(mockRows, tpe0106) === 0, "mock full session");
assert(api.remainingFor(mockRows, tpe0113) === 3, "mock fallback city and date");
assert(api.remainingFor(mockRows, tyn0108) === 0, "taoyuan full");
assert(api.remainingFor(mockRows, tyn0115) === 3, "taoyuan three left");
assert(api.capacityBlock(mockRows, tpe0106, 1) && api.capacityMessage(api.capacityBlock(mockRows, tpe0106, 1)).indexOf("額滿") !== -1, "block full");
assert(api.capacityBlock(mockRows, tpe0113, 4).left === 3, "block over remaining");
assert(api.capacityBlock(mockRows, tpe0113, 3) === null, "allow equal to remaining");
assert(api.capacityBlock(null, tpe0106, 16) === null, "fetch failure does not block");
assert(html.indexOf("每場限 16 位參賽者，額滿即關閉") !== -1, "capacity note");

assert(fs.existsSync(path.join(root, "og.png")), "og image");
assert(fs.existsSync(path.join(root, ".github/workflows/pages.yml")), "pages workflow");
assert(html.includes('property="og:image"'), "og tag");

if (failed) {
  console.error(failed + " assertion(s) failed");
  process.exit(1);
}
console.log("form mapping, fees, and copy checks passed");
