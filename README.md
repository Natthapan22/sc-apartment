# SC Apartment ศรีราชา — Landing Page

เว็บหน้าเดียวแบบ static ไม่มี backend

Repo ต้นทางของโค้ดอยู่ใน `Project-sc` โฟลเดอร์ `landing/`  
repo นี้ใช้เสิร์ฟหน้าเว็บสาธารณะ เพราะ `Project-sc` เป็น repo ส่วนตัว

## ลิงก์

- หน้าเว็บ: https://natthapan22.github.io/sc-apartment/
- Repo นี้: https://github.com/Natthapan22/sc-apartment
- แอด LINE: https://line.me/R/ti/p/@196jwngl

## สิ่งที่ทำไปแล้ว

- สร้างเว็บหน้าเดียวสำหรับ SC Apartment ศรีราชา เปิดดูรายละเอียดครบบนมือถือได้
- แยกข้อมูลหอไว้ใน `config.js` ให้แก้เบอร์ ราคา รูป และ FAQ ได้
- ใส่ราคาและเงื่อนไขตามประกาศ RentHub เช่น สตูดิโอ 35 ตร.ม. ค่าเช่า 2,800–4,500 บาท และสัญญาสั้น 1/3/6 เดือน
- มี 3 ภาษา TH / EN / JP, แกลเลอรีรูป, ตารางราคา, ตัวคำนวณค่าแรกเข้า, แผนที่, FAQ และปุ่ม LINE/โทรติดจอ
- ใส่ลิงก์แอด LINE จริงแล้ว
- ใส่เบอร์โทร 086-316-7479 แล้ว
- ใส่อีเมลติดต่อ scapartment360@gmail.com แล้ว
- ใส่รูปห้องและภายนอกอาคารจากประกาศ RentHub แล้ว
- ขึ้น GitHub Pages จาก branch `deploy`

## ยังค้างอยู่

- ยังไม่มีโดเมนของตัวเอง จึงยังใช้ URL ที่มี `github.io`

## แก้ข้อมูลหอ

เปิดไฟล์ `config.js`

- เบอร์โทร: `contact.phoneDisplay` และ `contact.phoneTel`
- LINE: `contact.lineUrl` และ `contact.lineId`
- อีเมล: `contact.email`
- มัดจำ: `pricing.depositAmount`
- รูปห้อง: วางทับไฟล์ใน `public/images/` หรือเพิ่มรายการใน `gallery` ของ `config.js`

ถ้าจะขึ้นเว็บใหม่ ให้ push ไปที่ branch `deploy`

## รันดูบนเครื่อง

```bash
python3 -m http.server 4173
```

แล้วเปิด http://127.0.0.1:4173
