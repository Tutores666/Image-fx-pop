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
export const CH_LIVE = EXT_ID + "/live";
export const CH_TOKEN = EXT_ID + "/token";
export const PANEL_ID = EXT_ID + "/panel";
export const VERSION = "1.31.0";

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
    ["fogIn", "โผล่ออกจากหมอกหนา"],
    ["creep", "คืบคลานเข้ามาจากความมืด (ช้า)"],
    ["wipe", "เปิดม่านจากซ้ายไปขวา"],
    ["iris", "วงกลมขยายจากกลางจอ"],
    ["warp", "บิดเบือนมิติ (ภาพคลื่นแล้วนิ่ง)"],
    ["ripple", "คลื่นกระเพื่อมใหญ่"],
    ["vortex", "วังวนดูดเข้ามา"],
    ["portal", "ประตูมิติเปิดออก"],
    ["shatter", "เศษภาพรวมตัวกัน"],
    ["blinds", "JRPG · ม่านบานเกล็ดเปิดศึก"],
    ["cutin", "JRPG · คัทอินฟันทแยง (Persona)"],
    ["beam", "JRPG · ลำแสงอัญเชิญ"],
    ["pixel", "JRPG · พิกเซลค่อยๆ ชัด (16 บิต)"],
  ],
  exitFx: [
    ["fade", "ค่อยๆ จางหาย"],
    ["blackhole", "หลุมดำกลืนภาพ"],
    ["vortex", "วังวนดูดหาย"],
    ["warp", "บิดเบือนแล้วสลาย"],
    ["shatter", "ภาพแตกกระจายเหมือนกระจก"],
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
    ["creepLoop", "ค่อยๆ ขยับเข้าใกล้ (ช้ามาก)"],
    ["eerie", "เอียงไปมาน่าขนลุก"],
    ["jrpgidle", "JRPG · ยืนกระดิกแบบเกมเก่า"],
    ["lunge", "JRPG · พร้อมรบ (พุ่งเข้าถอยออก)"],
    ["lowhp", "JRPG · HP ใกล้หมด (แดงสั่น)"],
    ["casting", "JRPG · กำลังร่ายเวท (เรืองแสง)"],
    ["hitflash", "JRPG · โดนโจมตี (แฟลชสะบัด)"],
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
    ["shadow", "เงาดำ (เห็นแต่เงา)"],
    ["shadowReveal", "เงาดำ → ค่อยๆ เผยโฉม"],
    ["petrify", "JRPG · กลายเป็นหิน"],
    ["gold", "JRPG · ทองคำ/สมบัติ"],
    ["darkaura", "JRPG · ออร่าความมืด"],
    ["berserk", "JRPG · คลั่ง (แดงเดือด)"],
    ["crystal", "JRPG · คริสตัลฟ้า"],
  ],
  captionFont: [
    ["auto", "ตามธีม (ค่าเริ่มต้น)"],
    ["mitr", "มิตร (หนา ตัวโต)"],
    ["chonburi", "ชลบุรี (หนาคลาสสิก)"],
    ["pridi", "ปริดี (มีหัว เรียบหรู)"],
    ["sriracha", "ศรีราชา (ลายมือ)"],
    ["itim", "อิติม (ลายมือกลม)"],
    ["creepster", "Creepster (สยอง · อังกฤษ)"],
    ["nosifer", "Nosifer (เลือดหยด · อังกฤษ)"],
    ["specialelite", "Special Elite (พิมพ์ดีด · อังกฤษ)"],
    ["cinzel", "Cinzel (โบราณ · อังกฤษ)"],
    ["orbitron", "Orbitron (ไซเบอร์ · อังกฤษ)"],
    ["pressstart", "JRPG · Press Start 2P (พิกเซลเกมเก่า)"],
    ["dotgothic", "JRPG · DotGothic16 (พิกเซลญี่ปุ่น)"],
    ["pixelify", "JRPG · Pixelify Sans (พิกเซลนุ่ม)"],
    ["vt323", "JRPG · VT323 (หน้าจอเทอร์มินัล)"],
    ["silkscreen", "JRPG · Silkscreen (พิกเซลเรียบ)"],
    ["medieval", "JRPG · MedievalSharp (อัศวินยุคกลาง)"],
    ["uncial", "JRPG · Uncial Antiqua (เวทมนตร์โบราณ)"],
    ["cinzeldeco", "JRPG · Cinzel Decorative (ชื่อบอส/ตำนาน)"],
    ["metamorphous", "JRPG · Metamorphous (แฟนตาซีหรู)"],
    ["almendra", "JRPG · Almendra (เทพนิยาย)"],
    ["pirata", "JRPG · Pirata One (โกธิค)"],
    ["zenantique", "JRPG · Zen Antique (ญี่ปุ่นคลาสสิก)"],
    ["reggae", "JRPG · Reggae One (ญี่ปุ่นหนาเท่)"],
    ["dela", "JRPG · Dela Gothic One (หนาสะใจ)"],
    ["yusei", "JRPG · Yusei Magic (พู่กันมาร์กเกอร์)"],
    ["rocknroll", "JRPG · RocknRoll One (อนิเมะป๊อป)"],
    ["kanit", "JRPG · Kanit เอียง (ชื่อสกิล · ไทยได้)"],
    ["chakra", "JRPG · Chakra Petch (ไซไฟเกม · ไทยได้)"],
  ],
  captionAnim: [
    ["fade", "ค่อยๆ ปรากฏ"],
    ["type", "พิมพ์ทีละตัวอักษร"],
    ["rise", "ลอยขึ้น"],
    ["blur", "เบลอแล้วชัด"],
    ["zoom", "ซูมเข้า"],
    ["slam", "กระแทกลงมา"],
    ["glitch", "สัญญาณเพี้ยน"],
    ["flicker", "ไฟกะพริบ"],
    ["dq", "JRPG · กล่องบทสนทนา (พิมพ์ + ลูกศร ▼)"],
    ["pop", "JRPG · ตัวอักษรเด้งทีละตัว"],
    ["wave", "JRPG · ตัวอักษรลอยเป็นคลื่น"],
    ["tremble", "JRPG · ตัวอักษรสั่นกลัว"],
    ["fall", "JRPG · ตัวอักษรร่วงลงมากระเด้ง"],
    ["damage", "JRPG · เลขดาเมจเด้ง"],
    ["shine", "JRPG · ทองประกายวิบ"],
    ["rainbow", "JRPG · สายรุ้งไล่สี"],
    ["title", "JRPG · ไตเติลเกม (ขีดเส้นใต้)"],
    ["banner", "JRPG · แถบชื่อสกิล / บอส"],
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
    ["stars4", "JRPG · ประกายดาวสี่แฉก"],
    ["runes", "JRPG · อักขระรูนลอยขึ้น"],
    ["feathers", "JRPG · ขนนกร่วง"],
    ["confetti", "JRPG · กระดาษสีฉลองชัย"],
    ["fireflies", "JRPG · หิ่งห้อย"],
    ["petals", "กลีบดอกไม้ร่วง"],
    ["leaves", "ใบไม้ร่วง"],
    ["dust", "ฝุ่นลอยในแสง"],
    ["bubbles", "ฟองอากาศ"],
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
    ["jrpgblue", "JRPG · น้ำเงินหน้าต่างเกม"],
    ["royal", "JRPG · ทองราชวงศ์"],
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
    ["custom", "เสียงของฉัน (ใส่ไฟล์/ลิงก์เอง)"],
    ["fanfare", "JRPG · แฟนแฟร์ชัยชนะ"],
    ["levelup", "JRPG · เลเวลอัป"],
    ["itemget", "JRPG · ได้ไอเทม"],
    ["coin", "JRPG · เหรียญ"],
    ["chest", "JRPG · เปิดหีบสมบัติ"],
    ["battlestart", "JRPG · เริ่มศึก (Encounter)"],
    ["slash", "JRPG · ฟันดาบ"],
    ["crit", "JRPG · คริติคอลฮิต"],
    ["heal", "JRPG · ฮีลฟื้นฟู"],
    ["magic", "JRPG · ร่ายเวทมนตร์"],
    ["fire", "JRPG · เวทไฟ"],
    ["ice", "JRPG · เวทน้ำแข็ง"],
    ["bolt", "JRPG · เวทสายฟ้า"],
    ["gameover", "JRPG · เกมโอเวอร์"],
    ["save", "JRPG · คริสตัลเซฟ"],
    ["menu", "JRPG · เมนูกดเลือก"],
    ["error", "JRPG · ทำไม่ได้ (บัซเซอร์)"],
    ["partyjoin", "JRPG · เพื่อนร่วมปาร์ตี้"],
    ["bossalarm", "JRPG · ไซเรนบอส (วนซ้ำ)"],
    ["dungeon", "JRPG · ดันเจี้ยนอึมครึม (วนซ้ำ)"],
    ["town", "JRPG · กล่องดนตรีเมือง (วนซ้ำ)"],
    ["battle", "JRPG · ดนตรีสู้ 8 บิต (วนซ้ำ)"],
  ],
  sound2: [
    ["none", "ไม่ซ้อน"],
    ["fanfare", "JRPG · แฟนแฟร์ชัยชนะ"],
    ["levelup", "JRPG · เลเวลอัป"],
    ["itemget", "JRPG · ได้ไอเทม"],
    ["coin", "JRPG · เหรียญ"],
    ["chest", "JRPG · เปิดหีบสมบัติ"],
    ["battlestart", "JRPG · เริ่มศึก (Encounter)"],
    ["slash", "JRPG · ฟันดาบ"],
    ["crit", "JRPG · คริติคอลฮิต"],
    ["heal", "JRPG · ฮีลฟื้นฟู"],
    ["magic", "JRPG · ร่ายเวทมนตร์"],
    ["fire", "JRPG · เวทไฟ"],
    ["ice", "JRPG · เวทน้ำแข็ง"],
    ["bolt", "JRPG · เวทสายฟ้า"],
    ["gameover", "JRPG · เกมโอเวอร์"],
    ["save", "JRPG · คริสตัลเซฟ"],
    ["menu", "JRPG · เมนูกดเลือก"],
    ["error", "JRPG · ทำไม่ได้ (บัซเซอร์)"],
    ["partyjoin", "JRPG · เพื่อนร่วมปาร์ตี้"],
    ["bossalarm", "JRPG · ไซเรนบอส (วนซ้ำ)"],
    ["dungeon", "JRPG · ดันเจี้ยนอึมครึม (วนซ้ำ)"],
    ["town", "JRPG · กล่องดนตรีเมือง (วนซ้ำ)"],
    ["battle", "JRPG · ดนตรีสู้ 8 บิต (วนซ้ำ)"],
    ["sting", "เสียงตกใจ (Jump Scare)"],
    ["impact", "ตูมกระแทก"],
    ["thunder", "ฟ้าร้อง"],
    ["chime", "ระฆังศักดิ์สิทธิ์"],
    ["whoosh", "วูบ"],
    ["glitch", "สัญญาณเพี้ยน"],
  ],
  overlays: [
    ["vignette", "ขอบมืด"],
    ["grade", "โทนสีหนัง ส้ม-เขียวน้ำทะเล"],
    ["bloom", "แสงฟุ้งเรืองนุ่ม (Bloom)"],
    ["lightleak", "แสงรั่วฟิล์ม"],
    ["chroma", "สีเหลื่อมขอบจอ (Chromatic)"],
    ["fog", "หมอกลอย (หลังรูป)"],
    ["fogheavy", "หมอกหนาลอยผ่านหน้ารูป"],
    ["fogfloor", "หมอกคลุมพื้นด้านล่าง"],
    ["scanlines", "เส้นสแกน"],
    ["noise", "สัญญาณรบกวน"],
    ["flash", "แฟลชตอนปรากฏ"],
    ["shake", "จอสั่น"],
    ["lightning", "ฟ้าแลบ"],
    ["redpulse", "ขอบแดงเต้นตามจังหวะ"],
    ["glitchcam", "ภาพกระตุกแบบกล้องเสีย"],
    ["cctv", "กล้องวงจรปิด"],
    ["oldfilm", "ฟิล์มหนังเก่า"],
    ["letterbox", "แถบดำแบบหนัง"],
    ["godrays", "ลำแสงส่องลงมา"],
    ["strobe", "ไฟกะพริบ"],
    ["spiral", "วังวนมิติด้านหลัง"],
    ["echo", "ภาพซ้อนเหลื่อมมิติ"],
    ["magiccircle", "JRPG · วงเวทมนตร์หมุนด้านหลัง"],
    ["speedlines", "JRPG · เส้นสปีดพุ่งออกกลางจอ"],
    ["sunburst", "JRPG · รัศมีตะวันหมุน"],
    ["jrpgframe", "JRPG · กรอบหน้าต่างเกมสีน้ำเงิน"],
  ],
  soundSync: [
    ["auto", "อัตโนมัติ (เสียงของฉันเริ่มทันที)"],
    ["now", "เริ่มทันทีที่กดโชว์"],
    ["impact", "เริ่มตรงจังหวะกระแทกของอนิเมชัน"],
  ],
};

// หมวดหมู่ของตัวเลือกในแต่ละช่อง (ตัวเลือกที่ป้ายขึ้นต้นด้วย "JRPG · " จะเข้าหมวด 🎮 JRPG อัตโนมัติ)
export const JRPG_GROUP = "🎮 JRPG";
export const OPTION_GROUPS = {
  entrance: [["✨ พื้นฐาน", ["fade", "zoom", "rise", "materialize", "slideLeft", "slideRight", "slideUp", "wipe", "iris"]], ["💀 ตกใจ / สยอง", ["jumpscare", "drop", "flip", "spin", "fogIn", "creep", "glitch"]], ["🌀 มิติ / วาร์ป", ["warp", "ripple", "vortex", "portal", "shatter"]]],
  loop: [["✨ พื้นฐาน", ["none", "float", "breathe", "pulse", "sway"]], ["💀 สยอง / ตื่นเต้น", ["heartbeat", "tremble", "flicker", "glitch", "creepLoop", "eerie"]]],
  filter: [["✨ พื้นฐาน", ["none", "noir", "sepia"]], ["💀 สยอง / เลือด", ["horror", "blood", "ghost", "poison", "vhs"]], ["🔮 ธาตุ / เวทมนตร์", ["fire", "ice", "holy", "neon"]], ["🕴️ เงา", ["shadow", "shadowReveal"]]],
  particles: [["✨ พื้นฐาน", ["none"]], ["🌦️ ธรรมชาติ", ["snow", "rain", "leaves", "petals", "dust", "bubbles"]], ["💀 สยอง", ["blood", "ash", "spores"]], ["🔮 เวทมนตร์", ["embers", "sparkles", "wisps"]]],
  backdrop: [["✨ พื้นฐาน", ["none", "dim", "black"]], ["🎨 สี", ["blood", "cold", "holy", "toxic", "purple", "fire"]]],
  overlays: [["🌫️ บรรยากาศ", ["vignette", "fog", "fogheavy", "fogfloor", "godrays"]], ["🎬 ซีนีมาติก", ["grade", "bloom", "lightleak", "chroma"]], ["📺 จอ / ฟิล์ม", ["scanlines", "noise", "cctv", "oldfilm", "letterbox", "glitchcam"]], ["💥 แสง / กระแทก", ["flash", "shake", "lightning", "redpulse", "strobe"]], ["🌀 มิติ", ["spiral", "echo"]]],
  exitFx: [["✨ ทั่วไป", ["fade"]], ["🌀 มิติ", ["blackhole", "vortex", "warp", "shatter"]]],
  captionFont: [["🇹🇭 ไทย", ["auto", "mitr", "chonburi", "pridi", "sriracha", "itim"]], ["💀 สยอง / อังกฤษ", ["creepster", "nosifer", "specialelite", "cinzel", "orbitron"]]],
  captionAnim: [["✨ พื้นฐาน", ["fade", "type", "rise", "blur", "zoom"]], ["💥 แรงๆ", ["slam", "glitch", "flicker"]]],
  sound: [["✨ ไม่มี / ของฉัน", ["none", "custom"]], ["🔊 เอฟเฟกต์ทั่วไป", ["sting", "impact", "thunder", "chime", "whoosh", "glitch"]], ["🌫️ บรรยากาศวนซ้ำ", ["heartbeat", "wind", "drone"]]],
  sound2: [["✨ ไม่ซ้อน", ["none"]], ["🔊 เอฟเฟกต์ทั่วไป", ["sting", "impact", "thunder", "chime", "whoosh", "glitch"]]],
};
export function groupedOptions(key) {
  const defs = OPTION_GROUPS[key]; const list = OPTIONS[key];
  if (!defs) return [["", list.map(([v, t]) => [v, t])]];
  const out = defs.map(([g]) => [g, []]), jr = [], rest = [];
  list.forEach(([v, t]) => {
    if (/^JRPG · /.test(t)) { jr.push([v, t.replace(/^JRPG · /, "")]); return; }
    const gi = defs.findIndex(([, vals]) => vals.includes(v));
    (gi >= 0 ? out[gi][1] : rest).push([v, t]);
  });
  if (jr.length) out.push([JRPG_GROUP, jr]);
  if (rest.length) out.push(["อื่นๆ", rest]);
  return out.filter(([, l]) => l.length);
}

export const DEFAULTS = {
  src: "",
  caption: "",
  captionFont: "auto",
  captionAnim: "fade",
  captionColor: "auto",
  captionSize: 100,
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
  sound2: "none",
  volume: 70,
  soundUrl: "",
  soundLoop: false,
  soundSync: "auto",
  exitFx: "fade",
  bgUrl: "",
  bgFit: "cover",
  bgBright: 100,
  bgBlur: 0,
  bgSat: 100,
  adjBright: 100,
  adjContrast: 100,
  adjSat: 100,
  adjHue: 0,
  adjBlur: 0,
  adjInvert: false,
  adjFlip: false,
  silGlow: "auto",
};

// พรีเซ็ต: กดครั้งเดียวตั้งค่าเอฟเฟกต์ให้เข้ากับธีมของรูป
export const PRESETS = [
  { id: "plain", cat: "ทั่วไป", label: "🖼️ ธรรมดา", cfg: { entrance: "fade", loop: "none", filter: "none", particles: "none", backdrop: "dim", overlays: ["vignette"], duration: 6 } },
  { id: "aaa_cine", cat: "ทั่วไป", label: "🎬 ซีนีมาติกแบบหนังเกม", cfg: { entrance: "cutin", loop: "float", filter: "none", particles: "dust", backdrop: "dim", overlays: ["grade", "bloom", "chroma", "letterbox", "vignette"], duration: 7 } },
  { id: "t_npc", cat: "ฉากเล่นจริง", label: "🧑 เปิดตัว NPC", cfg: { entrance: "rise", loop: "float", filter: "none", particles: "dust", backdrop: "dim", overlays: ["grade", "bloom", "letterbox", "vignette"], duration: 8, sound: "chime", captionAnim: "banner" } },
  { id: "t_secret", cat: "ฉากเล่นจริง", label: "🗝️ เผยความลับ", cfg: { entrance: "fade", loop: "none", filter: "shadowReveal", particles: "wisps", backdrop: "black", overlays: ["godrays", "vignette"], duration: 9, sound: "sting" } },
  { id: "t_item", cat: "ฉากเล่นจริง", label: "💎 ได้ของวิเศษ", cfg: { entrance: "beam", loop: "jrpgidle", filter: "gold", particles: "stars4", backdrop: "royal", overlays: ["sunburst", "bloom", "flash"], duration: 7, sound: "itemget", captionAnim: "shine" } },
  { id: "t_time", cat: "ฉากเล่นจริง", label: "⏳ ย้อนเวลา / ภาพในอดีต", cfg: { entrance: "ripple", loop: "none", filter: "sepia", particles: "dust", backdrop: "dim", overlays: ["oldfilm", "lightleak", "vignette"], duration: 8, sound: "whoosh" } },
  { id: "t_ambush", cat: "ฉากเล่นจริง", label: "🗡️ ซุ่มโจมตี!", cfg: { entrance: "slideRight", loop: "hitflash", filter: "none", particles: "none", backdrop: "black", overlays: ["speedlines", "redpulse", "shake", "flash"], duration: 5, sound: "slash", sound2: "impact", captionAnim: "slam" } },
  { id: "t_omen", cat: "ฉากเล่นจริง", label: "🌑 ลางร้าย", cfg: { entrance: "fogIn", loop: "none", filter: "horror", particles: "ash", backdrop: "black", overlays: ["fogheavy", "redpulse", "vignette"], duration: 9, sound: "drone" } },
  { id: "j_battle", cat: "JRPG", label: "⚔️ ศึกเริ่ม! (Encounter)", cfg: { entrance: "blinds", loop: "lunge", filter: "none", particles: "none", backdrop: "jrpgblue", overlays: ["speedlines", "flash", "vignette", "shake"], duration: 6, sound: "battlestart", captionFont: "reggae", captionAnim: "slam" } },
  { id: "j_boss", cat: "JRPG", label: "👑 บอสตัวสุดท้าย", cfg: { entrance: "cutin", loop: "casting", filter: "darkaura", particles: "runes", backdrop: "black", overlays: ["magiccircle", "lightning", "vignette", "shake"], duration: 8, sound: "bossalarm", sound2: "impact", captionFont: "cinzeldeco", captionAnim: "banner" } },
  { id: "j_victory", cat: "JRPG", label: "🏆 ชัยชนะ!", cfg: { entrance: "beam", loop: "jrpgidle", filter: "none", particles: "confetti", backdrop: "royal", overlays: ["sunburst", "flash", "vignette"], duration: 8, sound: "fanfare", captionFont: "dela", captionAnim: "shine" } },
  { id: "j_levelup", cat: "JRPG", label: "✨ เลเวลอัป", cfg: { entrance: "rise", loop: "casting", filter: "holy", particles: "stars4", backdrop: "holy", overlays: ["magiccircle", "sunburst", "flash"], duration: 7, sound: "levelup", captionFont: "dela", captionAnim: "damage" } },
  { id: "j_chest", cat: "JRPG", label: "💰 เปิดหีบสมบัติ", cfg: { entrance: "beam", loop: "float", filter: "gold", particles: "stars4", backdrop: "royal", overlays: ["sunburst", "flash"], duration: 6, sound: "chest", sound2: "itemget", captionFont: "kanit", captionAnim: "banner" } },
  { id: "j_cast", cat: "JRPG", label: "🔮 ร่ายเวทมนตร์", cfg: { entrance: "materialize", loop: "casting", filter: "crystal", particles: "runes", backdrop: "purple", overlays: ["magiccircle", "vignette"], duration: 7, sound: "magic", captionFont: "yusei", captionAnim: "pop" } },
  { id: "j_fire", cat: "JRPG", label: "🔥 เวทไฟ", cfg: { entrance: "zoom", loop: "pulse", filter: "fire", particles: "embers", backdrop: "fire", overlays: ["magiccircle", "flash", "shake"], duration: 5, sound: "fire", captionFont: "reggae", captionAnim: "slam" } },
  { id: "j_ice", cat: "JRPG", label: "❄️ เวทน้ำแข็ง", cfg: { entrance: "shatter", exitFx: "shatter", loop: "none", filter: "ice", particles: "snow", backdrop: "cold", overlays: ["magiccircle", "flash"], duration: 6, sound: "ice", captionFont: "cinzel", captionAnim: "blur" } },
  { id: "j_bolt", cat: "JRPG", label: "⚡ เวทสายฟ้า", cfg: { entrance: "glitch", loop: "tremble", filter: "neon", particles: "sparkles", backdrop: "black", overlays: ["lightning", "flash", "strobe", "shake"], duration: 5, sound: "bolt", captionFont: "chakra", captionAnim: "glitch" } },
  { id: "j_heal", cat: "JRPG", label: "💚 ฮีลฟื้นฟู", cfg: { entrance: "rise", loop: "breathe", filter: "holy", particles: "fireflies", backdrop: "dim", overlays: ["godrays", "fogfloor", "vignette"], duration: 7, sound: "heal", captionFont: "kanit", captionAnim: "wave" } },
  { id: "j_hit", cat: "JRPG", label: "💥 คริติคอลฮิต", cfg: { entrance: "zoom", loop: "hitflash", filter: "none", particles: "none", backdrop: "dim", overlays: ["speedlines", "flash", "shake", "strobe"], duration: 4, sound: "crit", captionFont: "dela", captionAnim: "damage" } },
  { id: "j_party", cat: "JRPG", label: "🤝 เพื่อนร่วมปาร์ตี้", cfg: { entrance: "cutin", loop: "jrpgidle", filter: "none", particles: "stars4", backdrop: "jrpgblue", overlays: ["jrpgframe", "speedlines"], duration: 7, sound: "partyjoin", captionFont: "kanit", captionAnim: "dq" } },
  { id: "j_retro", cat: "JRPG", label: "🎮 เกม 16 บิต", cfg: { entrance: "pixel", loop: "jrpgidle", filter: "none", particles: "none", backdrop: "jrpgblue", overlays: ["jrpgframe", "scanlines"], duration: 7, sound: "menu", captionFont: "pressstart", captionAnim: "dq" } },
  { id: "j_save", cat: "JRPG", label: "💾 คริสตัลเซฟ", cfg: { entrance: "materialize", loop: "float", filter: "crystal", particles: "stars4", backdrop: "cold", overlays: ["godrays", "vignette"], duration: 7, sound: "save", captionFont: "cinzel", captionAnim: "fade" } },
  { id: "j_dungeon", cat: "JRPG", label: "🕯️ ดันเจี้ยน", cfg: { entrance: "fogIn", loop: "eerie", filter: "sepia", particles: "embers", backdrop: "black", overlays: ["vignette", "fogfloor", "fogheavy"], duration: 8, sound: "dungeon", captionFont: "medieval", captionAnim: "type" } },
  { id: "j_town", cat: "JRPG", label: "🏘️ เมืองแสนสงบ", cfg: { entrance: "fade", loop: "jrpgidle", filter: "none", particles: "petals", backdrop: "dim", overlays: ["godrays", "vignette"], duration: 8, sound: "town", captionFont: "zenantique", captionAnim: "fade" } },
  { id: "j_over", cat: "JRPG", label: "💀 เกมโอเวอร์", cfg: { entrance: "fade", loop: "lowhp", filter: "petrify", particles: "ash", backdrop: "black", overlays: ["vignette", "noise"], duration: 8, sound: "gameover", captionFont: "pirata", captionAnim: "blur" } },
  { id: "horror", cat: "สยอง / มืด", label: "👻 สยองขวัญ", cfg: { entrance: "rise", loop: "flicker", filter: "horror", particles: "ash", backdrop: "blood", overlays: ["vignette", "fog", "noise", "redpulse"], duration: 8 } },
  { id: "jumpscare", cat: "สยอง / มืด", label: "😱 Jump Scare", cfg: { entrance: "jumpscare", loop: "tremble", filter: "blood", particles: "none", backdrop: "black", overlays: ["flash", "shake", "noise"], duration: 3 } },
  { id: "ghost", cat: "สยอง / มืด", label: "🌫️ วิญญาณ", cfg: { entrance: "materialize", loop: "float", filter: "ghost", particles: "wisps", backdrop: "cold", overlays: ["fog", "vignette"], duration: 8 } },
  { id: "demon", cat: "สยอง / มืด", label: "🔥 ปีศาจ/ไฟ", cfg: { entrance: "drop", loop: "pulse", filter: "fire", particles: "embers", backdrop: "fire", overlays: ["shake", "flash", "vignette"], duration: 7 } },
  { id: "boss", cat: "ต่อสู้ / บอส", label: "👑 บอสโผล่", cfg: { entrance: "zoom", loop: "heartbeat", filter: "blood", particles: "embers", backdrop: "black", overlays: ["shake", "flash", "vignette", "lightning"], duration: 8 } },
  { id: "holy", cat: "แฟนตาซี", label: "✨ ศักดิ์สิทธิ์", cfg: { entrance: "fade", loop: "breathe", filter: "holy", particles: "sparkles", backdrop: "holy", overlays: ["vignette"], duration: 7 } },
  { id: "ice", cat: "แฟนตาซี", label: "❄️ น้ำแข็ง", cfg: { entrance: "zoom", loop: "float", filter: "ice", particles: "snow", backdrop: "cold", overlays: ["fog", "vignette"], duration: 7 } },
  { id: "poison", cat: "สยอง / มืด", label: "☠️ พิษ/โรคระบาด", cfg: { entrance: "rise", loop: "sway", filter: "poison", particles: "spores", backdrop: "toxic", overlays: ["fog", "vignette", "noise"], duration: 7 } },
  { id: "mystery", cat: "สืบสวน / ลึกลับ", label: "🕵️ ลึกลับ/นัวร์", cfg: { entrance: "fade", loop: "none", filter: "noir", particles: "rain", backdrop: "dim", overlays: ["vignette", "noise", "lightning"], duration: 7 } },
  { id: "shadow", cat: "สยอง / มืด", label: "🕴️ เงาดำ", cfg: { entrance: "fade", loop: "breathe", filter: "shadowReveal", particles: "none", backdrop: "cold", overlays: ["vignette", "fog"], duration: 9 } },
  { id: "cyber", cat: "ไซไฟ / สมัยใหม่", label: "🤖 Glitch/ไซเบอร์", cfg: { entrance: "glitch", loop: "glitch", filter: "vhs", particles: "none", backdrop: "dim", overlays: ["scanlines", "noise", "flash"], duration: 6 } },
  { id: "undead", cat: "สยอง / มืด", label: "🧟 อันเดด/ซอมบี้", cfg: { entrance: "creep", loop: "tremble", filter: "poison", particles: "ash", backdrop: "toxic", overlays: ["vignette", "fogfloor", "noise"], duration: 7, sound: "drone" } },
  { id: "curse", cat: "สยอง / มืด", label: "🩸 คำสาป", cfg: { entrance: "fogIn", loop: "eerie", filter: "blood", particles: "blood", backdrop: "blood", overlays: ["vignette", "redpulse", "fog"], duration: 8, sound: "heartbeat" } },
  { id: "nightmare", cat: "สยอง / มืด", label: "🌑 ฝันร้าย", cfg: { entrance: "materialize", loop: "creepLoop", filter: "horror", particles: "wisps", backdrop: "purple", overlays: ["vignette", "fogheavy", "noise"], duration: 8, sound: "wind" } },
  { id: "possess", cat: "สยอง / มืด", label: "😈 ถูกสิง", cfg: { entrance: "glitch", loop: "tremble", filter: "horror", particles: "none", backdrop: "black", overlays: ["glitchcam", "noise", "strobe"], duration: 5, sound: "glitch" } },
  { id: "war", cat: "ต่อสู้ / บอส", label: "⚔️ สงคราม", cfg: { entrance: "slideLeft", loop: "pulse", filter: "fire", particles: "embers", backdrop: "fire", overlays: ["shake", "vignette", "godrays"], duration: 7, sound: "impact" } },
  { id: "dragon", cat: "ต่อสู้ / บอส", label: "🐉 มังกร", cfg: { entrance: "drop", loop: "breathe", filter: "fire", particles: "embers", backdrop: "fire", overlays: ["shake", "flash", "vignette", "lightning"], duration: 8, sound: "thunder" } },
  { id: "bossintro", cat: "ต่อสู้ / บอส", label: "🎬 เปิดตัวบอสแบบหนัง", cfg: { entrance: "iris", loop: "heartbeat", filter: "noir", particles: "dust", backdrop: "black", overlays: ["letterbox", "vignette", "oldfilm"], duration: 8, sound: "impact" } },
  { id: "alarm", cat: "ต่อสู้ / บอส", label: "🚨 อันตราย!", cfg: { entrance: "zoom", loop: "pulse", filter: "blood", particles: "none", backdrop: "blood", overlays: ["redpulse", "strobe", "shake"], duration: 4, sound: "sting" } },
  { id: "storm", cat: "สืบสวน / ลึกลับ", label: "⛈️ พายุฝน", cfg: { entrance: "fade", loop: "sway", filter: "noir", particles: "rain", backdrop: "cold", overlays: ["lightning", "vignette", "fogfloor"], duration: 8, sound: "thunder" } },
  { id: "cctv", cat: "สืบสวน / ลึกลับ", label: "📹 กล้องวงจรปิด", cfg: { entrance: "fade", loop: "flicker", filter: "none", particles: "none", backdrop: "black", overlays: ["cctv", "scanlines", "noise"], duration: 7, sound: "none" } },
  { id: "flashback", cat: "สืบสวน / ลึกลับ", label: "🎞️ ความทรงจำ", cfg: { entrance: "fade", loop: "breathe", filter: "sepia", particles: "dust", backdrop: "dim", overlays: ["oldfilm", "vignette", "noise"], duration: 8, sound: "none" } },
  { id: "dream", cat: "แฟนตาซี", label: "🌙 ความฝัน", cfg: { entrance: "materialize", loop: "float", filter: "ghost", particles: "sparkles", backdrop: "purple", overlays: ["fog", "vignette"], duration: 8, sound: "chime" } },
  { id: "forest", cat: "แฟนตาซี", label: "🌲 ป่าลึก", cfg: { entrance: "rise", loop: "sway", filter: "none", particles: "leaves", backdrop: "toxic", overlays: ["godrays", "fogfloor", "vignette"], duration: 8, sound: "wind" } },
  { id: "fairy", cat: "แฟนตาซี", label: "🧚 เทพนิยาย", cfg: { entrance: "zoom", loop: "float", filter: "holy", particles: "petals", backdrop: "holy", overlays: ["godrays", "vignette"], duration: 7, sound: "chime" } },
  { id: "treasure", cat: "แฟนตาซี", label: "💰 สมบัติ", cfg: { entrance: "slideUp", loop: "pulse", filter: "holy", particles: "sparkles", backdrop: "holy", overlays: ["flash", "vignette"], duration: 6, sound: "chime" } },
  { id: "cathedral", cat: "แฟนตาซี", label: "⛪ โบสถ์/เทพเจ้า", cfg: { entrance: "fade", loop: "breathe", filter: "holy", particles: "dust", backdrop: "dim", overlays: ["godrays", "vignette"], duration: 8, sound: "chime" } },
  { id: "autumn", cat: "แฟนตาซี", label: "🍂 ฤดูใบไม้ร่วง", cfg: { entrance: "fade", loop: "sway", filter: "sepia", particles: "leaves", backdrop: "dim", overlays: ["vignette", "fogfloor"], duration: 7, sound: "wind" } },
  { id: "hacker", cat: "ไซไฟ / สมัยใหม่", label: "💻 แฮ็ก/ระบบพัง", cfg: { entrance: "glitch", loop: "glitch", filter: "neon", particles: "none", backdrop: "black", overlays: ["glitchcam", "scanlines", "noise"], duration: 6, sound: "glitch" } },
  { id: "neon", cat: "ไซไฟ / สมัยใหม่", label: "🌃 นีออน", cfg: { entrance: "wipe", loop: "pulse", filter: "neon", particles: "rain", backdrop: "purple", overlays: ["scanlines", "vignette"], duration: 7, sound: "whoosh" } },
  { id: "news", cat: "ทั่วไป", label: "🎥 หนังเก่า/ภาพถ่าย", cfg: { entrance: "fade", loop: "none", filter: "sepia", particles: "dust", backdrop: "dim", overlays: ["oldfilm", "letterbox", "vignette", "noise"], duration: 7, sound: "none" } },
  { id: "dimrift", cat: "มิติ / วาร์ป", label: "🌀 รอยแยกมิติ", cfg: { entrance: "warp", exitFx: "warp", loop: "eerie", filter: "neon", particles: "sparkles", backdrop: "purple", overlays: ["spiral", "echo", "vignette"], duration: 8, sound: "whoosh" } },
  { id: "portalopen", cat: "มิติ / วาร์ป", label: "🚪 ประตูมิติ", cfg: { entrance: "portal", exitFx: "vortex", loop: "breathe", filter: "holy", particles: "wisps", backdrop: "purple", overlays: ["spiral", "flash", "vignette"], duration: 8, sound: "whoosh" } },
  { id: "blackhole", cat: "มิติ / วาร์ป", label: "🕳️ หลุมดำ", cfg: { entrance: "vortex", exitFx: "blackhole", loop: "pulse", filter: "noir", particles: "ash", backdrop: "black", overlays: ["spiral", "vignette", "shake"], duration: 7, sound: "drone" } },
  { id: "shatterfx", cat: "มิติ / วาร์ป", label: "💎 ภาพแตกรวมร่าง", cfg: { entrance: "shatter", exitFx: "shatter", loop: "none", filter: "ice", particles: "sparkles", backdrop: "cold", overlays: ["flash", "vignette"], duration: 7, sound: "impact" } },
  { id: "underwater", cat: "มิติ / วาร์ป", label: "🌊 ใต้น้ำ/ภาพเหลว", cfg: { entrance: "ripple", exitFx: "warp", loop: "sway", filter: "ice", particles: "bubbles", backdrop: "cold", overlays: ["echo", "vignette"], duration: 8, sound: "wind" } },
  { id: "devoured", cat: "มิติ / วาร์ป", label: "👁️ ถูกกลืน", cfg: { entrance: "creep", exitFx: "blackhole", loop: "creepLoop", filter: "horror", particles: "none", backdrop: "black", overlays: ["spiral", "fogheavy", "redpulse"], duration: 8, sound: "heartbeat" } },
  { id: "realityglitch", cat: "มิติ / วาร์ป", label: "📺 ความจริงพัง", cfg: { entrance: "ripple", exitFx: "warp", loop: "glitch", filter: "vhs", particles: "none", backdrop: "black", overlays: ["glitchcam", "echo", "scanlines"], duration: 6, sound: "glitch" } },
];

// เสียงที่เข้ากับแต่ละพรีเซ็ต
const PRESET_SOUND = { plain: "none", horror: "wind", jumpscare: "sting", ghost: "wind", demon: "impact", boss: "impact", holy: "chime", ice: "wind", poison: "drone", mystery: "thunder", cyber: "glitch" };
PRESETS.forEach((p) => (p.cfg.sound = p.cfg.sound || PRESET_SOUND[p.id] || "none"));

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
    sound2: pick("sound2", DEFAULTS.sound2),
    soundUrl,
    soundLoop: c.soundLoop === true,
    soundSync: pick("soundSync", DEFAULTS.soundSync),
    exitFx: pick("exitFx", DEFAULTS.exitFx),
    bgUrl: url(c.bgUrl),
    bgFit: c.bgFit === "contain" ? "contain" : "cover",
    bgBright: clamp(c.bgBright === undefined ? 100 : Number(c.bgBright) || 0, 10, 200),
    bgBlur: clamp(Number(c.bgBlur) || 0, 0, 30),
    bgSat: clamp(c.bgSat === undefined ? 100 : Number(c.bgSat) || 0, 0, 200),
    adjBright: clamp(c.adjBright === undefined ? 100 : Number(c.adjBright) || 0, 20, 250),
    adjContrast: clamp(c.adjContrast === undefined ? 100 : Number(c.adjContrast) || 0, 20, 250),
    adjSat: clamp(c.adjSat === undefined ? 100 : Number(c.adjSat) || 0, 0, 300),
    adjHue: clamp(Number(c.adjHue) || 0, 0, 360),
    adjBlur: clamp(Number(c.adjBlur) || 0, 0, 12),
    adjInvert: c.adjInvert === true,
    adjFlip: c.adjFlip === true,
    silGlow: c.silGlow === "none" ? "none" : typeof c.silGlow === "string" && /^#[0-9a-f]{6}$/i.test(c.silGlow) ? c.silGlow.toLowerCase() : "auto",
    volume: clamp(Number.isFinite(Number(c.volume)) ? Number(c.volume) : DEFAULTS.volume, 0, 100),
    caption: String(c.caption || "").slice(0, 120),
    captionFont: pick("captionFont", DEFAULTS.captionFont),
    captionAnim: pick("captionAnim", DEFAULTS.captionAnim),
    captionColor: typeof c.captionColor === "string" && /^#[0-9a-f]{6}$/i.test(c.captionColor) ? c.captionColor.toLowerCase() : "auto",
    captionSize: clamp(Number(c.captionSize) || DEFAULTS.captionSize, 50, 220),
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


// ---------- ฟอนต์ข้อความ (โหลดจาก Google Fonts ตอนใช้) ----------
export const CAPTION_FONTS = {
  auto: { css: "", q: [] },
  mitr: { css: "'Mitr', sans-serif", q: ["Mitr:wght@500"] },
  chonburi: { css: "'Chonburi', serif", q: ["Chonburi"] },
  pridi: { css: "'Pridi', serif", q: ["Pridi:wght@500"] },
  sriracha: { css: "'Sriracha', cursive", q: ["Sriracha"] },
  itim: { css: "'Itim', cursive", q: ["Itim"] },
  creepster: { css: "'Creepster', 'Sriracha', cursive", q: ["Creepster", "Sriracha"] },
  nosifer: { css: "'Nosifer', 'Sriracha', cursive", q: ["Nosifer", "Sriracha"] },
  specialelite: { css: "'Special Elite', 'Sriracha', monospace", q: ["Special+Elite", "Sriracha"] },
  cinzel: { css: "'Cinzel', 'Pridi', serif", q: ["Cinzel:wght@600", "Pridi:wght@500"] },
  orbitron: { css: "'Orbitron', 'Mitr', sans-serif", q: ["Orbitron:wght@700", "Mitr:wght@500"] },
  pressstart: { css: "'Press Start 2P', 'Mitr', monospace", q: ["Press+Start+2P", "Mitr:wght@500"] },
  dotgothic: { css: "'DotGothic16', 'Mitr', sans-serif", q: ["DotGothic16", "Mitr:wght@500"] },
  pixelify: { css: "'Pixelify Sans', 'Mitr', sans-serif", q: ["Pixelify+Sans:wght@500", "Mitr:wght@500"] },
  vt323: { css: "'VT323', 'Mitr', monospace", q: ["VT323", "Mitr:wght@500"] },
  silkscreen: { css: "'Silkscreen', 'Mitr', sans-serif", q: ["Silkscreen", "Mitr:wght@500"] },
  medieval: { css: "'MedievalSharp', 'Pridi', serif", q: ["MedievalSharp", "Pridi:wght@500"] },
  uncial: { css: "'Uncial Antiqua', 'Pridi', serif", q: ["Uncial+Antiqua", "Pridi:wght@500"] },
  cinzeldeco: { css: "'Cinzel Decorative', 'Pridi', serif", q: ["Cinzel+Decorative:wght@700", "Pridi:wght@500"] },
  metamorphous: { css: "'Metamorphous', 'Pridi', serif", q: ["Metamorphous", "Pridi:wght@500"] },
  almendra: { css: "'Almendra', 'Pridi', serif", q: ["Almendra:wght@700", "Pridi:wght@500"] },
  pirata: { css: "'Pirata One', 'Chonburi', serif", q: ["Pirata+One", "Chonburi"] },
  zenantique: { css: "'Zen Antique', 'Pridi', serif", q: ["Zen+Antique", "Pridi:wght@500"] },
  reggae: { css: "'Reggae One', 'Mitr', sans-serif", q: ["Reggae+One", "Mitr:wght@500"] },
  dela: { css: "'Dela Gothic One', 'Mitr', sans-serif", q: ["Dela+Gothic+One", "Mitr:wght@500"] },
  yusei: { css: "'Yusei Magic', 'Itim', cursive", q: ["Yusei+Magic", "Itim"] },
  rocknroll: { css: "'RocknRoll One', 'Mitr', sans-serif", q: ["RocknRoll+One", "Mitr:wght@500"] },
  kanit: { css: "'Kanit', sans-serif", q: ["Kanit:ital,wght@1,600"] },
  chakra: { css: "'Chakra Petch', sans-serif", q: ["Chakra+Petch:wght@600"] },
};
export function ensureFont(id) {
  const f = CAPTION_FONTS[id];
  if (!f || !f.q.length) return;
  const href = "https://fonts.googleapis.com/css2?" + f.q.map((x) => "family=" + x).join("&") + "&display=swap";
  if ([...document.querySelectorAll("link[data-capfont]")].some((l) => l.href === href)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet"; l.href = href; l.dataset.capfont = "1";
  document.head.appendChild(l);
}

// ลิงก์แชร์ของบริการเก็บไฟล์ -> ลิงก์ไฟล์ตรง (เล่นเสียงได้)
export function normSoundUrl(u) {
  u = String(u || "").trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(u) && /[A-Za-z]/.test(u) && !/^[a-z]+$/.test(u)) return "https://youtu.be/" + u;
  try {
    const x = new URL(u);
    if (/(^|\.)dropbox\.com$/.test(x.hostname)) { x.searchParams.delete("dl"); x.searchParams.set("raw", "1"); return x.href; }
    if (x.hostname === "drive.google.com") {
      const m = x.pathname.match(/\/file\/d\/([^/]+)/) || null;
      const id = (m && m[1]) || x.searchParams.get("id");
      if (id) return "https://drive.google.com/uc?export=download&id=" + id;
    }
    if (x.hostname === "github.com") {
      const m = x.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
      if (m) return "https://raw.githubusercontent.com/" + m[1] + "/" + m[2] + "/" + m[3];
    }
  } catch (e) {}
  return u;
}

// ---------- ลิงก์ YouTube (เล่นเฉพาะเสียงผ่านตัวเล่นฝังของ YouTube) ----------
export function ytParse(u) {
  try {
    const x = new URL(String(u || "").trim());
    const h = x.hostname.replace(/^www\.|^m\.|^music\./, "");
    let id = "";
    if (h === "youtu.be") id = x.pathname.slice(1).split("/")[0];
    else if (h === "youtube.com" || h === "youtube-nocookie.com") {
      if (x.pathname === "/watch") id = x.searchParams.get("v") || "";
      else { const m = x.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?]+)/); if (m) id = m[1]; }
    }
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
    let t = x.searchParams.get("t") || x.searchParams.get("start") || "";
    let start = 0;
    const m = String(t).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
    if (m && t) start = (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
    const ee = x.searchParams.get("end") || ""; let end = 0; const me = String(ee).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
    if (me && ee) end = (+me[1] || 0) * 3600 + (+me[2] || 0) * 60 + (+me[3] || 0);
    return { id, start: Math.min(start, 86400), end: end > start ? Math.min(end, 86400) : 0 };
  } catch (e) { return null; }
}
export function ytEmbedSrc(yt, loop) {
  return "https://www.youtube.com/embed/" + yt.id + "?autoplay=1&controls=0&disablekb=1&fs=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" +
    "&start=" + yt.start + (yt.end ? "&end=" + yt.end : "") + (loop ? "&loop=1&playlist=" + yt.id : "") + "&origin=" + encodeURIComponent(location.origin);
}
export function ytMakeFrame(src) {
  const f = document.createElement("iframe");
  f.src = src; f.allow = "autoplay; encrypted-media"; f.title = "audio";
  f.style.cssText = "position:fixed;left:-9999px;bottom:0;width:200px;height:113px;border:0;opacity:0;pointer-events:none";
  document.body.appendChild(f);
  return f;
}
export const ytCmd = (f, func, args) => { try { f.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: args || [] }), "*"); } catch (e) {} };
