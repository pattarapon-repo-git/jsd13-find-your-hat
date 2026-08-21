# 🎮 เกม Find Your Hat (JavaScript - Terminal Version)

เกมค้นหาหมวก พัฒนาด้วยภาษา JavaScript บน Terminal / Command Line ตามข้อกำหนดใน **JavaScript Assessment Rubric** ครบถ้วนทุกข้อ พร้อมทั้งมีคอมเมนต์อธิบายโค้ดและกระบวนการคิดเป็นภาษาไทยอย่างละเอียด

---

## 📋 สรุปความตรงตามเกณฑ์การประเมิน (Assessment Rubric Mapping)

| หมวดหมู่ตาม Rubric | เกณฑ์ | สถานะการทำงาน |
|---|---|:---:|
| **Class Method (2 pts)** | มี `constructor`, `moveRight`, `moveLeft`, `moveUp`, `moveDown` ครบถ้วน |  ✅ ครบถ้วน |
| **Print Map (2 pts)** | Print Map ได้ถูกต้องชัดเจน | ✅ ชัดเจน |
| **เดินได้ถูกต้อง & Update Map (2 pts)** | เดินซ้าย, ขวา, ขึ้น, ลง และมีการ Update Map รอยเดิน `*` | ✅ ถูกต้อง |
| **Game Logic (2 pts)** | - ชนะ: `"🎉 You found the hat! You win!"`<br>- ตกหลุม: `"💀 You fell into a hole! Game over."`<br>- ออกนอกขอบ: `"🚫 You went out of bounds! Game over."` | ✅ ตรงตาม Rubric เป๊ะ |
| **Random spawn (2 pts)** | สุ่มตำแหน่ง Holes, Hat, Actor ไม่ทับซ้อนกัน | ✅ ถูกต้อง |
| **Thinking process (5 pts)** | Breakdown steps of a thinking process อธิบายละเอียดทุกขั้นตอน | ✅ จัดทำใน `THINKING_PROCESS.md` |

---

## 📁 โครงสร้างไฟล์ในโปรเจกต์ (Project Structure)

- `main.js`: โค้ดหลักของเกมภาษา JavaScript สำหรับเล่นผ่าน Terminal / Command Line พร้อมคอมเมนต์ภาษาไทยละเอียด
- `THINKING_PROCESS.md`: เอกสารอธิบายกระบวนการคิดและลำดับขั้นตอนการออกแบบ (Step-by-Step Thinking Process)
- `package.json`: การตั้งค่าโปรเจกต์และ Dependency (`prompt-sync`)

---

## 🚀 วิธีการเปิดเล่นเกมผ่าน Terminal

### 1. คำสั่งเริ่มเล่นเกม:
เปิดหน้าต่าง **Terminal** หรือ **PowerShell** ในโฟลเดอร์นี้ แล้วพิมพ์คำสั่ง:
```bash
node main.js
```

### 2. วิธีการควบคุมตัวละคร:
พิมพ์ตัวอักษรทิศทาง แล้วกด **Enter** ในแต่ละตา:
- พิมพ์ `u` หรือ `w` แล้วกด Enter เพื่อเดิน **ขึ้น (Up)**
- พิมพ์ `d` หรือ `s` แล้วกด Enter เพื่อเดิน **ลง (Down)**
- พิมพ์ `l` หรือ `a` แล้วกด Enter เพื่อเดิน **ซ้าย (Left)**
- พิมพ์ `r` แล้วกด Enter เพื่อเดิน **ขวา (Right)**

---

### 🎯 กติกาในเกม:
- `*` : ตัวละครของคุณ และรอยเท้าเส้นทางที่เดินผ่าน
- `^` : หมวกเป้าหมาย (เดินไปหาเจอ = **ชนะ** 🎉)
- `O` : หลุมอันตราย (เดินตกหลุม = **แพ้** 💀)
- `░` : ทางเดินทั่วไป (ระวังอย่าเดินทะลุออกนอกขอบตาราง 🚫)
