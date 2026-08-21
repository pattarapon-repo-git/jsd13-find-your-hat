// นำเข้าโมดูล prompt-sync เพื่อใช้ในการรับค่า Input จากผู้เล่นผ่าน Terminal / Command Line
const prompt = require('prompt-sync')({ sigint: true });

// กำหนดตัวแปรคงที่ (Constants) สำหรับสัญลักษณ์ต่างๆ ที่ใช้ในแผนที่เกม
const hat = '^';            // หมวก (เป้าหมายที่ต้องหาเพื่อชนะ)
const hole = 'O';           // หลุม (อุปสรรค หากเดินตกจะแพ้)
const fieldCharacter = '░'; // พื้นที่สนามทั่วไปที่สามารถเดินได้
const pathCharacter = '*';  // ตัวละคร / รอยเท้าเส้นทางที่ผู้เล่นเดินผ่าน

/**
 * คลาส Field: ใช้สำหรับจัดการสถานะของแผนที่ การเดิน และตรรกะทั้งหมดของเกม
 */
class Field {
  /**
   * 1. Constructor: ใช้สำหรับกำหนดค่าเริ่มต้นของ Object ในคลาส Field
   * @param {Array<Array<string>>} field - แผนที่ในรูปแบบ Array 2 มิติ
   */
  constructor(field = [[]]) {
    // เก็บข้อมูลตารางแผนที่
    this.field = field;

    // ค้นหาตำแหน่งเริ่มต้นของตัวละคร (Actor: '*') ที่ถูกสุ่มวางไว้ในตาราง
    let startX = 0;
    let startY = 0;
    for (let y = 0; y < this.field.length; y++) {
      for (let x = 0; x < this.field[y].length; x++) {
        if (this.field[y][x] === pathCharacter) {
          startX = x;
          startY = y;
          break;
        }
      }
    }

    // กำหนดพิกัดปัจจุบันของผู้เล่น (แกน X แนวนอน, แกน Y แนวตั้ง)
    this.playerX = startX;
    this.playerY = startY;

    // สถานะเพื่อระบุว่าเกมจบลงแล้วหรือไม่ (true = จบเกม, false = กำลังเล่น)
    this.isGameOver = false;
  }

  /**
   * 2. Print Map: เมธอดสำหรับพิมพ์แผนที่ออกทางหน้าจอ Console อย่างชัดเจน
   */
  print() {
    // แปลง Array แต่ละแถวให้เป็นข้อความด้วย .join('') แล้วนำแต่ละแถวมารวมกันด้วยการขึ้นบรรทัดใหม่ \n
    const mapString = this.field.map(row => row.join('')).join('\n');
    console.log(mapString);
  }

  /**
   * 3. Random Spawn: เมธอด Static สำหรับสุ่มสร้างแผนที่เกม
   * สุ่มตำแหน่งของ Holes (หลุม), Hat (หมวก) และ Actor (ผู้เล่น)
   * 
   * @param {number} height - ความสูงของแผนที่ (จำนวนแถว)
   * @param {number} width - ความกว้างของแผนที่ (จำนวนคอลัมน์)
   * @param {number} holePercentage - เปอร์เซ็นต์ของหลุมในแผนที่ (เช่น 0.2 = 20%)
   * @returns {Array<Array<string>>} - คืนค่าเป็น Array 2 มิติของแผนที่
   */
  static generateField(height = 6, width = 10, holePercentage = 0.2) {
    // ขั้นที่ 1: สร้างตารางขนาด height x width และเติมด้วยพื้นสนาม (░)
    const newField = Array.from({ length: height }, () =>
      Array.from({ length: width }, () => fieldCharacter)
    );

    // ขั้นที่ 2: สุ่มวางหลุม (O) ตามเปอร์เซ็นต์ที่กำหนด
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const isHole = Math.random() < holePercentage;
        if (isHole) {
          newField[y][x] = hole;
        }
      }
    }

    // ขั้นที่ 3: สุ่มตำแหน่งตัวละคร (Actor '*') ให้ได้พิกัด (actorX, actorY)
    const actorY = Math.floor(Math.random() * height);
    const actorX = Math.floor(Math.random() * width);
    newField[actorY][actorX] = pathCharacter; // วางตัวละครลงในแผนที่

    // ขั้นที่ 4: สุ่มตำแหน่งหมวก (Hat '^') ให้ได้พิกัด (hatY, hatX)
    // มีการตรวจสอบไม่ให้ตำแหน่งหมวกไปทับกับตำแหน่งตัวละคร
    let hatY, hatX;
    do {
      hatY = Math.floor(Math.random() * height);
      hatX = Math.floor(Math.random() * width);
    } while (hatY === actorY && hatX === actorX);

    newField[hatY][hatX] = hat; // วางหมวกเป้าหมายลงในแผนที่

    return newField;
  }

  /**
   * ฟังก์ชันภายใน (Helper): ใช้สำหรับตรวจสอบตรรกะของเกม (Game Logic) เมื่อผู้เล่นเดินไปยังพิกัดเป้าหมาย
   * @param {number} targetX - พิกัดแกน X ที่กำลังจะเดินไป
   * @param {number} targetY - พิกัดแกน Y ที่กำลังจะเดินไป
   */
  processMove(targetX, targetY) {
    // 1. ตรวจสอบเงื่อนไขการออกนอกขอบเขตแผนที่ (Out of bounds)
    const isOutOfBounds =
      targetY < 0 ||
      targetY >= this.field.length ||
      targetX < 0 ||
      targetX >= this.field[0].length;

    if (isOutOfBounds) {
      console.log('🚫 You went out of bounds! Game over.');
      this.isGameOver = true;
      return;
    }

    // ดึงค่าตำแหน่งในตารางที่กำลังจะก้าวไป
    const targetCell = this.field[targetY][targetX];

    // 2. ตรวจสอบเงื่อนไขการตกหลุม (Hole)
    if (targetCell === hole) {
      console.log('💀 You fell into a hole! Game over.');
      this.isGameOver = true;
      return;
    }

    // 3. ตรวจสอบเงื่อนไขการชนะเมื่อเจอหมวก (Hat)
    if (targetCell === hat) {
      console.log('🎉 You found the hat! You win!');
      this.isGameOver = true;
      return;
    }

    // 4. หากเดินลงพื้นที่ปกติ ให้อัปเดตพิกัดผู้เล่น และอัปเดตแผนที่ด้วยรอยเดิน '*'
    this.playerX = targetX;
    this.playerY = targetY;
    this.field[this.playerY][this.playerX] = pathCharacter;
  }

  /**
   * Class Method: moveUp (เดินขึ้น)
   * แกน Y ลดลง 1 หน่วย
   */
  moveUp() {
    this.processMove(this.playerX, this.playerY - 1);
  }

  /**
   * Class Method: moveDown (เดินลง)
   * แกน Y เพิ่มขึ้น 1 หน่วย
   */
  moveDown() {
    this.processMove(this.playerX, this.playerY + 1);
  }

  /**
   * Class Method: moveLeft (เลี้ยวซ้าย)
   * แกน X ลดลง 1 หน่วย
   */
  moveLeft() {
    this.processMove(this.playerX - 1, this.playerY);
  }

  /**
   * Class Method: moveRight (เลี้ยวขวา)
   * แกน X เพิ่มขึ้น 1 หน่วย
   */
  moveRight() {
    this.processMove(this.playerX + 1, this.playerY);
  }

  /**
   * เมธอดสำหรับเริ่มวนลูปการเล่นเกม (Game Loop)
   */
  playGame() {
    console.log('====================================');
    console.log('       ยินดีต้อนรับสู่เกม Find Your Hat!');
    console.log('====================================');
    console.log('สัญลักษณ์ในเกม:');
    console.log('  * = ตัวละครของคุณ (Actor)');
    console.log('  ^ = หมวกเป้าหมาย (Hat)');
    console.log('  O = หลุมอันตราย (Hole)');
    console.log('  ░ = ทางเดินทั่วไป');
    console.log('------------------------------------');
    console.log('คำสั่งในการเดิน: u = ขึ้น, d = ลง, l = ซ้าย, r = ขวา (หรือ w/s/a/d)');
    console.log('------------------------------------\n');

    // วนลูปเกมจนกว่าเกมจะจบ (isGameOver กลายเป็น true)
    while (!this.isGameOver) {
      // 1. แสดงแผนที่ปัจจุบัน
      this.print();

      // 2. รับคำสั่งจากผู้เล่น
      const direction = prompt('Which way? (u/d/l/r): ');

      // หากผู้เล่นกดยกเลิกหรือส่งค่าว่าง
      if (!direction) {
        console.log('กรุณาใส่ทิศทางที่ต้องการเดิน (u, d, l, r)');
        continue;
      }

      // แปลงข้อความเป็นตัวพิมพ์เล็กและตัดช่องว่าง
      const move = direction.trim().toLowerCase();

      // 3. เรียกใช้งาน Method การเดินตามทิศทางที่ผู้เล่นเลือก
      switch (move) {
        case 'u':
        case 'w':
        case 'up':
          this.moveUp();
          break;
        case 'd':
        case 's':
        case 'down':
          this.moveDown();
          break;
        case 'l':
        case 'a':
        case 'left':
          this.moveLeft();
          break;
        case 'r':
        case 'd_right':
        case 'right':
          this.moveRight();
          break;
        default:
          console.log('⚠️ คำสั่งไม่ถูกต้อง! กรุณาพิมพ์ u (ขึ้น), d (ลง), l (ซ้าย), r (ขวา)');
          break;
      }

      console.log(''); // เว้นบรรทัดเพื่อความสะอาดตา
    }
  }
}

// ==========================================
// การเรียกใช้งานและเริ่มเกม (Entry Point)
// ==========================================

// ตรวจสอบว่าหากรันไฟล์นี้โดยตรง ให้เริ่มเล่นเกม
if (require.main === module) {
  // สุ่มสร้างแผนที่ขนาด สูง 6 แถว, กว้าง 10 คอลัมน์, โอกาสเกิดหลุม 20%
  const randomFieldMap = Field.generateField(6, 10, 0.2);

  // สร้าง Object ตัวอย่างเกมจากคลาส Field
  const game = new Field(randomFieldMap);

  // เริ่มต้นการเล่นเกม
  game.playGame();
}

// ส่งออกคลาส Field เพื่อให้นำไปเขียน Unit Test หรือใช้งานต่อได้
module.exports = Field;
