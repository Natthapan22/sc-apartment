# SC Apartment ศรีราชา — Landing Page

เว็บหน้าเดียวแบบ static ไม่มี backend ตอนนี้เสิร์ฟบน Render

โฟลเดอร์นี้อยู่แยกจากแอปบิลในโปรเจกต์หลัก

## ลิงก์

- หน้าเว็บ: https://sc-apartment.onrender.com/
- Repo ที่เสิร์ฟเว็บ: https://github.com/Natthapan22/sc-apartment
- Render: https://dashboard.render.com/web/srv-dclnbsnlot8c73fsvsag
- แอด LINE: https://line.me/R/ti/p/@196jwngl

## สิ่งที่ทำไปแล้ว

- สร้างเว็บหน้าเดียวสำหรับ SC Apartment ศรีราชา
- แยกข้อมูลหอไว้ใน `config.js`
- ใส่ราคาและเงื่อนไขตามประกาศ RentHub
- มี 3 ภาษา TH / EN / JP, แกลเลอรี, ตารางราคา, ตัวคำนวณค่าแรกเข้า, แผนที่, FAQ และปุ่ม LINE/โทร
- ใส่ลิงก์แอด LINE จริงแล้ว
- ใส่เบอร์โทร 086-316-7479 แล้ว
- ใส่อีเมลติดต่อ scapartment360@gmail.com แล้ว
- ใส่รูปห้องและภายนอกอาคารจากประกาศ RentHub แล้ว
- ขึ้น GitHub Pages จาก repo สาธารณะ `sc-apartment` โดยใช้ branch `deploy`
- ย้ายหน้าเว็บไปเสิร์ฟที่ Render จาก repo `sc-apartment` branch `main`

`Project-sc` เป็น repo ส่วนตัว จึงเก็บไฟล์เว็บไว้ที่โฟลเดอร์นี้ แล้วคัดลอกไป `sc-apartment` ให้ Render ดึงไปเสิร์ฟ

## 1) แก้เบอร์โทร ลิงก์ LINE ยอดมัดจำ และรูปห้อง

เปิดไฟล์ `config.js` แล้วแก้เฉพาะจุดที่มีคอมเมนต์

- เบอร์โทร: `contact.phoneDisplay` และ `contact.phoneTel`  
  ตอนนี้เป็น `086-316-7479` / `0863167479`
- LINE: `contact.lineUrl` และ `contact.lineId`  
  ตอนนี้เป็น `https://line.me/R/ti/p/@196jwngl` และ `@196jwngl`
- อีเมล: `contact.email`  
  ตอนนี้เป็น `scapartment360@gmail.com`
- Facebook: `contact.facebookUrl` และ `contact.facebookName`  
  ตอนนี้เป็นเพจ Sc.อพาร์ทเม้นท์
- มัดจำ: `pricing.depositMonths`  
  ตอนนี้เป็น `3` คือมัดจำ 3 เดือนของค่าเช่าห้องนั้น
- ระดับห้อง: `roomLevels` เปิด/ปิดด้วย `enabled` และใส่ราคาจริง ห้ามเดาราคา
- สิ่งอำนวยความสะดวก: `amenities` ตั้ง `enabled: true/false`
- FAQ: แก้ข้อความใน `faq`
- รูปห้อง: วางไฟล์ทับใน `public/images/` หรือเพิ่มรายการใน `gallery` ของ `config.js`
  - `room-01.jpg` ถึง `room-16.jpg`
  - `exterior-01.jpg`
  - รูปแชร์ลิงก์: `og-cover.jpg`
- หลังได้โดเมนจริง ให้ใส่ `seo.siteUrl` แล้วอัปเดต URL ใน `robots.txt` กับ `sitemap.xml`

ข้อมูลราคาและเงื่อนไขตั้งต้นอิงประกาศ RentHub ของเอสซี อพาร์ทเม้นท์ ศรีราชา

## 2) รันดูบนเครื่อง

ต้องเปิดผ่านเซิร์ฟเวอร์ท้องถิ่น เพราะหน้าเว็บโหลดไฟล์หลายไฟล์

```bash
cd landing
python3 -m http.server 4173
```

แล้วเปิด http://127.0.0.1:4173

หรือถ้ามี Node:

```bash
cd landing
npm start
```

แล้วเปิด http://127.0.0.1:10000

## 3) Deploy บน Render

1. Render ดึง repo สาธารณะ `sc-apartment` branch `main`
2. Build command: `yarn`
3. Start command: `yarn start`
4. ลิงก์ปัจจุบันคือ https://sc-apartment.onrender.com/
5. ถ้าเปลี่ยนโดเมน ให้นำลิงก์ไปใส่ `seo.siteUrl` แล้วอัปเดต `robots.txt` กับ `sitemap.xml`

## 4) ผูกเว็บกับ Google Business Profile

1. เปิด [Google Business Profile](https://business.google.com/) ของ SC Apartment ศรีราชา
2. ใส่ลิงก์เว็บในช่องเว็บไซต์
3. ตรวจชื่อ ที่อยู่ เบอร์โทร ให้ตรงกับ `config.js` และหมุดบน Google Maps
4. ในหน้าโปรไฟล์ กดดูว่าแผนที่ชี้พิกัดเดียวกับเว็บ

อย่าใส่รีวิวปลอม หรือสิ่งอำนวยความสะดวกที่หอยังไม่มี
