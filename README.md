# SC Apartment ศรีราชา — Landing Page

เว็บหน้าเดียวแบบ static ไม่มี backend โฮสต์ฟรีบน GitHub Pages หรือ Cloudflare Pages ได้

โฟลเดอร์นี้อยู่แยกจากแอปบิลในโปรเจกต์หลัก

เว็บที่เปิดสาธารณะ: https://natthapan22.github.io/sc-apartment/

`Project-sc` เป็น repo ส่วนตัว บัญชี GitHub Free เปิด Pages จาก repo ส่วนตัวไม่ได้ จึงเสิร์ฟหน้าเว็บจาก repo สาธารณะ `sc-apartment`

## 1) แก้เบอร์โทร ลิงก์ LINE ยอดมัดจำ และรูปห้อง

เปิดไฟล์ `config.js` แล้วแก้เฉพาะจุดที่มีคอมเมนต์

- เบอร์โทร: `contact.phoneDisplay` และ `contact.phoneTel`  
  ตอนนี้เป็น `086-316-7XXX` / `0863167XXX`  
  ใส่เบอร์เต็มเมื่อพร้อมเผยแพร่ เช่น `086-316-7479` และ `0863167479`
- LINE: `contact.lineUrl` และ `contact.lineId`  
  placeholder คือ `https://line.me/ti/p/~YOUR_LINE_ID`  
  ถ้าเป็น LINE OA ให้ใช้รูปแบบ `https://line.me/R/ti/p/@xxxx`
- มัดจำ: `pricing.depositAmount`  
  ใส่ตัวเลข เช่น `5000` หรือคง `null` เพื่อโชว์คำว่า สอบถามเพิ่มเติม
- ระดับห้อง: `roomLevels` เปิด/ปิดด้วย `enabled` และใส่ราคาจริง ห้ามเดาราคา
- สิ่งอำนวยความสะดวก: `amenities` ตั้ง `enabled: true/false`
- FAQ: แก้ข้อความใน `faq`
- รูปห้อง: วางไฟล์ทับใน `public/images/` ให้ชื่อเดิม
  - `room-01.jpg` `room-02.jpg` `room-03.jpg`
  - `common-01.jpg` `common-02.jpg`
  - `exterior-01.jpg` `exterior-02.jpg`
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
npx --yes serve -l 4173
```

## 3) Deploy ฟรี

### GitHub Pages

1. สร้าง repo ใหม่ แล้วอัปโหลด**เฉพาะไฟล์ในโฟลเดอร์ `landing/`** ขึ้นไป
2. ไปที่ Settings → Pages
3. Source เลือก Deploy from a branch, branch `main`, โฟลเดอร์ `/ (root)`
4. รอได้ลิงก์ เช่น `https://USERNAME.github.io/REPO/`
5. นำลิงก์ไปใส่ `seo.siteUrl` แล้ว push อีกรอบ

ถ้าจะใช้ repo นี้ทั้งก้อน ให้ตั้ง Pages ให้เสิร์ฟโฟลเดอร์ `landing` ผ่าน GitHub Actions เพราะหน้าเว็บไม่ได้อยู่ที่ root ของโปรเจกต์บิล

### Cloudflare Pages

1. เข้า Cloudflare Dashboard → Workers & Pages → Create → Pages
2. เชื่อม GitHub repo
3. ถ้า repo มีแค่เว็บนี้: Framework preset = None, Build command ว่าง, Output directory = `/`
4. ถ้า repo มีแอปบิลด้วย: ตั้ง Root directory เป็น `landing` และไม่ต้องมีคำสั่ง build
5. กด Deploy แล้วใช้โดเมน `*.pages.dev` หรือผูกโดเมนของตัวเอง

## 4) ผูกเว็บกับ Google Business Profile

1. เปิด [Google Business Profile](https://business.google.com/) ของ SC Apartment ศรีราชา
2. ใส่ลิงก์เว็บในช่องเว็บไซต์
3. ตรวจชื่อ ที่อยู่ เบอร์โทร ให้ตรงกับ `config.js` และหมุดบน Google Maps
4. ในหน้าโปรไฟล์ กดดูว่าแผนที่ชี้พิกัดเดียวกับเว็บ

อย่าใส่รีวิวปลอม หรือสิ่งอำนวยความสะดวกที่หอยังไม่มี
