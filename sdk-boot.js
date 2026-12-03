// โหลด Owlbear SDK แบบ static ก่อนที่หน้าจะโหลดเสร็จ
// (Owlbear ส่งสัญญาณ "พร้อม" ให้หน้าเมื่อหน้าโหลดเสร็จ ถ้า SDK มาช้ากว่านั้นจะพลาดสัญญาณและใช้งานไม่ได้)
import OBR from "https://esm.sh/@owlbear-rodeo/sdk@3";
window.__OBR_BOOT = OBR;
