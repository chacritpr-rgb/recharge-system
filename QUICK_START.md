# 🚀 Quick Start Guide - ระบบเติมเงิน

## ✨ ฟีเจอร์ที่ได้รับการพัฒนา

ระบบเติมเงินนี้ประกอบด้วย **3 ขั้นตอนหลัก**:

### 1️⃣ ตรวจสอบข้อมูลผู้เล่น
```
┌─────────────────────────────────┐
│  ป้อนข้อมูลผู้เล่น              │
├─────────────────────────────────┤
│ • UID                           │
│ • Player ID                     │
│ • Server (Dropdown)             │
│ ✓ ชื่อตัวละคร (Auto-filled)    │
└─────────────────────────────────┘
```

### 2️⃣ เลือกแพ็กเกจ
```
┌──────────┬──────────┬──────────┐
│ Starter  │ Popular  │ Premium  │
│ 100 💎   │ 500 💎   │ 1000 💎  │
│ ฿49      │ ฿199     │ ฿349     │
│          │ -10%     │ -15%     │
│          │ +50 pts  │ +150 pts │
└──────────┴──────────┴──────────┘
```

### 3️⃣ สรุปและชำระเงิน
```
┌─────────────────────────────────┐
│  สรุปข้อมูล                     │
├─────────────────────────────────┤
│ ผู้เล่น: Player_1234            │
│ แพ็กเกจ: Popular Pack           │
│ จำนวน: 500 Diamond              │
│ ราคา: ฿199                      │
│ ✓ ยืนยันและชำระเงิน            │
└─────────────────────────────────┘
```

---

## 📦 ไฟล์ที่สร้างขึ้น

### Core Components (3 ไฟล์)
```
✅ PlayerInfoForm.tsx      - ฟอร์มกรอกข้อมูลผู้เล่น
✅ PackageCard.tsx         - การ์ดแพ็กเกจแต่ละรายการ
✅ PackageSelection.tsx    - ส่วนเลือกแพ็กเกจ
```

### UI Components (7 ไฟล์)
```
✅ card.tsx        - Card container
✅ button.tsx      - Button component
✅ input.tsx       - Input field
✅ label.tsx       - Label
✅ select.tsx      - Dropdown
✅ badge.tsx       - Badge/tag
✅ alert.tsx       - Alert notification
```

### Pages (1 ไฟล์)
```
✅ RechargeFlow.tsx - หน้าหลักการเติมเงิน
```

### Support Files (4 ไฟล์)
```
✅ types/index.ts  - Type definitions
✅ lib/utils.ts    - Utility functions
✅ App.tsx         - Main app component
✅ main.tsx        - Entry point
✅ index.css       - Global styles
```

### Documentation (3 ไฟล์)
```
✅ IMPLEMENTATION_GUIDE.md - คู่มือการใช้งานโดยละเอียด
✅ FILE_STRUCTURE.md       - โครงสร้างไฟล์
✅ QUICK_START.md          - ไฟล์นี้
```

---

## 🎯 วิธีใช้งาน

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. รันโปรเจกต์
```bash
npm run dev
```

### 3. เปิดในเบราว์เซอร์
```
http://localhost:5173
```

---

## 🎨 UI Features

### ✅ ส่วนที่ 1: ตรวจสอบข้อมูล
- ✓ Input fields สำหรับ UID, Player ID
- ✓ Dropdown เลือก Server
- ✓ Validation display ชื่อตัวละคร
- ✓ Error handling และ loading state

### ✅ ส่วนที่ 2: เลือกแพ็กเกจ
- ✓ Package cards ที่สวยงาม
- ✓ Benefit tags (ส่วนลด, แต้มโบนัส)
- ✓ Selection state highlighting
- ✓ Responsive grid layout

### ✅ ส่วนที่ 3: สรุปข้อมูล
- ✓ Step indicator
- ✓ Player info summary
- ✓ Package info summary
- ✓ Price calculation
- ✓ Confirm & payment button

---

## 🔧 การปรับแต่ง

### เปลี่ยนแพ็กเกจ
แก้ไข `src/pages/RechargeFlow.tsx`:
```typescript
const MOCK_PACKAGES: Package[] = [
  {
    id: 'pkg-1',
    name: 'Your Package Name',
    amount: 100,
    currency: 'Diamond',
    price: 49,
    discount: 10,
    points: 50,
    badge: 'Popular',
    description: 'Your description',
  },
  // เพิ่มแพ็กเกจเพิ่มเติม
];
```

### เปลี่ยน Server
แก้ไข `src/components/PlayerInfoForm.tsx`:
```typescript
const SERVERS = [
  { id: 'server1', name: 'Your Server 1' },
  { id: 'server2', name: 'Your Server 2' },
  // เพิ่ม Server เพิ่มเติม
];
```

### เปลี่ยนสี
แก้ไข `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // เพิ่มสีเพิ่มเติม
    },
  },
}
```

---

## 🔌 API Integration

### ตรวจสอบข้อมูลผู้เล่น
```typescript
// ใน PlayerInfoForm.tsx
const response = await fetch('/api/validate-player', {
  method: 'POST',
  body: JSON.stringify({ uid, playerId, server }),
});
```

### ชำระเงิน
```typescript
// ใน RechargeFlow.tsx
const response = await fetch('/api/process-payment', {
  method: 'POST',
  body: JSON.stringify({
    playerInfo: state.playerInfo,
    packageId: state.selectedPackage?.id,
    amount: state.selectedPackage?.price,
  }),
});
```

---

## 📱 Responsive Design

โปรเจกต์ใช้ **Tailwind CSS** สำหรับ responsive design:

```
Mobile:   1 column
Tablet:   2 columns
Desktop:  3 columns (packages) + sidebar
```

---

## 🎯 Component Structure

```
RechargeFlow
├── Header
├── Step Indicator (1, 2, 3)
├── Main Content
│   ├── PlayerInfoForm (Step 1)
│   ├── PackageSelection (Step 2)
│   │   └── PackageCard × N
│   └── Summary (Step 3)
└── Sidebar
    ├── Current Step Info
    ├── Player Info
    ├── Package Info
    └── Benefits
```

---

## 🚀 Build & Deploy

### Build สำหรับ Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Output
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
```

---

## 📚 File Reference

| ไฟล์ | วัตถุประสงค์ |
|-----|-----------|
| `PlayerInfoForm.tsx` | ฟอร์มกรอกข้อมูล |
| `PackageCard.tsx` | การ์ดแพ็กเกจ |
| `PackageSelection.tsx` | ส่วนเลือกแพ็กเกจ |
| `RechargeFlow.tsx` | หน้าหลัก |
| `types/index.ts` | Type definitions |
| `lib/utils.ts` | Utility functions |

---

## 💡 Tips & Tricks

### 1. ใช้ Mock Data สำหรับ Development
```typescript
const MOCK_PACKAGES = [/* ... */];
```

### 2. ทดสอบ Responsive Design
ใช้ Chrome DevTools (F12) → Device Toolbar

### 3. ตรวจสอบ Console
ดูข้อผิดพลาด TypeScript ใน console

### 4. ใช้ React DevTools
ติดตั้ง React DevTools extension สำหรับ debugging

---

## ⚠️ Common Issues

### Issue: "Cannot find module"
**Solution**: ตรวจสอบ import path

### Issue: Styling ไม่ถูกต้อง
**Solution**: ตรวจสอบ Tailwind CSS build

### Issue: Type errors
**Solution**: ตรวจสอบ types/index.ts

---

## 📞 Support

### Documentation
- 📖 `IMPLEMENTATION_GUIDE.md` - คู่มือโดยละเอียด
- 📁 `FILE_STRUCTURE.md` - โครงสร้างไฟล์

### Resources
- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

---

## ✅ Checklist

- [ ] ติดตั้ง dependencies (`npm install`)
- [ ] รันโปรเจกต์ (`npm run dev`)
- [ ] ทดสอบทั้ง 3 ขั้นตอน
- [ ] ปรับแต่งแพ็กเกจ
- [ ] ปรับแต่ง Server
- [ ] เชื่อมต่อ API
- [ ] ทดสอบ responsive design
- [ ] Build สำหรับ production (`npm run build`)

---

## 🎉 Ready to Go!

ระบบเติมเงินของคุณพร้อมใช้งานแล้ว! 🚀

เริ่มต้นด้วย:
```bash
npm install && npm run dev
```

ขอให้สนุกกับการพัฒนา! 😊
