/**
 * SC Apartment ศรีราชา — ไฟล์ข้อมูลกลาง
 * เจ้าของหอแก้เฉพาะไฟล์นี้ แล้วรีเฟรชหน้าเว็บ
 *
 * จุดที่ต้องเปลี่ยนก่อนขึ้นเว็บจริง:
 * 1) contact.phoneDisplay / contact.phoneTel
 * 2) contact.lineUrl / contact.lineId  (ตอนนี้เป็นลิงก์ LINE จริงแล้ว)
 *    contact.email
 * 3) pricing.depositAmount  (ใส่ตัวเลข หรือคง null เพื่อโชว์ "สอบถามเพิ่มเติม")
 * 4) รูปใน public/images/ วางทับชื่อไฟล์เดิมได้เลย
 * 5) seo.siteUrl  ใส่โดเมนจริงหลัง deploy
 */
window.SC_CONFIG = {
  name: {
    th: "SC Apartment ศรีราชา",
    en: "SC Apartment Sriracha",
    jp: "SCアパートメント シーラチャー",
  },
  nameShort: "SC Apartment",

  address: {
    th: "130/27 ซอยสุขุมวิท 32 ถนนสุรศักดิ์ ตำบลศรีราชา อำเภอศรีราชา จังหวัดชลบุรี 20110",
    en: "130/27 Soi Sukhumvit 32, Surasak Road, Si Racha, Chonburi 20110, Thailand",
    jp: "タイ王国 チョンブリー県 シーラチャー ソイ・スクンビット32 130/27 20110",
    streetAddress: "130/27 ซอยสุขุมวิท 32 ถนนสุรศักดิ์",
    addressLocality: "ศรีราชา",
    addressRegion: "ชลบุรี",
    postalCode: "20110",
    addressCountry: "TH",
  },

  geo: {
    lat: 13.161629756655485,
    lng: 100.92556302578474,
  },

  maps: {
    // ลิงก์นำทาง Google Maps
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=13.161629756655485,100.92556302578474",
    // iframe embed — ถ้าจะเปลี่ยนพิกัด ให้แก้ทั้ง lat/lng และลิงก์นี้
    embedUrl:
      "https://maps.google.com/maps?q=13.161629756655485,100.92556302578474&z=16&output=embed",
  },

  contact: {
    /**
     * แก้เบอร์โทรที่นี่
     */
    phoneDisplay: "086-316-7479",
    phoneTel: "0863167479", // ใส่ตัวเลขอย่างเดียว

    lineUrl: "https://line.me/R/ti/p/@196jwngl",
    lineId: "@196jwngl",
    email: "scapartment360@gmail.com",
  },

  seo: {
    // ใส่ URL จริงหลังขึ้น GitHub Pages / Cloudflare Pages เช่น https://username.github.io/sc-apartment/
    siteUrl: "https://natthapan22.github.io/sc-apartment/",
    ogImage: "public/images/og-cover.jpg",
    title: {
      th: "SC Apartment ศรีราชา | หอพักใกล้โรบินสัน ศรีราชา สัญญาสั้นได้",
      en: "SC Apartment Sriracha | Apartment near Robinson Sriracha, short contracts",
      jp: "SCアパートメント シーラチャー｜ロビンソン近く・短期契約可",
    },
    description: {
      th: "อพาร์ทเม้นท์ ศรีราชา ห้องสตูดิโอ 35 ตร.ม. ใกล้โรบินสัน ศรีราชา 910 ม. รับสัญญาสั้น 1–6 เดือน ฟรี Wi-Fi ใกล้ ม.เกษตร ศรีราชา",
      en: "SC Apartment Sriracha: 35 sq.m. studio, 910 m from Robinson Sriracha, 1–6 month contracts, free Wi-Fi, near Kasetsart University Sriracha.",
      jp: "シーラチャーのアパート。35㎡スタジオ、ロビンソンまで910m、1〜6ヶ月契約可、Wi-Fi無料。カセサート大学シーラチャーキャンパス近く。",
    },
  },

  room: {
    type: "studio",
    sizeSqm: 35,
    /**
     * ระดับห้องตั้งค่าได้ที่นี่
     * ประกาศ RentHub ระบุช่วงราคาสัญญา 1 ปี 2,800–4,500 บาท และยังไม่แยกราคาห้องพัดลม/แอร์
     * ถ้าจะแยกระดับ ให้เพิ่มรายการใน roomLevels แล้วใส่ราคาจริง
     */
    yearlyRentMin: 2800,
    yearlyRentMax: 4500,
  },

  roomLevels: [
    {
      id: "studio",
      enabled: true,
      name: {
        th: "สตูดิโอ 35 ตร.ม.",
        en: "Studio 35 sq.m.",
        jp: "スタジオ 35㎡",
      },
      // ใช้ราคาเริ่มต้นของช่วง 2,800–4,500 สำหรับประมาณการสัญญารายปี
      yearlyRent: 2800,
      yearlyRentNote: true,
      shortTerm: { 1: 5200, 3: 4800, 6: 4500 },
    },
    // ตัวอย่างเมื่อต้องการแยกระดับห้อง — เปิด enabled: true แล้วใส่ราคาจริง ห้ามเดาราคา
    // {
    //   id: "fan",
    //   enabled: false,
    //   name: { th: "ห้องพัดลม", en: "Fan room", jp: "扇風機ルーム" },
    //   yearlyRent: 2800,
    //   yearlyRentNote: false,
    //   shortTerm: { 1: 5200, 3: 4800, 6: 4500 },
    // },
    // {
    //   id: "air",
    //   enabled: false,
    //   name: { th: "ห้องแอร์", en: "Air-con room", jp: "エアコンルーム" },
    //   yearlyRent: 4500,
    //   yearlyRentNote: false,
    //   shortTerm: { 1: 5200, 3: 4800, 6: 4500 },
    // },
  ],

  pricing: {
    advanceMonths: 2,
    /**
     * เงินประกัน / มัดจำ
     * ใส่ตัวเลข เช่น 5000
     * หรือคง null เพื่อแสดง "สอบถามเพิ่มเติม" (ตรงกับประกาศ RentHub: โทรสอบถาม)
     */
    depositAmount: null,
    electricPerUnit: 7,
    waterPerUnit: 28,
    wifiFree: true,
    shortTerm: {
      1: 5200,
      3: 4800,
      6: 4500,
    },
  },

  amenities: [
    { id: "wifi", enabled: true },
    { id: "parking", enabled: true },
    { id: "motoParking", enabled: true },
    { id: "lift", enabled: true },
    { id: "cctv", enabled: true },
    { id: "security", enabled: true },
    { id: "keycard", enabled: true },
    { id: "fingerprint", enabled: true },
    // รายการด้านล่างปิดไว้ เพราะประกาศ RentHub ยังไม่ระบุว่ามี
    { id: "air", enabled: false },
    { id: "fan", enabled: false },
    { id: "furniture", enabled: false },
    { id: "waterHeater", enabled: false },
    { id: "tv", enabled: false },
    { id: "fridge", enabled: false },
    { id: "laundry", enabled: false },
    { id: "pool", enabled: false },
  ],

  nearby: [
    {
      id: "robinson",
      distanceLabel: { th: "910 ม.", en: "910 m", jp: "910 m" },
      time: {
        th: "เดินประมาณ 12 นาที · รถประมาณ 3 นาที",
        en: "About 12 min walk · 3 min drive",
        jp: "徒歩約12分・車約3分",
      },
      name: {
        th: "โรบินสัน ศรีราชา",
        en: "Robinson Sriracha",
        jp: "ロビンソン シーラチャー",
      },
    },
    {
      id: "central",
      distanceLabel: { th: "2.1 กม.", en: "2.1 km", jp: "2.1 km" },
      time: {
        th: "รถประมาณ 6 นาที",
        en: "About 6 min drive",
        jp: "車で約6分",
      },
      name: {
        th: "เซ็นทรัล ศรีราชา",
        en: "Central Sriracha",
        jp: "セントラル シーラチャー",
      },
    },
    {
      id: "ku",
      distanceLabel: { th: "4.7 กม.", en: "4.7 km", jp: "4.7 km" },
      time: {
        th: "รถประมาณ 12 นาที",
        en: "About 12 min drive",
        jp: "車で約12分",
      },
      name: {
        th: "ม.เกษตรศาสตร์ วิทยาเขตศรีราชา",
        en: "Kasetsart University Sriracha Campus",
        jp: "カセサート大学 シーラチャーキャンパス",
      },
    },
  ],

  gallery: [
    {
      category: "room",
      src: "public/images/room-01.jpg",
      alt: { th: "ภายในห้อง รูปที่ 1", en: "Room interior 1", jp: "室内 1" },
    },
    {
      category: "room",
      src: "public/images/room-02.jpg",
      alt: { th: "ภายในห้อง รูปที่ 2", en: "Room interior 2", jp: "室内 2" },
    },
    {
      category: "room",
      src: "public/images/room-03.jpg",
      alt: { th: "ภายในห้อง รูปที่ 3", en: "Room interior 3", jp: "室内 3" },
    },
    {
      category: "room",
      src: "public/images/room-04.jpg",
      alt: { th: "ภายในห้อง รูปที่ 4", en: "Room interior 4", jp: "室内 4" },
    },
    {
      category: "room",
      src: "public/images/room-05.jpg",
      alt: { th: "ภายในห้อง รูปที่ 5", en: "Room interior 5", jp: "室内 5" },
    },
    {
      category: "room",
      src: "public/images/room-06.jpg",
      alt: { th: "ภายในห้อง รูปที่ 6", en: "Room interior 6", jp: "室内 6" },
    },
    {
      category: "room",
      src: "public/images/room-07.jpg",
      alt: { th: "ภายในห้อง รูปที่ 7", en: "Room interior 7", jp: "室内 7" },
    },
    {
      category: "room",
      src: "public/images/room-08.jpg",
      alt: { th: "ภายในห้อง รูปที่ 8", en: "Room interior 8", jp: "室内 8" },
    },
    {
      category: "room",
      src: "public/images/room-09.jpg",
      alt: { th: "ภายในห้อง รูปที่ 9", en: "Room interior 9", jp: "室内 9" },
    },
    {
      category: "room",
      src: "public/images/room-10.jpg",
      alt: { th: "ภายในห้อง รูปที่ 10", en: "Room interior 10", jp: "室内 10" },
    },
    {
      category: "room",
      src: "public/images/room-11.jpg",
      alt: { th: "ภายในห้อง รูปที่ 11", en: "Room interior 11", jp: "室内 11" },
    },
    {
      category: "room",
      src: "public/images/room-12.jpg",
      alt: { th: "ภายในห้อง รูปที่ 12", en: "Room interior 12", jp: "室内 12" },
    },
    {
      category: "room",
      src: "public/images/room-13.jpg",
      alt: { th: "ภายในห้อง รูปที่ 13", en: "Room interior 13", jp: "室内 13" },
    },
    {
      category: "room",
      src: "public/images/room-14.jpg",
      alt: { th: "ภายในห้อง รูปที่ 14", en: "Room interior 14", jp: "室内 14" },
    },
    {
      category: "room",
      src: "public/images/room-15.jpg",
      alt: { th: "ภายในห้อง รูปที่ 15", en: "Room interior 15", jp: "室内 15" },
    },
    {
      category: "room",
      src: "public/images/room-16.jpg",
      alt: { th: "ภายในห้อง รูปที่ 16", en: "Room interior 16", jp: "室内 16" },
    },
    {
      category: "exterior",
      src: "public/images/exterior-01.jpg",
      alt: { th: "ภายนอกอาคาร SC Apartment", en: "SC Apartment building exterior", jp: "SCアパートメント外観" },
    },
  ],

  faq: [
    {
      q: {
        th: "รับสัญญาสั้นไหม?",
        en: "Do you accept short-term contracts?",
        jp: "短期契約はできますか？",
      },
      a: {
        th: "รับสัญญา 1 เดือน 3 เดือน และ 6 เดือน ค่าเช่า 5,200 / 4,800 / 4,500 บาทต่อเดือน ตามลำดับ",
        en: "Yes. 1, 3, and 6 month contracts are available at 5,200 / 4,800 / 4,500 THB per month.",
        jp: "はい。1ヶ月・3ヶ月・6ヶ月契約があり、家賃はそれぞれ月5,200 / 4,800 / 4,500バーツです。",
      },
    },
    {
      q: {
        th: "มีที่จอดรถไหม?",
        en: "Is parking available?",
        jp: "駐車場はありますか？",
      },
      a: {
        th: "มีที่จอดรถยนต์ และที่จอดมอเตอร์ไซค์/จักรยาน ตามประกาศที่พัก",
        en: "Yes. Car parking and motorcycle/bicycle parking are listed for this property.",
        jp: "はい。自動車駐車場とバイク・自転車置き場があります。",
      },
    },
    {
      q: {
        th: "นัดดูห้องวันไหนได้บ้าง?",
        en: "When can I schedule a room viewing?",
        jp: "内見はいつできますか？",
      },
      a: {
        th: "วันและเวลานัดดูห้องยังไม่ได้ระบุในประกาศ กรุณาทัก LINE หรือโทรเพื่อนัดหมาย",
        en: "Viewing days are not listed publicly. Please contact via LINE or phone to book a visit.",
        jp: "内見可能な日時は公開情報にありません。LINEまたは電話でご予約ください。",
      },
    },
    {
      q: {
        th: "ขั้นตอนจองห้องเป็นอย่างไร?",
        en: "How do I reserve a room?",
        jp: "予約の流れを教えてください。",
      },
      a: {
        th: "ทัก LINE หรือโทรสอบถามห้องว่าง นัดดูห้อง แล้วยืนยันเงื่อนไขกับผู้ดูแลก่อนชำระเงิน อย่าโอนเงินก่อนได้คุยและตรวจสอบที่พัก",
        en: "Message LINE or call to check availability, book a viewing, then confirm terms with the caretaker before paying. Do not transfer money before verifying the property.",
        jp: "LINEまたは電話で空室確認と内見予約をし、支払い前に条件を確認してください。現地確認前の送金はしないでください。",
      },
    },
  ],
};
