// ค่าคงที่และตัวเลือกที่ใช้ร่วมกันระหว่าง panel / background / overlay
export const EXT_ID = "com.imagefx.reveal";
export const CH_SHOW = EXT_ID + "/show";
export const CH_CLOSE = EXT_ID + "/close";
export const CH_PING = EXT_ID + "/ping";
export const CH_PONG = EXT_ID + "/pong";
export const MODAL_ID = EXT_ID + "/modal";
export const CH_ACK = EXT_ID + "/ack";
export const CH_PICK = EXT_ID + "/pick";
export const CH_PICKED = EXT_ID + "/picked";
export const PANEL_ID = EXT_ID + "/panel";
export const VERSION = "1.7.0";

// ลองโหลด SDK จากหลาย CDN ตามลำดับ (กันกรณีบางเครือข่าย/แอดบล็อกบล็อกเจ้าใดเจ้าหนึ่ง)
export const SDK_URLS = [
  "https://esm.sh/@owlbear-rodeo/sdk@3",
  "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3/+esm",
  "https://unpkg.com/@owlbear-rodeo/sdk@3?module",
];
export const sdkState = { url: "", errors: [] };

export async function loadSdk() {
  if (window.__OBR_BOOT) { sdkState.url = "esm.sh(static)"; return window.__OBR_BOOT; }
  for (const url of SDK_URLS) {
    try {
      const mod = await Promise.race([
        import(url),
        new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 7000)),
      ]);
      const OBR = mod.default || mod.OBR;
      if (OBR) { sdkState.url = new URL(url).hostname; return OBR; }
    } catch (e) {
      console.warn("[ImageFX] โหลด SDK ไม่สำเร็จ:", url, e);
      sdkState.errors.push(new URL(url).hostname + ": " + ((e && e.message) || e));
    }
  }
  return null;
}

// รอจน Owlbear พร้อมใช้งาน (มีเวลาจำกัด)
export function whenReady(OBR, ms = 10000) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("Owlbear ไม่ตอบสนอง (ยังไม่พร้อมใช้งาน)")), ms);
    OBR.onReady(() => { clearTimeout(t); resolve(); });
  });
}

export const OPTIONS = {
  entrance: [
    ["fade", "ค่อยๆ ปรากฏ"],
    ["zoom", "ซูมเข้า"],
    ["jumpscare", "Jump Scare (พุ่งใส่จอ)"],
    ["rise", "ผุดขึ้นจากหมอก"],
    ["materialize", "ค่อยๆ ชัดจากเบลอ"],
    ["slideLeft", "เลื่อนจากซ้าย"],
    ["slideRight", "เลื่อนจากขวา"],
    ["slideUp", "เลื่อนขึ้นจากด้านล่าง"],
    ["drop", "ตกลงมากระแทก"],
    ["flip", "พลิกเข้ามา"],
    ["spin", "หมุนเข้ามา"],
    ["glitch", "กระตุกแบบ Glitch"],
  ],
  loop: [
    ["none", "ไม่มี"],
    ["float", "ลอยขึ้นลง"],
    ["breathe", "หายใจเบาๆ"],
    ["pulse", "เต้นเป็นจังหวะ"],
    ["heartbeat", "หัวใจเต้น"],
    ["tremble", "สั่นระริก"],
    ["flicker", "ไฟกะพริบ"],
    ["sway", "โยกเอน"],
    ["glitch", "Glitch เป็นช่วงๆ"],
  ],
  filter: [
    ["none", "ไม่มี"],
    ["horror", "สยองขวัญ (ซีด+แดง)"],
    ["blood", "เลือดสาด"],
    ["noir", "ขาวดำ"],
    ["sepia", "ภาพเก่า"],
    ["ghost", "วิญญาณโปร่งแสง"],
    ["fire", "เปลวไฟ"],
    ["ice", "น้ำแข็ง"],
    ["holy", "แสงศักดิ์สิทธิ์"],
    ["poison", "พิษเขียว"],
    ["vhs", "VHS แยกสี"],
    ["neon", "นีออน"],
  ],
  particles: [
    ["none", "ไม่มี"],
    ["embers", "ประกายไฟ"],
    ["snow", "หิมะ"],
    ["blood", "เลือดหยด"],
    ["rain", "ฝน"],
    ["ash", "เถ้าถ่าน"],
    ["sparkles", "ประกายระยิบ"],
    ["wisps", "ลูกไฟวิญญาณ"],
    ["spores", "สปอร์พิษ"],
  ],
  backdrop: [
    ["none", "ไม่มี (โปร่งใส)"],
    ["dim", "มืดจาง"],
    ["black", "ดำสนิท"],
    ["blood", "แดงเลือด"],
    ["cold", "น้ำเงินเย็น"],
    ["holy", "ทองศักดิ์สิทธิ์"],
    ["toxic", "เขียวพิษ"],
    ["purple", "ม่วงลึกลับ"],
    ["fire", "ส้มเพลิง"],
  ],
  sound: [
    ["none", "ไม่มีเสียง"],
    ["sting", "เสียงตกใจ (Jump Scare)"],
    ["impact", "ตูมกระแทก"],
    ["thunder", "ฟ้าร้อง"],
    ["chime", "ระฆังศักดิ์สิทธิ์"],
    ["whoosh", "วูบ"],
    ["glitch", "สัญญาณเพี้ยน"],
    ["heartbeat", "หัวใจเต้น (วนซ้ำ)"],
    ["wind", "ลมหอน (วนซ้ำ)"],
    ["drone", "เสียงอึมครึม (วนซ้ำ)"],
    ["custom", "🎵 เสียงของฉัน (ใส่ไฟล์/ลิงก์เอง)"],
  ],
  overlays: [
    ["vignette", "ขอบมืด"],
    ["fog", "หมอกลอย"],
    ["scanlines", "เส้นสแกน"],
    ["noise", "สัญญาณรบกวน"],
    ["flash", "แฟลชตอนปรากฏ"],
    ["shake", "จอสั่น"],
    ["lightning", "ฟ้าแลบ"],
    ["redpulse", "ขอบแดงเต้นตามจังหวะ"],
  ],
};

export const DEFAULTS = {
  src: "",
  caption: "",
  entrance: "fade",
  loop: "none",
  filter: "none",
  particles: "none",
  backdrop: "dim",
  overlays: ["vignette"],
  size: 70,
  duration: 6,
  closable: true,
  all: false,
  sound: "none",
  volume: 70,
  soundUrl: "",
  soundLoop: false,
};

// พรีเซ็ต: กดครั้งเดียวตั้งค่าเอฟเฟกต์ให้เข้ากับธีมของรูป
export const PRESETS = [
  { id: "plain", label: "🖼️ ธรรมดา", cfg: { entrance: "fade", loop: "none", filter: "none", particles: "none", backdrop: "dim", overlays: ["vignette"], duration: 6 } },
  { id: "horror", label: "👻 สยองขวัญ", cfg: { entrance: "rise", loop: "flicker", filter: "horror", particles: "ash", backdrop: "blood", overlays: ["vignette", "fog", "noise", "redpulse"], duration: 8 } },
  { id: "jumpscare", label: "😱 Jump Scare", cfg: { entrance: "jumpscare", loop: "tremble", filter: "blood", particles: "none", backdrop: "black", overlays: ["flash", "shake", "noise"], duration: 3 } },
  { id: "ghost", label: "🌫️ วิญญาณ", cfg: { entrance: "materialize", loop: "float", filter: "ghost", particles: "wisps", backdrop: "cold", overlays: ["fog", "vignette"], duration: 8 } },
  { id: "demon", label: "🔥 ปีศาจ/ไฟ", cfg: { entrance: "drop", loop: "pulse", filter: "fire", particles: "embers", backdrop: "fire", overlays: ["shake", "flash", "vignette"], duration: 7 } },
  { id: "boss", label: "👑 บอสโผล่", cfg: { entrance: "zoom", loop: "heartbeat", filter: "blood", particles: "embers", backdrop: "black", overlays: ["shake", "flash", "vignette", "lightning"], duration: 8 } },
  { id: "holy", label: "✨ ศักดิ์สิทธิ์", cfg: { entrance: "fade", loop: "breathe", filter: "holy", particles: "sparkles", backdrop: "holy", overlays: ["vignette"], duration: 7 } },
  { id: "ice", label: "❄️ น้ำแข็ง", cfg: { entrance: "zoom", loop: "float", filter: "ice", particles: "snow", backdrop: "cold", overlays: ["fog", "vignette"], duration: 7 } },
  { id: "poison", label: "☠️ พิษ/โรคระบาด", cfg: { entrance: "rise", loop: "sway", filter: "poison", particles: "spores", backdrop: "toxic", overlays: ["fog", "vignette", "noise"], duration: 7 } },
  { id: "mystery", label: "🕵️ ลึกลับ/นัวร์", cfg: { entrance: "fade", loop: "none", filter: "noir", particles: "rain", backdrop: "dim", overlays: ["vignette", "noise", "lightning"], duration: 7 } },
  { id: "cyber", label: "🤖 Glitch/ไซเบอร์", cfg: { entrance: "glitch", loop: "glitch", filter: "vhs", particles: "none", backdrop: "dim", overlays: ["scanlines", "noise", "flash"], duration: 6 } },
];

// เสียงที่เข้ากับแต่ละพรีเซ็ต
const PRESET_SOUND = { plain: "none", horror: "wind", jumpscare: "sting", ghost: "wind", demon: "impact", boss: "impact", holy: "chime", ice: "wind", poison: "drone", mystery: "thunder", cyber: "glitch" };
PRESETS.forEach((p) => (p.cfg.sound = PRESET_SOUND[p.id] || "none"));

export function keys(name) {
  return OPTIONS[name].map((o) => o[0]);
}

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

// ตรวจและทำความสะอาดค่าทุกครั้งก่อนใช้ (กันค่าแปลกๆ จาก broadcast)
export function sanitize(c) {
  c = c && typeof c === "object" ? c : {};
  const pick = (name, def) => (keys(name).includes(c[name]) ? c[name] : def);
  const url = (v) => (typeof v === "string" && v.length <= 1500 && /^https?:\/\//i.test(v) ? v : "");
  const soundUrl = url(c.soundUrl);
  let sound = pick("sound", DEFAULTS.sound);
  if (sound === "custom" && !soundUrl) sound = "none"; // เลือกเสียงของฉันแต่ไม่มีลิงก์ = ไม่เล่น
  return {
    // ข้อความ broadcast จำกัด 16KB จึงจำกัดความยาวลิงก์ไว้
    src: url(c.src),
    sound,
    soundUrl,
    soundLoop: c.soundLoop === true,
    volume: clamp(Number.isFinite(Number(c.volume)) ? Number(c.volume) : DEFAULTS.volume, 0, 100),
    caption: String(c.caption || "").slice(0, 120),
    entrance: pick("entrance", DEFAULTS.entrance),
    loop: pick("loop", DEFAULTS.loop),
    filter: pick("filter", DEFAULTS.filter),
    particles: pick("particles", DEFAULTS.particles),
    backdrop: pick("backdrop", DEFAULTS.backdrop),
    overlays: Array.isArray(c.overlays) ? c.overlays.filter((o) => keys("overlays").includes(o)) : [],
    size: clamp(Number(c.size) || DEFAULTS.size, 20, 100),
    duration: clamp(Number(c.duration) || 0, 0, 120),
    closable: c.closable !== false,
    all: c.all === true,
    // รหัสคำสั่ง ใช้จับคู่กับข้อความยืนยันจากตัวรับคำสั่ง
    rid: typeof c.rid === "string" ? c.rid.slice(0, 40) : "",
    // null = ส่งให้ทุกคน, array = ส่งเฉพาะ player id ที่อยู่ในรายการ
    targets: Array.isArray(c.targets)
      ? c.targets.filter((x) => typeof x === "string" && x.length > 0 && x.length <= 100).slice(0, 60)
      : null,
  };
}

// สร้าง URL ของหน้า overlay (เป็น absolute เสมอ ใช้ได้ทุกที่ที่ host)
export function overlayUrl(cfg) {
  const base = new URL("overlay.html", import.meta.url).href;
  const { targets, ...rest } = cfg; // รายชื่อผู้รับไม่จำเป็นต่อหน้าแสดงผล ตัดออกให้ลิงก์สั้นลง
  return base + "?d=" + encodeURIComponent(JSON.stringify(rest));
}
