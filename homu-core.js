import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, onValue, set, push, update, remove } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

export const DB_URL = "https://homu-1f92a-default-rtdb.europe-west1.firebasedatabase.app";

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCVvqCGa_Eg9fxTLZi56M9dXzBZruKKGc8",
  authDomain: "homu-1f92a.firebaseapp.com",
  databaseURL: DB_URL,
  projectId: "homu-1f92a",
  storageBucket: "homu-1f92a.firebasestorage.app",
  messagingSenderId: "303078465778",
  appId: "1:303078465778:web:75a8d6b95f943d8a39706b",
  measurementId: "G-3YXKESVJM8"
};

export const app = initializeApp(FIREBASE_CONFIG);
export const db = getDatabase(app);
export const stateRef = ref(db, "homu_state");
export { ref, onValue, set, push, update, remove };

export const HOMU_RANKS = [
  "القائد العام/المؤسس",
  "نائب القائد",
  "قائد فرقة",
  "نائب قائد فرقة",
  "عضو فرقة",
  "عضو متدرب"
];

export const HOMU_SQUADS = ["1", "2", "3", "4"];
export const MAX_LEVEL = 75;
export const XP_PER_LEVEL_STEP = 120;
export const INVITE_PASS = "قلب";
export const ADMIN_PASS = "#Homuadmin";
export const SESSION_KEY = "homu_member_session_v1";
export const ADMIN_LOCAL_KEY = "homu_admin_unlocked_v1";

export const DEFAULT_INTRO = `لم تُنشأ عصابة هومو (Homunculus Baghdad) لتكون مجرد اسم عابر أو تجمعاً بلا جوهر، بل وُجدت لتكون بيتاً وموقفاً وكلمةً واحدة تجمع من يدرك معنى الأخوّة الحقيقية والانضباط والوفاء. هنا لا تُقاس قيمة الفرد بكثرة الضجيج، بل بصدق الفعل، واحترام التسلسل، وحفظ السر، والوقوف مع الإخوة وقت الشدة قبل وقت الرخاء.

أهلاً بمن يحمل علامة عصابة هومو عن قناعة والتزام — فالمكان مكانُنا، والعهد بيننا باقٍ.`;

export const HOMU_SEVEN_LAWS = [
  {
    title: "القانون الأول: الأخوّة",
    body: "من يحمل علامة هومو أخٌ لكل من يحملها. من يمسّ أحدنا يمسّنا جميعاً، ولا يُترك أحد وحده."
  },
  {
    title: "القانون الثاني: التسلسل",
    body: "القرار للقائد، ثم النائب، ثم قائد الفرقة، ثم نائبه. لا يتجاوز أحدٌ من فوقه، ولا يقفز أحدٌ فوق من تحته."
  },
  {
    title: "القانون الثالث: الكلمة الواحدة",
    body: "الخلاف يُقال داخل الغرفة لا خارجها. بعد أن يُتخذ القرار يصبح قرار الجميع، ومن يعارضه أمام الصفوف يواجه الجميع."
  },
  {
    title: "القانون الرابع: السرّ",
    body: "ما يُقال في هومو يبقى في هومو. من يسرّب أخبارنا لأحد فقد نزع علامته بيده."
  },
  {
    title: "القانون الخامس: الصدق",
    body: "من أخطأ وجاء إلينا بنفسه عُوقب بعدل. من أخفى خطأه وانكشف عُوقب بضعفين."
  },
  {
    title: "القانون السادس: المقاتل والضعيف",
    body: "لا نمدّ يدنا على من لا يستطيع الدفاع عن نفسه. قوتنا لمن يقف أمامنا، لا لمن يقع تحتنا."
  },
  {
    title: "القانون السابع: الاسم",
    body: "اسم هومو لا يُستعمل لمصلحة شخصية. من يتكلم باسمنا يحمل مسؤوليتنا كلها."
  }
];

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function normContact(val) {
  return (val || "").trim().toLowerCase();
}

export function normalizeHomuRank(rank) {
  const raw = String(rank || "").trim();
  if (!raw) return "عضو متدرب";
  const exact = HOMU_RANKS.find((r) => r === raw);
  if (exact) return exact;
  const lower = raw.toLowerCase();
  if (lower.includes("متدرب")) return "عضو متدرب";
  if (lower.includes("نائب قائد فرقة") || lower.includes("نائب فرقة")) return "نائب قائد فرقة";
  if (lower.includes("نائب القائد") || lower.includes("نائب قائد")) return "نائب القائد";
  if (lower.includes("قائد عام") || lower.includes("مؤسس") || lower.includes("زعيم") || lower.includes("رئيس")) {
    return "القائد العام/المؤسس";
  }
  if (lower.includes("قائد فرقة") || (lower.includes("فرقة") && lower.includes("قائد"))) return "قائد فرقة";
  if (lower.includes("عضو")) return "عضو فرقة";
  return "عضو متدرب";
}

export function isRankExemptFromLevels(rank) {
  return normalizeHomuRank(rank) === "القائد العام/المؤسس";
}

export function getHomuRankWeight(rank) {
  const idx = HOMU_RANKS.indexOf(normalizeHomuRank(rank));
  return idx === -1 ? HOMU_RANKS.length + 1 : idx + 1;
}

export function formatSquadLabel(squad) {
  const raw = String(squad || "").trim();
  const s = raw.startsWith("squad_") ? raw.replace("squad_", "") : raw;
  if (s === "1") return "الفرقة الأولى";
  if (s === "2") return "الفرقة الثانية";
  if (s === "3") return "الفرقة الثالثة";
  if (s === "4") return "الفرقة الرابعة";
  return "";
}

export function resolveRuleBody(ruleObj) {
  if (!ruleObj || typeof ruleObj !== "object") return "";
  return String(ruleObj.body || ruleObj.text || "").trim();
}

export function resolveEntryImage(entryObj) {
  if (!entryObj || typeof entryObj !== "object") return "";
  return String(entryObj.image || entryObj.imageUrl || entryObj.photo || "").trim();
}

export function formatAudienceScopeText(item, {
  scopeKey = "inviteScope",
  squadKey = "inviteSquad",
  rankKey = "inviteRank",
  idsKey = "invitedMemberIds",
  membersMap = {},
  prefix = "المستهدفون"
} = {}) {
  const scope = item?.[scopeKey] || "all";
  if (scope === "squad") {
    const sqLabel = formatSquadLabel(item?.[squadKey] || "") || "غير محددة";
    return `${prefix}: فرقة (${sqLabel})`;
  }
  if (scope === "rank") {
    return `${prefix}: رتبة (${normalizeHomuRank(item?.[rankKey] || "")})`;
  }
  if (scope === "members") {
    const ids = Array.isArray(item?.[idsKey]) ? item[idsKey] : [];
    const names = ids.map((id) => membersMap?.[id]?.name || id).filter(Boolean);
    return `${prefix}: أشخاص محددون (${names.length ? names.join("، ") : "لا يوجد"})`;
  }
  return `${prefix}: الكل (جميع الأعضاء)`;
}

export function xpRequiredForLevel(level) {
  const lvl = Math.max(0, Math.min(MAX_LEVEL, Number(level) || 0));
  if (lvl <= 0) return 0;
  return Math.round((lvl * (lvl + 1) / 2) * XP_PER_LEVEL_STEP);
}

export function calcLevelFromXp(xpRaw) {
  const xp = Math.max(0, Number(xpRaw) || 0);
  let level = 0;
  for (let lvl = 1; lvl <= MAX_LEVEL; lvl++) {
    if (xp >= xpRequiredForLevel(lvl)) level = lvl;
    else break;
  }
  const currentFloorXp = xpRequiredForLevel(level);
  const nextFloorXp = level >= MAX_LEVEL ? currentFloorXp : xpRequiredForLevel(level + 1);
  const span = Math.max(1, nextFloorXp - currentFloorXp);
  const progressPct = level >= MAX_LEVEL
    ? 100
    : Math.max(0, Math.min(100, Math.round(((xp - currentFloorXp) / span) * 100)));

  let tierTag = "مبتدئ";
  if (level >= 60) tierTag = "نخبة هومو (60–75)";
  else if (level >= 45) tierTag = "مخضرم (45–59)";
  else if (level >= 30) tierTag = "متقدم (30–44)";
  else if (level >= 15) tierTag = "نشط (15–29)";
  else if (level >= 1) tierTag = "صاعد (1–14)";

  return { xp, level, maxLevel: MAX_LEVEL, progressPct, tierTag };
}

export function getSavedSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

export function saveSession(memberId, contact, authUid = "") {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    memberId,
    contact: normContact(contact),
    authUid: String(authUid || "")
  }));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(ADMIN_LOCAL_KEY);
}

export function resolveCurrentMember(membersMap) {
  const sess = getSavedSession();
  if (!sess || !membersMap) return null;

  const direct = membersMap[sess.memberId];
  if (direct) {
    const uidMatch = sess.authUid && direct.authUid === sess.authUid;
    const contactMatch = sess.contact && normContact(direct.contact) === sess.contact;
    if (uidMatch || contactMatch) {
      return { id: sess.memberId, ...direct };
    }
  }

  for (const [id, item] of Object.entries(membersMap)) {
    if (!item) continue;
    const uidMatch = sess.authUid && item.authUid === sess.authUid;
    const contactMatch = sess.contact && normContact(item.contact) === sess.contact;
    if (uidMatch || contactMatch) {
      saveSession(id, item.contact, item.authUid || sess.authUid || "");
      return { id, ...item };
    }
  }

  return null;
}

export function resolveAdminAccess(currentMember) {
  if (currentMember && currentMember.isAdmin === true) return true;
  return localStorage.getItem(ADMIN_LOCAL_KEY) === "1";
}

export async function recordHomuArchiveLog(category, title, detail, imageUrl = "") {
  try {
    const newRef = push(ref(db, "homu_state/archive_logs"));
    const payload = {
      category: category || "تغيير",
      title: title || "",
      detail: detail || "",
      time: new Date().toLocaleString("ar-IQ"),
      ts: Date.now()
    };
    if (imageUrl && String(imageUrl).trim()) {
      payload.image = String(imageUrl).trim();
    }
    await set(newRef, payload);
  } catch (_) {}
}

export async function deleteMemberAccount(memberId, memberObj = null, { removedByAdmin = false } = {}) {
  if (!memberId) return false;
  const labelName = (memberObj && memberObj.name) ? memberObj.name : memberId;
  await remove(ref(db, `homu_state/members/${memberId}`));
  await recordHomuArchiveLog(
    "الأعضاء",
    removedByAdmin ? "طرد وحذف حساب عضو" : "حذف حساب نهائي",
    removedByAdmin
      ? `تم حذف وطرد حساب العضو (${labelName}) نهائياً بواسطة الإدارة.`
      : `قام العضو (${labelName}) بحذف حسابه نهائياً.`
  );
  return true;
}

export function renderAvatarHtml(avatarUrl, name, sizeClass = "avatar-md") {
  const cleanUrl = String(avatarUrl || "").trim();
  if (cleanUrl && (cleanUrl.startsWith("data:image/") || cleanUrl.startsWith("http://") || cleanUrl.startsWith("https://") || cleanUrl.startsWith("./"))) {
    return `<img src="${escapeHtml(cleanUrl)}" alt="${escapeHtml(name || "عضو")}" class="${sizeClass}" />`;
  }
  const letter = escapeHtml((String(name || "H").trim().charAt(0) || "H").toUpperCase());
  const dim = sizeClass === "avatar-sm" ? "30px" : sizeClass === "avatar-lg" ? "78px" : "46px";
  const font = sizeClass === "avatar-sm" ? "0.85rem" : sizeClass === "avatar-lg" ? "1.6rem" : "1.1rem";
  return `<span class="avatar-fallback" style="width:${dim};height:${dim};font-size:${font};">${letter}</span>`;
}

export function renderRankBadge(rank) {
  const label = normalizeHomuRank(rank);
  const w = getHomuRankWeight(label);
  return `<span class="rank-badge rank-${w}">${escapeHtml(label)}</span>`;
}

export function mountDrawerAndShell({ activePage, currentMember, isAdmin, onLogout }) {
  const navItems = [
    { href: "./index.html", label: "الرئيسية (القوانين والهرم)", id: "home" },
    { href: "./news.html", label: "الأخبار واللقاءات والحضور", id: "news" },
    { href: "./meetings.html", label: "اللقاءات والمدعوون", id: "meetings" },
    { href: "./members.html", label: "أعضاء عصابة هومو", id: "members" },
    { href: "./missions.html", label: "المهام واللفل (0–75)", id: "missions" },
    { href: "./history.html", label: "سجل وتاريخ عصابة هومو", id: "history" },
    { href: "./id-card.html", label: "هوية العضوية", id: "idcard" },
    { href: "./archive.html", label: "الأرشيف الكامل", id: "archive" },
    { href: "./rules.html", label: "صفحة القوانين", id: "rules" },
    { href: "./profile.html", label: "ملفي الشخصي", id: "profile" },
    { href: "./auth.html", label: "الدخول / الانضمام", id: "auth" }
  ];
  if (isAdmin) {
    navItems.push({ href: "./admin.html", label: "لوحة الإدارة", id: "admin" });
  }

  let drawer = document.getElementById("homuSideDrawer");
  let backdrop = document.getElementById("homuDrawerBackdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "homuDrawerBackdrop";
    backdrop.className = "drawer-backdrop";
    document.body.appendChild(backdrop);
  }
  if (!drawer) {
    drawer = document.createElement("aside");
    drawer.id = "homuSideDrawer";
    drawer.className = "side-drawer";
    document.body.appendChild(drawer);
  }

  const deleteOwnAccountHtml = currentMember && currentMember.id
    ? `<button type="button" id="deleteMyAccountBtn" class="drawer-link drawer-link-danger">حذف الحساب نهائياً</button>`
    : "";

  drawer.innerHTML = `
    <div class="drawer-head">
      <strong>أقسام عصابة هومو</strong>
      <button type="button" id="closeDrawerBtn" class="drawer-close">✕</button>
    </div>
    <div class="drawer-links">
      ${navItems.map((it) => `
        <a href="${it.href}" class="drawer-link ${it.id === activePage ? "active" : ""}">${escapeHtml(it.label)}</a>
      `).join("")}
      ${deleteOwnAccountHtml}
    </div>
  `;

  const openDrawer = () => {
    drawer.classList.add("open");
    backdrop.classList.add("open");
  };
  const closeDrawer = () => {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
  };

  const toggleBtn = document.getElementById("menuToggleBtn");
  if (toggleBtn) toggleBtn.onclick = openDrawer;
  document.getElementById("closeDrawerBtn").onclick = closeDrawer;
  backdrop.onclick = closeDrawer;

  if (!window.__homuDrawerEscBound) {
    window.__homuDrawerEscBound = true;
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        const d = document.getElementById("homuSideDrawer");
        const b = document.getElementById("homuDrawerBackdrop");
        if (d) d.classList.remove("open");
        if (b) b.classList.remove("open");
      }
    });
  }

  const delBtn = document.getElementById("deleteMyAccountBtn");
  if (delBtn && currentMember && currentMember.id) {
    delBtn.onclick = async () => {
      const ok = confirm("هل أنت متأكد من حذف حسابك نهائياً من عصابة هومو؟ لا يمكن التراجع عن هذا الإجراء.");
      if (!ok) return;
      delBtn.disabled = true;
      delBtn.textContent = "جاري الحذف...";
      try {
        await deleteMemberAccount(currentMember.id, currentMember, { removedByAdmin: false });
        try {
          const authMod = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
          const authInst = authMod.getAuth(app);
          if (authInst.currentUser) await authMod.signOut(authInst);
        } catch (_) {}
        clearSession();
        closeDrawer();
        location.href = "./auth.html";
      } catch (_) {
        delBtn.disabled = false;
        delBtn.textContent = "حذف الحساب نهائياً";
        alert("تعذر حذف الحساب حالياً، حاول مرة أخرى.");
      }
    };
  }

  const userBar = document.getElementById("userBar");
  if (userBar) {
    if (currentMember) {
      const st = calcLevelFromXp(currentMember.xp || 0);
      const lvlHtml = isRankExemptFromLevels(currentMember.rank) ? "" : `<span class="lvl-pill">لفل ${st.level}</span>`;
      const sqHtml = formatSquadLabel(currentMember.squad) ? `<span class="badge-squad">${escapeHtml(formatSquadLabel(currentMember.squad))}</span>` : "";
      userBar.innerHTML = `
        ${renderAvatarHtml(currentMember.avatar, currentMember.name, "avatar-sm")}
        <strong>${escapeHtml(currentMember.name)}</strong>
        ${renderRankBadge(currentMember.rank)}
        ${sqHtml}
        ${lvlHtml}
        <button type="button" class="btn-sec" style="padding:4px 9px;" id="shellLogoutBtn">خروج</button>
      `;
      document.getElementById("shellLogoutBtn").onclick = () => {
        if (onLogout) {
          onLogout();
        } else {
          clearSession();
          location.reload();
        }
      };
    } else {
      userBar.innerHTML = `<a href="./auth.html" class="btn-sec" style="text-decoration:none; padding:5px 10px;">دخول / انضمام</a>`;
    }
  }
}

export function compressAvatarFile(file, maxDim = 160, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("تعذر قراءة الصورة"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ملف الصورة غير صالح"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let w = img.width, h = img.height;
        if (w > h) {
          if (w > maxDim) { h = Math.round((h * maxDim) / w); w = maxDim; }
        } else if (h > maxDim) {
          w = Math.round((w * maxDim) / h); h = maxDim;
        }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
