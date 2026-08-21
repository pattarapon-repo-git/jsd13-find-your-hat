# เอกสารกระบวนการคิด (Thinking Process: Step-by-Step Breakdown)
## โครงงาน: เกม Find Your Hat (JavaScript)

เอกสารฉบับนี้จัดทำขึ้นเพื่ออธิบายรายละเอียดกระบวนการคิดและการออกแบบ (Thinking Process) ในการพัฒนาเกม **Find Your Hat** ตามเกณฑ์การประเมิน **JavaScript Assessment Rubric** อย่างละเอียดทุกขั้นตอน

---

## ขั้นตอนที่ 1: การวิเคราะห์โจทย์และข้อกำหนด (Problem Understanding & Requirements)

### 1.1 เป้าหมายของเกม
เกม Find Your Hat เป็นเกมแนวผจญภัยบนตาราง 2 มิติ (Grid 2D) ที่ผู้เล่นต้องควบคุมตัวละครเดินฝ่าอุปสรรคเพื่อไปหาหมวกที่ตกหายไป

### 1.2 สัญลักษณ์ในเกม (Symbols)
- `*` (Actor / Player Path): ตัวละครของผู้เล่น และรอยเท้าของเส้นทางที่เดินผ่าน
- `^` (Hat): หมวกเป้าหมาย (หากเดินไปถึงจะ **ชนะ**)
- `O` (Hole): หลุมอันตราย (หากเดินตกจะ **แพ้**)
- `░` (Field Character): พื้นสนามทั่วไปที่สามารถเดินได้อย่างปลอดภัย

### 1.3 เงื่อนไขและกฎของเกม (Game Rules & Outcomes)
1. **ชนะ (Win)**: เมื่อผู้เล่นเดินไปถึงพิกัดที่มีหมวก `^` ให้แสดงข้อความ `"🎉 You found the hat! You win!"`
2. **ตกหลุมแพ้ (Lose by Hole)**: เมื่อผู้เล่นก้าวลงในช่องที่มีหลุม `O` ให้แสดงข้อความ `"💀 You fell into a hole! Game over."`
3. **ออกนอกขอบแพ้ (Lose by Bounds)**: เมื่อผู้เล่นพยายามเดินออกนอกขอบเขตของตาราง ให้แสดงข้อความ `"🚫 You went out of bounds! Game over."`
4. **เดินต่อปกติ**: หากก้าวลงช่องสนาม `░` ให้เปลี่ยนช่องนั้นเป็น `*` เพื่อบันทึกรอยเดิน และแสดงแผนที่ใหม่เพื่อรอรับคำสั่งถัดไป

---

## ขั้นตอนที่ 2: การออกแบบโครงสร้างข้อมูล (Data Structure & State Design)

### 2.1 โครงสร้างแผนที่ (Map Structure)
- เลือกใช้ **Array 2 มิติ (2D Array / Nested Array)** ในการเก็บสถานะของตาราง เช่น:
  ```javascript
  [
    ['*', '░', 'O'],
    ['░', 'O', '░'],
    ['░', '░', '^']
  ]
  ```
- เข้าถึงข้อมูลในตารางด้วยระบบพิกัด: `this.field[y][x]` (แถว `y` แนวตั้ง, คอลัมน์ `x` แนวนอน)

### 2.2 การจัดการสถานะของผู้เล่น (Player State)
- `this.playerX`: พิกัดแนวนอนปัจจุบัน (เริ่มจาก 0 ถึง width - 1)
- `this.playerY`: พิกัดแนวตั้งปัจจุบัน (เริ่มจาก 0 ถึง height - 1)
- `this.isGameOver`: ตัวแปรแบบ Boolean (`true` หรือ `false`) ใช้ควบคุม Game Loop ว่าเกมจบหรือยัง

---

## ขั้นตอนที่ 3: การออกแบบ Class และ Methods (OOP Design)

เพื่อให้เป็นไปตามข้อกำหนดของเกณฑ์ประเมิน (Rubric) เราออกแบบคลาส `Field` ให้มี Method ที่จำเป็นครบถ้วน:

```mermaid
classDiagram
    class Field {
        +Array~Array~string~~ field
        +number playerX
        +number playerY
        +boolean isGameOver
        +constructor(field)
        +print()
        +static generateField(height, width, holePercentage)
        +processMove(targetX, targetY)
        +moveUp()
        +moveDown()
        +moveLeft()
        +moveRight()
        +playGame()
    }
```

### รายละเอียดของแต่ละ Method:
1. **`constructor(field)`**:
   - รับ Array 2 มิติเข้ามาเก็บใน `this.field`
   - ค้นหาตำแหน่งเริ่มต้นของตัวละคร `*` ในตารางโดยอัตโนมัติ และเซ็ตค่า `playerX`, `playerY`
   - ตั้งค่า `isGameOver = false`

2. **`print()`**:
   - นำ Array 2 มิติมาแปลงให้อยู่ในรูปแบบ String ที่อ่านง่ายด้วย `.map(row => row.join('')).join('\n')`
   - พิมพ์ผลลัพธ์ออกทาง `console.log()`

3. **`moveRight()`**:
   - สั่งให้ผู้เล่นขยับไปทางขวา: เรียก `processMove(this.playerX + 1, this.playerY)`

4. **`moveLeft()`**:
   - สั่งให้ผู้เล่นขยับไปทางซ้าย: เรียก `processMove(this.playerX - 1, this.playerY)`

5. **`moveUp()`**:
   - สั่งให้ผู้เล่นขยับขึ้นข้างบน: เรียก `processMove(this.playerX, this.playerY - 1)`

6. **`moveDown()`**:
   - สั่งให้ผู้เล่นขยับลงข้างล่าง: เรียก `processMove(this.playerX, this.playerY + 1)`

---

## ขั้นตอนที่ 4: ขั้นตอนวิธีสุ่มสร้างแผนที่ (Random Spawn Algorithm)

เมธอด `Field.generateField(height, width, holePercentage)` ถูกออกแบบเป็น 4 ขั้นตอน:

```
[สร้าง Grid เปล่า ░] 
       ↓
[สุ่มใส่หลุม O ตาม %] 
       ↓
[สุ่มพิกัดวาง Actor *] 
       ↓
[สุ่มพิกัดวาง Hat ^ (ต้องไม่ทับ Actor)]
       ↓
[ส่งคืนแผนที่ที่เสร็จสมบูรณ์]
```

### ขั้นตอนอย่างละเอียด:
1. **สร้างพื้นสนามเปล่า**: สร้าง Array ขนาด `height` × `width` และเติมทุกช่องด้วยสัญลักษณ์ `░`
2. **สุ่มวางหลุม (Holes)**: วนลูปทุกช่องในตาราง และสุ่มตัวเลข `Math.random() < holePercentage` หากเป็นจริงให้เปลี่ยนช่องนั้นเป็น `O`
3. **สุ่มวางตัวละคร (Actor)**:
   - สุ่ม `actorY = Math.floor(Math.random() * height)`
   - สุ่ม `actorX = Math.floor(Math.random() * width)`
   - กำหนดช่อง `newField[actorY][actorX] = '*'`
4. **สุ่มวางหมวก (Hat)**:
   - ใช้ลูป `do...while` ในการสุ่ม `hatY` และ `hatX` จนกว่าจะได้พิกัดที่ไม่ตรงกับ `(actorX, actorY)`
   - กำหนดช่อง `newField[hatY][hatX] = '^'`

---

## ขั้นตอนที่ 5: ตรรกะการตรวจสอบเงื่อนไขและการเดิน (Game Logic & Boundary Check)

ในฟังก์ชัน `processMove(targetX, targetY)` มีการตรวจสอบตามลำดับความสำคัญ (Order of Execution):

```mermaid
flowchart TD
    Start([ผู้เล่นสั่งเดินไปยัง targetX, targetY]) --> CheckBounds{ออกนอกขอบเขตตาราง?}
    CheckBounds -- ใช่ --> OutBoundsMsg["แสดงข้อความ: 🚫 You went out of bounds! Game over."]
    OutBoundsMsg --> EndGame[isGameOver = true]
    
    CheckBounds -- ไม่ใช่ --> CheckCell{ช่องเป้าหมายคืออะไร?}
    
    CheckCell -- เป็นหลุม 'O' --> HoleMsg["แสดงข้อความ: 💀 You fell into a hole! Game over."]
    HoleMsg --> EndGame
    
    CheckCell -- เป็นหมวก '^' --> WinMsg["แสดงข้อความ: 🎉 You found the hat! You win!"]
    WinMsg --> EndGame
    
    CheckCell -- เป็นพื้นสนาม '░' หรือ '*' --> UpdateState["อัปเดต playerX, playerY และใส่ '*' ลงในช่อง"]
    UpdateState --> ContinueGame([วนลูปเล่นรอบถัดไป])
```

---

## ขั้นตอนที่ 6: การวนลูปการเล่นเกมและการรับ Input (Game Loop & Interaction)

เมธอด `playGame()` จัดการการโต้ตอบกับผู้เล่น:
1. แสดงข้อความต้อนรับและคำอธิบายสัญลักษณ์
2. เข้าสู่ `while (!this.isGameOver)`
3. พิมพ์แผนที่ปัจจุบัน (`this.print()`)
4. รับค่าทิศทางจากผู้เล่นผ่าน `prompt('Which way? (u/d/l/r): ')`
5. จัดการแปลงค่า (Trim และ Lowercase) แล้วจับคู่คำสั่ง:
   - `u` / `w` / `up` ➔ เรียก `this.moveUp()`
   - `d` / `s` / `down` ➔ เรียก `this.moveDown()`
   - `l` / `a` / `left` ➔ เรียก `this.moveLeft()`
   - `r` / `right` ➔ เรียก `this.moveRight()`
6. หากใส่ค่าไม่ตรงตามตัวเลือก แจ้งเตือนผู้เล่นโดยไม่ทำให้เกมแครช
7. เมื่อจบเกม ลูปจะหยุดทำงานโดยอัตโนมัติ

---

## ขั้นตอนที่ 7: การทดสอบและการรับประกันคุณภาพ (Testing & Verification)

มีการสร้างสคริปต์ [test_game.js](file:///c:/Users/admin/Documents/Find-Your-Hat/test_game.js) เพื่อทำการทดสอบเชิงโปรแกรม (Automated Unit & Integration Tests):
- ✅ **Class Method Test**: ตรวจสอบว่า `constructor`, `moveRight`, `moveLeft`, `moveUp`, `moveDown`, `print` มีอยู่จริงและทำงานได้
- ✅ **Random Spawn Test**: ตรวจสอบว่าสุ่มทั้ง Holes, Hat, Actor ได้อย่างถูกต้อง และไม่มีตำแหน่งทับซ้อนที่ผิดพลาด
- ✅ **Movement & Update Map Test**: ตรวจสอบการเดินทั้ง 4 ทิศทาง และตรวจสอบว่ารอยเท้า `*` ถูกอัปเดตลงตารางจริง
- ✅ **Game Logic Test**: ตรวจสอบข้อความแจ้งเตือนและสถานะ `isGameOver` ทั้ง 3 กรณี (ชนะเจอหมวก, ตกหลุม, ออกนอกขอบ) ครบ 100%
