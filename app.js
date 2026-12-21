(function () {
  var D = window.WAREHOUSE_DATA;
  var KEY = D.KEY;
  var LEGACY_KEYS = D.LEGACY_KEYS || [];
  var THEME_KEY = "stockflow-theme";
  var F = D.FIELDS;
  var WAREHOUSES = D.WAREHOUSES;
  var BLOCKS = D.BLOCKS;
  var SHELVES = D.SHELVES;
  var GROUPS = D.GROUPS;
  var TYPES = D.TYPES;
  var BRANDS = D.BRANDS;
  var MODELS = D.MODELS;
  var PRODUCTS = D.PRODUCTS;

  /* พจนานุกรมคำย่อและคำพ้องภาษาไทย/อังกฤษ */
  var ALIAS_MAP = {
    "carrier": "cr crr แคร์เรีย แคเรีย แคร์",
    "hisense": "hs hss ไฮเซ่นส์ ไฮเซน ไฮเซ่น",
    "daikin": "dk dkn ไดกิ้น ไดกิน",
    "mitsubishi electric": "me mitsu electric มิตซูอิเล็ค มิตซูกันยง กันยง mr.slim สลิม",
    "mitsubishi heavy duty": "mhd mh heavy มิตซูเฮฟวี่ เฮฟวี่ มหาจักร",
    "saijo denki": "sd saijo ซัยโจ ซัยโจเดนกิ",
    "samsung": "ss sm ซัมซุง",
    "toshiba": "tsb tb โตชิบา",
    "haier": "hr ไฮเออร์",
    "midea": "md มีเดีย ไมเดีย",
    "candy": "cd แคนดี้",
    "central": "ct cta เซ็นทรัล เซ็นทรัลแอร์",
    "tcl": "ทีซีแอล",
    "lg": "แอลจี",
    "aux": "อ๊อกซ์ อ็อกซ์",
    "aufit by aux": "af aufit ออฟิต",
    "inverter": "inv อินเวอร์เตอร์ อินเวอเตอร์",
    "fix speed": "fix fs ฟิกสปีด ธรรมดา",
    "fixspeed": "fix fs ฟิกสปีด ธรรมดา",
    "x-inverter plus": "xip xplus เอ็กซ์อินเวอร์เตอร์",
    "copper 10": "cp10 c10 คอปเปอร์10",
    "copper 11": "cp11 c11 คอปเปอร์11",
    "copper 7": "cp7 c7 คอปเปอร์7",
    "copper 8": "cp8 c8 คอปเปอร์8",
    "copper ion": "cpion คอปเปอร์ไอออน",
    "warehouse 1": "wh1 w1 ก1 โกดัง1 คลัง1",
    "warehouse 2": "wh2 w2 ก2 โกดัง2 คลัง2",
    "wall type": "wt ติดผนัง ผนัง",
    "cassette type": "cs ฝังฝ้า สี่ทิศทาง 4ทิศทาง",
    "ceiling type": "cl แขวน แขวนใต้ฝ้า",
    "floor standing type": "fl ตู้ตั้ง ตั้งพื้น",
    "duct type": "dt เปลือย ท่อลม",
    "solar": "sl โซล่า โซลาร์ แผง"
  };

  var SAMPLE = D.SAMPLE.map(function (r, i) {
    var o = { id: i + 1, qty: Number(r[8]) || 1 };
    F.forEach(function (k, j) {
      o[k] = r[j] || "";
    });
    return o;
  });

  var seq = 0;
  var units = load();
  var editing = null;
  var view = "units";
  var whF = "";
  var selectedBlock = null;
  var autoInspectBlock = null;
  var pendingDel = null;
  var tt;

  var tiltX = 28;
  var rotZ = -12;

  function $(i) {
    return document.getElementById(i);
  }

  /* ================= THEME (DARK / LIGHT) ================= */
  function initTheme() {
    var saved = "";
    try {
      saved = localStorage.getItem(THEME_KEY) || "";
    } catch (e) {}
    var prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var active = saved || (prefersDark ? "dark" : "light");
    applyTheme(active);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if ($("themeIcon")) {
      $("themeIcon").textContent = theme === "dark" ? "☀️" : "🌙";
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  /* ================= DATA & STORAGE ================= */
  function itemSignature(rec) {
    return F.map(function (k) {
      return String(rec[k] || "").trim().toLowerCase();
    }).join("|");
  }

  function sumQty(arr) {
    return arr.reduce(function (acc, u) {
      return acc + (Number(u.qty) || 1);
    }, 0);
  }

  function consolidateRecords(rawArray) {
    var map = {};
    var out = [];
    rawArray.forEach(function (raw, idx) {
      var o = {
        id: raw.id || Date.now() * 1000 + idx,
        qty: Math.max(1, parseInt(raw.qty, 10) || 1)
      };
      F.forEach(function (k) {
        o[k] = String(raw[k] || "").trim();
      });
      if (o.model === "X6 Series (Inverter)") {
        o.model = "X6 Series (Inverter WiFi)";
      }
      var sig = itemSignature(o);
      if (map[sig]) {
        map[sig].qty += o.qty;
      } else {
        map[sig] = o;
        out.push(o);
      }
    });
    return out;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return consolidateRecords(parsed);
      }
      for (var i = 0; i < LEGACY_KEYS.length; i++) {
        var oldRaw = localStorage.getItem(LEGACY_KEYS[i]);
        if (oldRaw) {
          var oldParsed = JSON.parse(oldRaw);
          if (Array.isArray(oldParsed)) {
            var migrated = consolidateRecords(oldParsed);
            localStorage.setItem(KEY, JSON.stringify(migrated));
            return migrated;
          }
        }
      }
    } catch (e) {}
    return SAMPLE.slice();
  }

  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(units));
    } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    });
  }

  function toast(m) {
    var t = $("toast");
    t.textContent = m;
    t.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(function () {
      t.classList.remove("show");
    }, 2500);
  }

  function nat(a, b) {
    return String(a || "").localeCompare(String(b || ""), "th", { numeric: true });
  }

  function whShort(w) {
    return String(w || "").replace("WAREHOUSE ", "โกดัง ");
  }

  function locText(u) {
    return "ล็อค " + u.block + " · ชั้น " + u.shelf;
  }

  function uniqueList(list) {
    var seen = {};
    var out = [];
    list.forEach(function (v) {
      if (v && !seen[v]) {
        seen[v] = 1;
        out.push(v);
      }
    });
    return out;
  }

  function flattenObjectArrays(obj, prefixFilter) {
    var all = [];
    Object.keys(obj).forEach(function (k) {
      if (!prefixFilter || k.indexOf(prefixFilter) === 0) {
        all = all.concat(obj[k] || []);
      }
    });
    return uniqueList(all);
  }

  /* ================= SMART ABBREVIATION SEARCH ================= */
  function stripSymbols(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\s\-_\/().,★|+]+/g, "");
  }

  function getInitials(str) {
    var words = String(str || "")
      .toLowerCase()
      .split(/[\s\-_\/().,|+]+/)
      .filter(Boolean);
    return words
      .map(function (w) {
        return w.charAt(0);
      })
      .join("");
  }

  function isSubsequence(needle, haystack) {
    if (needle.length < 2 || needle.length > haystack.length) return false;
    var ni = 0;
    for (var hi = 0; hi < haystack.length && ni < needle.length; hi++) {
      if (haystack.charCodeAt(hi) === needle.charCodeAt(ni)) ni++;
    }
    return ni === needle.length;
  }

  function buildSearchIndex(u) {
    var rawParts = [
      u.wh,
      whShort(u.wh),
      "ล็อค" + u.block,
      u.block,
      "ชั้น" + u.shelf,
      u.shelf,
      u.grp,
      u.type,
      u.brand,
      u.model,
      u.prod
    ];
    var fullLower = rawParts.join(" ").toLowerCase();

    var extras = [];
    Object.keys(ALIAS_MAP).forEach(function (k) {
      if (fullLower.indexOf(k) > -1) extras.push(ALIAS_MAP[k]);
    });

    extras.push(getInitials(u.brand));
    extras.push(getInitials(u.model));
    extras.push(getInitials(u.type));
    extras.push(getInitials(u.brand + " " + u.model));

    var btuMatch = fullLower.match(/\b(\d{4,5})\s*btu/);
    if (btuMatch) {
      var btuNum = parseInt(btuMatch[1], 10);
      var kVal = Math.round(btuNum / 1000);
      extras.push(kVal + "k", kVal + "000");
    }

    var allText = fullLower + " " + extras.join(" ").toLowerCase();
    var compactTokens = allText.split(/[\s\-_\/().,★|+]+/).filter(Boolean);

    return {
      full: allText,
      compact: stripSymbols(rawParts.join(" ")),
      tokens: compactTokens
    };
  }

  function matchQuery(u, rawQuery) {
    var q = String(rawQuery || "").trim().toLowerCase();
    if (!q) return true;

    var idx = buildSearchIndex(u);
    var qParts = q.split(/\s+/).filter(Boolean);

    for (var i = 0; i < qParts.length; i++) {
      var term = qParts[i];
      var cleanTerm = stripSymbols(term);
      if (!cleanTerm) continue;

      if (idx.full.indexOf(term) > -1) continue;
      if (idx.compact.indexOf(cleanTerm) > -1) continue;

      var subseqHit = false;
      if (cleanTerm.length >= 2 && /^[a-z0-9]+$/.test(cleanTerm)) {
        for (var t = 0; t < idx.tokens.length; t++) {
          var tok = idx.tokens[t];
          if (tok.charAt(0) === cleanTerm.charAt(0) && isSubsequence(cleanTerm, tok)) {
            subseqHit = true;
            break;
          }
        }
      }
      if (!subseqHit) return false;
    }
    return true;
  }

  /* ================= KPI DASHBOARD ================= */
  function renderKPIs() {
    var totalUnits = sumQty(units);
    var wh1Qty = sumQty(units.filter(function (u) { return u.wh === "WAREHOUSE 1"; }));
    var wh2Qty = sumQty(units.filter(function (u) { return u.wh === "WAREHOUSE 2"; }));

    var totalLocks =
      (BLOCKS["WAREHOUSE 1"] || []).length + (BLOCKS["WAREHOUSE 2"] || []).length;
    var usedLockMap = {};
    var skuMap = {};
    units.forEach(function (u) {
      usedLockMap[u.wh + "|" + u.block] = 1;
      skuMap[u.brand + "|" + u.prod] = 1;
    });
    var usedLocks = Object.keys(usedLockMap).length;
    var skuCount = Object.keys(skuMap).length;
    var utilPct = totalLocks ? Math.min(100, Math.round((usedLocks / totalLocks) * 100)) : 0;

    $("kpiGrid").innerHTML =
      '<div class="kpi-card">' +
        '<div class="kpi-top"><span>สต็อกรวมทั้งหมด</span><span class="kpi-badge">' + skuCount + ' รุ่น</span></div>' +
        '<div class="kpi-val">' + totalUnits.toLocaleString() + '<small>เครื่อง</small></div>' +
        '<div class="kpi-sub">พร้อมเช็คพิกัดแบบเรียลไทม์</div>' +
      '</div>' +
      '<div class="kpi-card">' +
        '<div class="kpi-top"><span>โกดัง 1 (WH 1)</span><span class="kpi-badge">หลัก + โซล่า</span></div>' +
        '<div class="kpi-val">' + wh1Qty.toLocaleString() + '<small>เครื่อง</small></div>' +
        '<div class="kpi-sub">โซน A–L และโซน Solar Cell</div>' +
      '</div>' +
      '<div class="kpi-card">' +
        '<div class="kpi-top"><span>โกดัง 2 (WH 2)</span><span class="kpi-badge teal">คลังขยาย</span></div>' +
        '<div class="kpi-val">' + wh2Qty.toLocaleString() + '<small>เครื่อง</small></div>' +
        '<div class="kpi-sub">โซน Center, 2A–2N และ A–C</div>' +
      '</div>' +
      '<div class="kpi-card">' +
        '<div class="kpi-top"><span>ล็อคที่มีของวาง</span><span class="kpi-badge">' + utilPct + '%</span></div>' +
        '<div class="kpi-val">' + usedLocks + '<small>/ ' + totalLocks + ' ล็อค</small></div>' +
        '<div class="kpi-bar"><div class="kpi-bar-fill" style="width:' + utilPct + '%"></div></div>' +
      '</div>';
  }

  /* ================= CAMERA & DRAG-TO-ROTATE 3D ================= */
  function updateCamera3D() {
    $("scene3d").style.transform =
      "rotateX(" + tiltX + "deg) rotateZ(" + rotZ + "deg)";
    $("rotReset").classList.toggle("cam-active", tiltX === 28 && rotZ === -12);
    $("rotTop").classList.toggle("cam-active", tiltX === 0 && rotZ === 0);
  }

  function initDrag3D() {
    var vp = $("viewport3d");
    var scene = $("scene3d");
    var dragging = false;
    var moved = false;
    var startX = 0;
    var startY = 0;
    var baseRotZ = rotZ;
    var baseTiltX = tiltX;

    vp.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      baseRotZ = rotZ;
      baseTiltX = tiltX;
      scene.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
      if (!moved) return;
      rotZ = Math.max(-65, Math.min(65, Math.round(baseRotZ + dx * 0.25)));
      tiltX = Math.max(0, Math.min(52, Math.round(baseTiltX - dy * 0.2)));
      updateCamera3D();
    });

    window.addEventListener("pointerup", function () {
      if (!dragging) return;
      dragging = false;
      scene.classList.remove("is-dragging");
      setTimeout(function () {
        moved = false;
      }, 30);
    });

    // ป้องกันการคลิกล็อคโดยไม่ตั้งใจขณะลากหมุน
    vp.addEventListener(
      "click",
      function (e) {
        if (moved) {
          e.stopPropagation();
          e.preventDefault();
        }
      },
      true
    );
  }

  /* ================= FORM & DATALISTS ================= */
  function populateWarehouseSelect() {
    var sel = $("f_wh");
    var current = sel.value;
    var fromUnits = units.map(function (u) { return u.wh; });
    var allWh = uniqueList(WAREHOUSES.concat(fromUnits));
    var html = '<option value="">- เลือกโกดัง -</option>';
    allWh.forEach(function (w) {
      html += '<option value="' + esc(w) + '">' + esc(w) + "</option>";
    });
    sel.innerHTML = html;
    sel.value = current;
  }

  var CH = {
    block: ["wh"],
    shelf: ["wh", "block"],
    grp: [],
    type: ["grp"],
    brand: ["grp", "type"],
    model: ["grp", "type", "brand"],
    prod: ["grp", "type", "brand", "model"]
  };

  function val(k) {
    var el = $("f_" + k);
    return el ? el.value.trim() : "";
  }

  function getQtyInput() {
    var n = parseInt($("f_qty").value, 10);
    return isNaN(n) || n < 1 ? 1 : n;
  }

  function getSeedOptions(k) {
    var whVal = val("wh");
    var grpVal = val("grp");
    var brandVal = val("brand");
    var modelVal = val("model");
    var isAir = !grpVal || /แอร์/.test(grpVal);

    if (k === "block") return whVal ? BLOCKS[whVal] || [] : flattenObjectArrays(BLOCKS);
    if (k === "shelf") return SHELVES;
    if (k === "grp") return GROUPS;
    if (k === "type") return isAir ? TYPES : [];
    if (k === "brand") return isAir ? BRANDS : [];
    if (k === "model") {
      if (brandVal) return MODELS[brandVal] || [];
      return isAir ? flattenObjectArrays(MODELS) : [];
    }
    if (k === "prod") {
      if (brandVal && modelVal) return PRODUCTS[brandVal + "|" + modelVal] || [];
      if (brandVal) return flattenObjectArrays(PRODUCTS, brandVal + "|");
      return isAir ? flattenObjectArrays(PRODUCTS) : [];
    }
    return [];
  }

  function refreshLists() {
    Object.keys(CH).forEach(function (k) {
      var s = {};
      units.forEach(function (u) {
        for (var i = 0; i < CH[k].length; i++) {
          var f = CH[k][i];
          var v = val(f);
          if (v && u[f] !== v) return;
        }
        if (u[k]) s[u[k]] = 1;
      });

      var dynamicArr = Object.keys(s).sort(nat);
      var seedArr = getSeedOptions(k);
      var merged = uniqueList(seedArr.concat(dynamicArr));

      $("dl_" + k).innerHTML = merged
        .map(function (v) {
          return '<option value="' + esc(v) + '">';
        })
        .join("");
    });
  }

  $("form").addEventListener("input", refreshLists);

  var KIDS = {
    wh: ["block"],
    grp: ["type", "brand", "model", "prod"],
    brand: ["model", "prod"],
    model: ["prod"]
  };

  $("form").addEventListener("change", function (e) {
    var k = (e.target.id || "").replace("f_", "");
    (KIDS[k] || []).forEach(function (c) {
      if ($("f_" + c)) $("f_" + c).value = "";
    });
    refreshLists();
  });

  function chips() {
    var totalAll = sumQty(units);
    var h =
      '<button type="button" class="chip" data-w="" aria-pressed="' +
      (whF === "" ? "true" : "false") +
      '">ทุกโกดัง (' +
      totalAll +
      ")</button>";

    WAREHOUSES.forEach(function (w) {
      var n = sumQty(units.filter(function (u) { return u.wh === w; }));
      h +=
        '<button type="button" class="chip" data-w="' +
        esc(w) +
        '" aria-pressed="' +
        (whF === w ? "true" : "false") +
        '">' +
        esc(whShort(w)) +
        " (" +
        n +
        ")</button>";
    });
    $("chips").innerHTML = h;
  }

  /* ================= LOCATOR BANNER & 3D MAP ================= */
  function renderLocatorBanner(q, matchedUnits) {
    var banner = $("locatorBanner");
    if (!q) {
      banner.hidden = true;
      banner.innerHTML = "";
      autoInspectBlock = null;
      return;
    }

    banner.hidden = false;
    if (!matchedUnits.length) {
      banner.className = "locator-banner is-miss";
      banner.innerHTML =
        '<div class="locator-head" style="margin:0">❌ ไม่พบสินค้าที่ตรงกับ “' +
        esc(q) +
        '” ในโกดังที่เลือก</div>';
      autoInspectBlock = null;
      return;
    }

    banner.className = "locator-banner";
    var locMap = {};
    var blockMap = {};

    matchedUnits.forEach(function (u) {
      var qty = Number(u.qty) || 1;
      var key = u.wh + "|" + u.block + "|" + u.shelf;
      if (!locMap[key]) {
        locMap[key] = { wh: u.wh, block: u.block, shelf: u.shelf, qty: 0 };
      }
      locMap[key].qty += qty;
      blockMap[u.wh + "|" + u.block] = { wh: u.wh, block: u.block };
    });

    var blockKeys = Object.keys(blockMap);
    if (blockKeys.length === 1 && !selectedBlock) {
      autoInspectBlock = blockMap[blockKeys[0]];
    } else {
      autoInspectBlock = null;
    }

    var totalFoundQty = sumQty(matchedUnits);
    var locKeys = Object.keys(locMap).sort(nat);

    var pinsHtml = locKeys
      .map(function (k) {
        var L = locMap[k];
        return (
          '<button type="button" class="loc-pin-chip" data-pin-wh="' +
          esc(L.wh) +
          '" data-pin-block="' +
          esc(L.block) +
          '" data-pin-shelf="' +
          esc(L.shelf) +
          '">' +
          '📍 <span class="pin-wh">' +
          esc(whShort(L.wh)) +
          "</span>" +
          "<span>ล็อค " +
          esc(L.block) +
          " · ชั้น " +
          esc(L.shelf) +
          "</span>" +
          '<span class="pin-cnt">' +
          L.qty +
          " เครื่อง</span>" +
          "</button>"
        );
      })
      .join("");

    banner.innerHTML =
      '<div class="locator-head">🎯 ชี้เป้าพิกัดที่พบ (“' +
      esc(q) +
      "”) — รวม " +
      totalFoundQty +
      " เครื่อง ใน " +
      locKeys.length +
      " จุดวาง (คลิกป้ายเพื่อซูมดูชั้นวาง):</div>" +
      '<div class="locator-pins">' +
      pinsHtml +
      "</div>";
  }

  function render3DMap(q) {
    var warehousesToShow = whF ? [whF] : WAREHOUSES;
    var hasQuery = q.length > 0;
    var sceneHtml = "";

    warehousesToShow.forEach(function (w) {
      var seedBlocks = (BLOCKS[w] || []).slice();
      units.forEach(function (u) {
        if (u.wh === w && seedBlocks.indexOf(u.block) < 0) {
          seedBlocks.push(u.block);
        }
      });

      var normalBlocks = [];
      var solarBlocks = [];
      seedBlocks.forEach(function (b) {
        if (/^solar/i.test(b)) solarBlocks.push(b);
        else normalBlocks.push(b);
      });

      var whUnits = units.filter(function (u) { return u.wh === w; });
      var whTotal = sumQty(whUnits);
      var whHitQty = hasQuery
        ? sumQty(whUnits.filter(function (u) { return matchQuery(u, q); }))
        : 0;

      var floorCls = "wh-floor";
      if (hasQuery) floorCls += whHitQty > 0 ? " wh-has-hit" : " wh-dimmed";

      var hitPill =
        hasQuery && whHitQty > 0
          ? ' <span class="hit-count-pill">🎯 พบ ' + whHitQty + " เครื่อง</span>"
          : "";

      sceneHtml += '<div class="' + floorCls + '">';
      sceneHtml +=
        '<div class="wh-sign">' +
        esc(whShort(w)) +
        " <small>(" +
        whTotal +
        " เครื่อง)</small>" +
        hitPill +
        "</div>";

      if (normalBlocks.length) {
        sceneHtml += '<div class="zone-label">โซนล็อคมาตรฐาน</div>';
        sceneHtml += '<div class="blocks-grid">';
        normalBlocks.forEach(function (b) {
          sceneHtml += buildRack3D(w, b, q, hasQuery);
        });
        sceneHtml += "</div>";
      }

      if (solarBlocks.length) {
        sceneHtml += '<div class="zone-label">โซน Solar Cell</div>';
        sceneHtml += '<div class="blocks-grid solar-grid">';
        solarBlocks.forEach(function (b) {
          sceneHtml += buildRack3D(w, b, q, hasQuery);
        });
        sceneHtml += "</div>";
      }

      sceneHtml += "</div>";
    });

    $("scene3d").innerHTML = sceneHtml;
    updateCamera3D();
    renderShelfInspector(q);
  }

  function buildRack3D(wh, block, q, hasQuery) {
    var inBlock = units.filter(function (u) {
      return u.wh === wh && u.block === block;
    });
    var matched = hasQuery
      ? inBlock.filter(function (u) { return matchQuery(u, q); })
      : [];

    var totalQty = sumQty(inBlock);
    var matchQty = sumQty(matched);
    var heightPx = totalQty === 0 ? 14 : Math.min(48, 18 + totalQty * 3);

    var activeTarget = selectedBlock || autoInspectBlock;
    var classes = ["rack-3d"];
    if (totalQty > 0) classes.push("has-stock");
    if (hasQuery && matchQty > 0) classes.push("is-match");
    if (hasQuery && matchQty === 0) classes.push("is-dimmed");
    if (activeTarget && activeTarget.wh === wh && activeTarget.block === block) {
      classes.push("is-selected");
    }

    var shelvesHit = uniqueList(matched.map(function (u) { return u.shelf; })).sort(nat);
    var pinHtml = "";
    var radarHtml = "";
    if (hasQuery && matchQty > 0) {
      var shelfTxt = shelvesHit.length ? "ชั้น " + shelvesHit.join(",") + " · " : "";
      pinHtml = '<span class="pin-3d">📍 ' + esc(shelfTxt) + matchQty + " เครื่อง</span>";
      radarHtml = '<span class="radar-ring"></span>';
    }

    var qtyLabel = totalQty > 0 ? totalQty + " เครื่อง" : "ว่าง";

    return (
      '<button type="button" class="' +
      classes.join(" ") +
      '" style="--h:' +
      heightPx +
      'px" data-wh="' +
      esc(wh) +
      '" data-block="' +
      esc(block) +
      '" title="' +
      esc(whShort(wh) + " ล็อค " + block + " (" + qtyLabel + ")") +
      '">' +
      radarHtml +
      '<span class="rack-shadow"></span>' +
      '<span class="rack-front"></span>' +
      '<span class="rack-side"></span>' +
      '<span class="rack-top">' +
      '<span class="rack-code">' +
      esc(block) +
      "</span>" +
      '<span class="rack-qty">' +
      esc(qtyLabel) +
      "</span>" +
      "</span>" +
      pinHtml +
      "</button>"
    );
  }

  function renderShelfInspector(q) {
    var box = $("rackInspector");
    var badge = $("activeBlockBadge");
    var clearBtn = $("clearBlockBtn");
    var target = selectedBlock || autoInspectBlock;

    if (!target) {
      box.hidden = true;
      badge.hidden = true;
      clearBtn.hidden = true;
      return;
    }

    var wh = target.wh;
    var blk = target.block;
    var activeShelf = target.shelf || "";

    var labelTxt =
      whShort(wh) + " · ล็อค " + blk + (activeShelf ? " · ชั้น " + activeShelf : "");
    badge.textContent = (selectedBlock ? "กรองล็อค: " : "🎯 ชี้เป้า: ") + labelTxt;
    badge.hidden = false;
    clearBtn.hidden = !selectedBlock;

    var blockUnits = units.filter(function (u) {
      return u.wh === wh && u.block === blk;
    });
    var blockTotalQty = sumQty(blockUnits);

    var groups = [
      { title: "ฝั่งซ้าย (Left Rack)", keys: ["L3", "L2", "L1"] },
      { title: "ฝั่งขวา (Right Rack)", keys: ["R3", "R2", "R1"] },
      { title: "ชั้นมาตรฐาน (Level)", keys: ["3", "2", "1"] }
    ];

    var known = { L1: 1, L2: 1, L3: 1, R1: 1, R2: 1, R3: 1, "1": 1, "2": 1, "3": 1 };
    var extraShelves = [];
    blockUnits.forEach(function (u) {
      if (u.shelf && !known[u.shelf] && extraShelves.indexOf(u.shelf) < 0) {
        extraShelves.push(u.shelf);
      }
    });
    if (extraShelves.length) {
      groups.push({ title: "ชั้นอื่นๆ", keys: extraShelves });
    }

    var html =
      '<div class="inspector-head">' +
      '<div class="inspector-title">🎯 โครงชั้นวาง 3D — ' +
      esc(whShort(wh)) +
      " ล็อค " +
      esc(blk) +
      " (รวม " +
      blockTotalQty +
      " เครื่อง)</div>" +
      '<div style="display:flex;gap:6px">' +
      '<button type="button" class="btn-primary" id="addHereBtn" style="padding:6px 12px;font-size:.8rem">+ เพิ่มของเข้าล็อคนี้</button>' +
      '<button type="button" id="closeInspectorBtn" style="padding:6px 10px;font-size:.8rem">ซ่อน</button>' +
      "</div>" +
      "</div>" +
      '<div class="shelf-tower-wrap">';

    groups.forEach(function (g) {
      html += '<div class="shelf-bay"><div class="shelf-bay-title">' + esc(g.title) + "</div>";
      g.keys.forEach(function (sh) {
        var inShelf = blockUnits.filter(function (u) { return u.shelf === sh; });
        var shelfQty = sumQty(inShelf);
        var matchShelf = q
          ? inShelf.filter(function (u) { return matchQuery(u, q); })
          : [];
        var matchShelfQty = sumQty(matchShelf);

        var cls = "shelf-level";
        if (shelfQty > 0) cls += " occupied";
        if ((q && matchShelfQty > 0) || activeShelf === sh) cls += " matched";

        var rightLabel = shelfQty ? shelfQty + " เครื่อง" : "ว่าง";
        if (q && matchShelfQty > 0) rightLabel = "📍 พบ " + matchShelfQty + " เครื่อง";

        html +=
          '<div class="' +
          cls +
          '" data-wh="' +
          esc(wh) +
          '" data-block="' +
          esc(blk) +
          '" data-shelf="' +
          esc(sh) +
          '">' +
          "<span>ชั้น <strong>" +
          esc(sh) +
          "</strong></span>" +
          "<span>" +
          rightLabel +
          "</span>" +
          "</div>";
      });
      html += "</div>";
    });

    html += "</div>";
    box.innerHTML = html;
    box.hidden = false;

    $("closeInspectorBtn").onclick = function () {
      selectedBlock = null;
      autoInspectBlock = null;
      box.hidden = true;
      badge.hidden = true;
      clearBtn.hidden = true;
    };

    $("addHereBtn").onclick = function () {
      openForm(null);
      $("f_wh").value = wh;
      refreshLists();
      $("f_block").value = blk;
      $("f_shelf").value = activeShelf || "";
      $("f_qty").value = 1;
      (activeShelf ? $("f_prod") : $("f_shelf")).focus();
    };
  }

  /* ================= PRODUCT CARDS & EXPORT ================= */
  function buildMetaPills(u) {
    var pills = [];
    if (u.brand) pills.push('<span class="meta-pill brand-pill">' + esc(u.brand) + "</span>");
    if (u.model) pills.push('<span class="meta-pill">' + esc(u.model) + "</span>");
    if (u.type) pills.push('<span class="meta-pill">' + esc(u.type) + "</span>");
    if (u.grp) pills.push('<span class="meta-pill">' + esc(u.grp) + "</span>");
    return pills.length ? '<div class="meta-pills">' + pills.join("") + "</div>" : "";
  }

  function unitCard(u, isHighlighted) {
    var qty = Number(u.qty) || 1;
    var del =
      pendingDel === u.id
        ? '<button type="button" class="danger" data-a="del2" data-id="' +
          u.id +
          '">ยืนยันนำออกทั้งหมด (' +
          qty +
          ")</button>"
        : '<button type="button" data-a="del" data-id="' +
          u.id +
          '">นำออก</button>';

    var isWh2 = u.wh === "WAREHOUSE 2";

    return (
      '<div class="item' +
      (isHighlighted ? " flash-target" : "") +
      '">' +
      '<div class="loc-card-3d">' +
      '<div class="wh-pill' +
      (isWh2 ? " wh2" : "") +
      '">' +
      esc(whShort(u.wh)) +
      "</div>" +
      '<div class="lock-box-3d">' +
      '<span class="lock-main">ล็อค ' +
      esc(u.block) +
      "</span>" +
      '<span class="shelf-sub">ชั้น ' +
      esc(u.shelf) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="prod-info">' +
      '<div class="name">' +
      esc(u.prod) +
      "</div>" +
      buildMetaPills(u) +
      "</div>" +
      '<div class="qty-box" aria-label="ปรับจำนวนสินค้า">' +
      '<button type="button" class="qty-btn" data-a="dec" data-id="' +
      u.id +
      '" title="ลดจำนวน 1 เครื่อง">−</button>' +
      '<div class="qty-readout">' +
      qty +
      "<small>เครื่อง</small></div>" +
      '<button type="button" class="qty-btn" data-a="inc" data-id="' +
      u.id +
      '" title="เพิ่มจำนวน 1 เครื่อง">+</button>' +
      "</div>" +
      '<div class="acts">' +
      '<button type="button" class="locate-btn" data-a="locate" data-id="' +
      u.id +
      '">📍 ชี้จุดบนผัง 3D</button>' +
      '<button type="button" data-a="edit" data-id="' +
      u.id +
      '">ย้ายล็อค / แก้ไขจำนวน</button>' +
      del +
      "</div>" +
      "</div>"
    );
  }

  function render() {
    renderKPIs();
    chips();
    var q = $("q").value.trim();
    $("clearBtn").hidden = !q;
    $("kbdHint").hidden = Boolean(q);

    var searchHitsInWh = units.filter(function (u) {
      if (whF && u.wh !== whF) return false;
      return matchQuery(u, q);
    });

    renderLocatorBanner(q, searchHitsInWh);
    render3DMap(q);

    var list = searchHitsInWh
      .filter(function (u) {
        if (selectedBlock) {
          if (u.wh !== selectedBlock.wh || u.block !== selectedBlock.block)
            return false;
          if (selectedBlock.shelf && u.shelf !== selectedBlock.shelf)
            return false;
        }
        return true;
      })
      .sort(function (a, b) {
        return (
          nat(a.wh, b.wh) ||
          nat(a.block, b.block) ||
          nat(a.shelf, b.shelf) ||
          nat(a.prod, b.prod)
        );
      });

    $("vUnits").setAttribute("aria-pressed", view === "units");
    $("vSum").setAttribute("aria-pressed", view === "sum");

    if (!list.length) {
      $("count").textContent = selectedBlock ? "ไม่มีสินค้าในล็อคที่เลือก" : "";
      $("list").innerHTML =
        '<div class="empty">' +
        (units.length
          ? "ไม่พบสินค้าในเงื่อนไขนี้ ลองพิมพ์ตัวย่ออื่น หรือกด “ยกเลิกกรองล็อค”"
          : "ยังไม่มีสินค้าในระบบ กด “+ เพิ่มสินค้าเข้าล็อค” ด้านบนเพื่อเริ่มต้น") +
        "</div>";
      return;
    }

    var filteredQty = sumQty(list);
    var totalStockQty = sumQty(units);
    var h = "";

    if (view === "units") {
      $("count").textContent =
        "แสดง " +
        list.length +
        " จุดวาง · รวม " +
        filteredQty +
        " เครื่อง (จากทั้งหมด " +
        totalStockQty +
        " เครื่อง)";
      list.forEach(function (u) {
        h += unitCard(u, Boolean(q));
      });
    } else {
      var g = {};
      var order = [];
      list.forEach(function (u) {
        var qty = Number(u.qty) || 1;
        var k = [u.grp, u.type, u.brand, u.model, u.prod].join("|");
        if (!g[k]) {
          g[k] = { u: u, n: 0, l: {} };
          order.push(k);
        }
        g[k].n += qty;
        var lk = u.wh + "|" + u.block + "|" + u.shelf;
        g[k].l[lk] = (g[k].l[lk] || 0) + qty;
      });

      $("count").textContent =
        order.length + " รุ่นสินค้า · รวม " + filteredQty + " เครื่อง";
      order
        .sort(function (a, b) {
          return nat(g[a].u.prod, g[b].u.prod);
        })
        .forEach(function (k) {
          var x = g[k];
          var u = x.u;
          var ls = Object.keys(x.l)
            .sort(nat)
            .map(function (lk) {
              var p = lk.split("|");
              return (
                '<span class="mini" data-jump-wh="' +
                esc(p[0]) +
                '" data-jump-block="' +
                esc(p[1]) +
                '" data-jump-shelf="' +
                esc(p[2]) +
                '" title="คลิกเพื่อชี้จุดบนผัง 3D">📍 ' +
                esc(whShort(p[0])) +
                " · ล็อค " +
                esc(p[1]) +
                " ชั้น " +
                esc(p[2]) +
                " × " +
                x.l[lk] +
                "</span>"
              );
            })
            .join("");

          h +=
            '<div class="item sum-card">' +
            '<div class="big">' +
            x.n +
            "<small>เครื่อง</small></div>" +
            '<div class="prod-info">' +
            '<div class="name">' +
            esc(u.prod) +
            "</div>" +
            buildMetaPills(u) +
            '<div class="locs">' +
            ls +
            "</div>" +
            "</div>" +
            "</div>";
        });
    }
    $("list").innerHTML = h;
  }

  function exportCsv() {
    if (!units.length) {
      toast("ยังไม่มีข้อมูลสำหรับส่งออก");
      return;
    }
    var headers = ["โกดัง", "ล็อค Block", "ชั้นวาง", "กลุ่ม", "ประเภท", "ยี่ห้อ", "รุ่น", "สินค้า", "จำนวน"];
    var rows = [headers].concat(
      units.map(function (u) {
        return F.map(function (k) { return u[k] || ""; }).concat([Number(u.qty) || 1]);
      })
    );
    var csv =
      "\uFEFF" +
      rows
        .map(function (r) {
          return r
            .map(function (c) {
              var s = String(c).replace(/"/g, '""');
              return /[",\n]/.test(s) ? '"' + s + '"' : s;
            })
            .join(",");
        })
        .join("\r\n");

    var blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "stockflow-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast("ดาวน์โหลดไฟล์ CSV เรียบร้อยแล้ว");
  }

  /* ================= MODAL CONTROLS ================= */
  function openForm(u) {
    editing = u ? u.id : null;
    populateWarehouseSelect();
    $("formTitle").textContent = u
      ? "ย้ายล็อค / แก้ไขจำนวนสินค้า"
      : "เพิ่มสินค้าเข้าล็อคโกดัง";
    F.forEach(function (k) {
      $("f_" + k).value = u ? u[k] || "" : $("f_" + k).value;
    });
    $("f_qty").value = u ? Number(u.qty) || 1 : 1;
    $("save").textContent = u ? "บันทึกการแก้ไข" : "บันทึกลงล็อค";
    $("formModal").hidden = false;
    refreshLists();
    setTimeout(function () {
      (u ? $("f_qty") : $("f_wh")).focus();
    }, 50);
  }

  function closeForm() {
    $("formModal").hidden = true;
    editing = null;
  }

  /* ================= EVENT BINDINGS ================= */
  $("themeToggle").onclick = function () {
    var cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  };

  $("exportCsvBtn").onclick = exportCsv;
  $("addBtn").onclick = function () { openForm(null); };
  $("cancel").onclick = closeForm;
  $("cancelTop").onclick = closeForm;

  $("formModal").addEventListener("click", function (e) {
    if (e.target === $("formModal")) closeForm();
  });

  $("qtyMinus").onclick = function () {
    $("f_qty").value = Math.max(1, getQtyInput() - 1);
  };
  $("qtyPlus").onclick = function () {
    $("f_qty").value = getQtyInput() + 1;
  };

  $("save").onclick = function () {
    var r = {};
    F.forEach(function (k) {
      r[k] = val(k);
    });
    r.qty = getQtyInput();

    if (!r.wh || !r.block || !r.shelf || !r.prod) {
      toast("กรุณากรอก โกดัง, ล็อค Block, ชั้นวาง และสินค้า ให้ครบ");
      return;
    }

    var targetSig = itemSignature(r);

    if (editing !== null) {
      var existingSame = units.filter(function (u) {
        return u.id !== editing && itemSignature(u) === targetSig;
      })[0];

      if (existingSame) {
        existingSame.qty = (Number(existingSame.qty) || 1) + r.qty;
        units = units.filter(function (u) { return u.id !== editing; });
        toast("ย้ายไปรวมยอดที่ " + whShort(r.wh) + " " + locText(r) + " (รวม " + existingSame.qty + " เครื่อง)");
      } else {
        units = units.map(function (u) {
          return u.id === editing ? Object.assign({}, u, r) : u;
        });
        toast("บันทึกการแก้ไขเรียบร้อย (" + r.qty + " เครื่อง)");
      }
      persist();
      closeForm();
    } else {
      var match = units.filter(function (u) {
        return itemSignature(u) === targetSig;
      })[0];

      if (match) {
        match.qty = (Number(match.qty) || 1) + r.qty;
        persist();
        toast("บวกเพิ่ม +" + r.qty + " เครื่อง เข้า " + whShort(r.wh) + " " + locText(r) + " (รวม " + match.qty + " เครื่อง)");
      } else {
        seq = (seq + 1) % 1000;
        r.id = Date.now() * 1000 + seq;
        units.push(r);
        persist();
        toast("เพิ่ม " + r.prod + " (" + r.qty + " เครื่อง) เข้า " + whShort(r.wh) + " " + locText(r));
      }
      closeForm();
    }

    selectedBlock = { wh: r.wh, block: r.block, shelf: "" };
    populateWarehouseSelect();
    refreshLists();
    render();
  };

  $("q").oninput = function () {
    pendingDel = null;
    selectedBlock = null;
    render();
  };

  $("clearBtn").onclick = function () {
    $("q").value = "";
    selectedBlock = null;
    render();
    $("q").focus();
  };

  // ปุ่มกดคำย่อด่วน
  document.querySelector(".quick-tags").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-q]");
    if (!btn) return;
    $("q").value = btn.getAttribute("data-q");
    selectedBlock = null;
    render();
  });

  $("locatorBanner").onclick = function (e) {
    var pin = e.target.closest("[data-pin-wh]");
    if (!pin) return;
    selectedBlock = {
      wh: pin.getAttribute("data-pin-wh"),
      block: pin.getAttribute("data-pin-block"),
      shelf: pin.getAttribute("data-pin-shelf")
    };
    render();
    $("viewport3d").scrollIntoView({ behavior: "smooth", block: "center" });
  };

  $("clearBlockBtn").onclick = function () {
    selectedBlock = null;
    render();
  };

  $("vUnits").onclick = function () { view = "units"; render(); };
  $("vSum").onclick = function () { view = "sum"; render(); };

  $("chips").onclick = function (e) {
    var b = e.target.closest("[data-w]");
    if (!b) return;
    whF = b.getAttribute("data-w");
    if (selectedBlock && whF && selectedBlock.wh !== whF) selectedBlock = null;
    pendingDel = null;
    render();
  };

  $("scene3d").onclick = function (e) {
    var rack = e.target.closest(".rack-3d");
    if (!rack) return;
    var w = rack.getAttribute("data-wh");
    var b = rack.getAttribute("data-block");
    if (selectedBlock && selectedBlock.wh === w && selectedBlock.block === b && !selectedBlock.shelf) {
      selectedBlock = null;
    } else {
      selectedBlock = { wh: w, block: b, shelf: "" };
    }
    render();
  };

  $("rackInspector").onclick = function (e) {
    var lv = e.target.closest("[data-shelf]");
    if (!lv) return;
    var w = lv.getAttribute("data-wh");
    var b = lv.getAttribute("data-block");
    var sh = lv.getAttribute("data-shelf");
    if (selectedBlock && selectedBlock.wh === w && selectedBlock.block === b && selectedBlock.shelf === sh) {
      selectedBlock.shelf = "";
    } else {
      selectedBlock = { wh: w, block: b, shelf: sh };
    }
    render();
  };

  $("rotLeft").onclick = function () { rotZ -= 12; updateCamera3D(); };
  $("rotRight").onclick = function () { rotZ += 12; updateCamera3D(); };
  $("rotReset").onclick = function () { tiltX = 28; rotZ = -12; updateCamera3D(); };
  $("rotTop").onclick = function () { tiltX = 0; rotZ = 0; updateCamera3D(); };

  $("list").onclick = function (e) {
    var jump = e.target.closest("[data-jump-wh]");
    if (jump) {
      selectedBlock = {
        wh: jump.getAttribute("data-jump-wh"),
        block: jump.getAttribute("data-jump-block"),
        shelf: jump.getAttribute("data-jump-shelf")
      };
      render();
      $("viewport3d").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    var b = e.target.closest("[data-a]");
    if (!b) return;
    var id = Number(b.getAttribute("data-id"));
    var a = b.getAttribute("data-a");
    var u = units.filter(function (x) { return x.id === id; })[0];
    if (!u) return;

    if (a === "inc") {
      u.qty = (Number(u.qty) || 1) + 1;
      pendingDel = null;
      persist();
      render();
      toast("เพิ่มยอดเป็น " + u.qty + " เครื่อง (" + locText(u) + ")");
    } else if (a === "dec") {
      var curQty = Number(u.qty) || 1;
      if (curQty > 1) {
        u.qty = curQty - 1;
        pendingDel = null;
        persist();
        render();
        toast("ตัดสต็อกเหลือ " + u.qty + " เครื่อง (" + locText(u) + ")");
      } else {
        pendingDel = id;
        render();
        toast("เหลือ 1 เครื่อง กดปุ่มสีแดงเพื่อยืนยันนำออกทั้งหมด");
      }
    } else if (a === "locate") {
      selectedBlock = { wh: u.wh, block: u.block, shelf: u.shelf };
      render();
      $("viewport3d").scrollIntoView({ behavior: "smooth", block: "center" });
      toast("ชี้ตำแหน่ง: " + whShort(u.wh) + " " + locText(u));
    } else if (a === "edit") {
      openForm(u);
    } else if (a === "del") {
      pendingDel = id;
      render();
    } else if (a === "del2") {
      units = units.filter(function (x) { return x.id !== id; });
      pendingDel = null;
      persist();
      render();
      toast("นำออกแล้ว: " + u.prod);
    }
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeForm();
      pendingDel = null;
      render();
    } else if (
      (e.key === "/" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "SELECT"
    ) {
      e.preventDefault();
      $("q").focus();
    }
  });

  initTheme();
  initDrag3D();
  populateWarehouseSelect();
  refreshLists();
  render();
})();
