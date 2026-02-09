# คู่มือการใช้งานฟีเจอร์การเติมเงิน (Recharge Flow)

## 📋 สารบัญ

1. [ภาพรวม](#ภาพรวม)
2. [โครงสร้างโปรเจกต์](#โครงสร้างโปรเจกต์)
3. [คอมโพเนนต์หลัก](#คอมโพเนนต์หลัก)
4. [การติดตั้งและเรียกใช้](#การติดตั้งและเรียกใช้)
5. [การปรับแต่ง](#การปรับแต่ง)
6. [API Integration](#api-integration)

---

## ภาพรวม

ฟีเจอร์การเติมเงินนี้ได้รับการออกแบบเพื่อให้ประสบการณ์ที่ลื่นไหลและแม่นยำ โดยประกอบด้วยสองส่วนหลัก:

### ✅ ส่วนที่ 1: ตรวจสอบข้อมูลผู้เล่น
- **Input Fields**: ช่องสำหรับกรอก UID, Player ID
- **Server Selection**: Dropdown เลือก Server
- **Validation Display**: แสดงชื่อตัวละคร (Nickname) ที่ดึงมาจากระบบอัตโนมัติ

### 📦 ส่วนที่ 2: การเลือกแพ็กเกจ
- **Package Cards**: แสดงรายการสินค้า (Diamond/Gold) พร้อมราคา
- **Benefit Tags**: ป้ายแสดง "ส่วนลด" หรือ "จำนวนแต้มที่จะได้รับ"
- **Selection State**: ไฮไลท์แพ็กเกจที่เลือก

---

## โครงสร้างโปรเจกต์

```
src/
├── components/
│   ├── ui/
│   │   ├── card.tsx          # Card component
│   │   ├── button.tsx        # Button component
│   │   ├── input.tsx         # Input component
│   │   ├── label.tsx         # Label component
│   │   ├── select.tsx        # Select dropdown component
│   │   ├── badge.tsx         # Badge component
│   │   └── alert.tsx         # Alert component
│   ├── PlayerInfoForm.tsx    # ฟอร์มกรอกข้อมูลผู้เล่น
│   ├── PackageCard.tsx       # การ์ดแพ็กเกจแต่ละรายการ
│   └── PackageSelection.tsx  # ส่วนเลือกแพ็กเกจ
├── pages/
│   └── RechargeFlow.tsx      # หน้าหลักการเติมเงิน
├── types/
│   └── index.ts              # Type definitions
├── lib/
│   └── utils.ts              # Utility functions
├── App.tsx                   # Main App component
├── main.tsx                  # Entry point
└── index.css                 # Global styles
```

---

## คอมโพเนนต์หลัก

### 1. PlayerInfoForm Component

**ที่อยู่**: `src/components/PlayerInfoForm.tsx`

**Props**:
```typescript
interface PlayerInfoFormProps {
  onValidate: (playerInfo: PlayerInfo) => void;
  isLoading?: boolean;
  error?: string;
  initialData?: Partial<PlayerInfo>;
}
```

**ตัวอย่างการใช้งาน**:
```tsx
<PlayerInfoForm
  onValidate={(playerInfo) => {
    console.log('Player validated:', playerInfo);
  }}
  isLoading={false}
/>
```

**คุณสมบัติ**:
- ✓ ตรวจสอบข้อมูลอินพุต (UID, Player ID, Server)
- ✓ แสดงชื่อตัวละครที่ดึงมาจากระบบ
- ✓ แสดงข้อผิดพลาดเมื่อกรอกข้อมูลไม่ถูกต้อง
- ✓ สถานะการโหลด (Loading state)

---

### 2. PackageCard Component

**ที่อยู่**: `src/components/PackageCard.tsx`

**Props**:
```typescript
interface PackageCardProps {
  package: Package;
  isSelected: boolean;
  onSelect: (pkg: Package) => void;
}
```

**ตัวอย่างการใช้งาน**:
```tsx
<PackageCard
  package={packageData}
  isSelected={selectedId === packageData.id}
  onSelect={(pkg) => setSelectedPackage(pkg)}
/>
```

**คุณสมบัติ**:
- ✓ แสดงจำนวน Diamond/Gold
- ✓ แสดงราคา
- ✓ ป้ายแสดงส่วนลด (Discount Badge)
- ✓ ป้ายแสดงแต้มโบนัส (Points Badge)
- ✓ ป้ายแสดง "ยอดนิยม" หรือ "ประหยัด"
- ✓ เอฟเฟกต์ hover และ selection

---

### 3. PackageSelection Component

**ที่อยู่**: `src/components/PackageSelection.tsx`

**Props**:
```typescript
interface PackageSelectionProps {
  packages: Package[];
  onSelect: (pkg: Package) => void;
  selectedPackage: Package | null;
  isLoading?: boolean;
  onProceed?: () => void;
}
```

**ตัวอย่างการใช้งาน**:
```tsx
<PackageSelection
  packages={packages}
  onSelect={handleSelect}
  selectedPackage={selected}
  onProceed={handleProceed}
/>
```

**คุณสมบัติ**:
- ✓ แสดงตารางแพ็กเกจทั้งหมด
- ✓ สรุปแพ็กเกจที่เลือก
- ✓ คำนวณส่วนลดและแต้มโบนัส
- ✓ ปุ่มยืนยันและดำเนินการต่อ

---

### 4. RechargeFlow Page

**ที่อยู่**: `src/pages/RechargeFlow.tsx`

**คุณสมบัติ**:
- ✓ ตัวบ่งชี้ขั้นตอน (Step Indicator)
- ✓ การจัดการสถานะหลายขั้นตอน
- ✓ ตัวเลือกย้อนกลับ
- ✓ สรุปข้อมูลสุดท้ายก่อนชำระเงิน
- ✓ ข้อมูลเพิ่มเติมในแถบด้านข้าง

---

## การติดตั้งและเรียกใช้

### 1. ติดตั้ง Dependencies

```bash
npm install
# หรือ
yarn install
```

### 2. รันโปรเจกต์ในโหมด Development

```bash
npm run dev
# หรือ
yarn dev
```

### 3. Build สำหรับ Production

```bash
npm run build
# หรือ
yarn build
```

### 4. Preview Production Build

```bash
npm run preview
# หรือ
yarn preview
```

---

## การปรับแต่ง

### เปลี่ยนแพ็กเกจ

แก้ไข `src/pages/RechargeFlow.tsx` ที่ส่วน `MOCK_PACKAGES`:

```typescript
const MOCK_PACKAGES: Package[] = [
  {
    id: 'pkg-1',
    name: 'Starter Pack',
    amount: 100,
    currency: 'Diamond',
    price: 49,
    description: 'เหมาะสำหรับผู้เริ่มต้น',
  },
  // เพิ่มแพ็กเกจเพิ่มเติมที่นี่
];
```

### เปลี่ยน Server

แก้ไข `src/components/PlayerInfoForm.tsx` ที่ส่วน `SERVERS`:

```typescript
const SERVERS = [
  { id: 'server1', name: 'Server 1 - Asia' },
  { id: 'server2', name: 'Server 2 - Europe' },
  // เพิ่ม Server เพิ่มเติมที่นี่
];
```

### ปรับแต่งสี

แก้ไข `tailwind.config.ts` เพื่อเปลี่ยนสีหลัก:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        // ปรับแต่งสีที่นี่
      },
    },
  },
};
```

---

## API Integration

### 1. ตรวจสอบข้อมูลผู้เล่น

แก้ไข `src/components/PlayerInfoForm.tsx` ในฟังก์ชัน `handleValidate`:

```typescript
const handleValidate = async () => {
  // เรียก API เพื่อตรวจสอบข้อมูล
  try {
    const response = await fetch('/api/validate-player', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        uid: uid.trim(),
        playerId: playerId.trim(),
        server,
      }),
    });
    
    const data = await response.json();
    
    if (data.success) {
      onValidate({
        uid: uid.trim(),
        playerId: playerId.trim(),
        server,
        nickname: data.nickname,
        isValidated: true,
      });
    } else {
      setValidationError(data.message);
    }
  } catch (error) {
    setValidationError('เกิดข้อผิดพลาดในการตรวจสอบข้อมูล');
  }
};
```

### 2. ชำระเงิน

แก้ไข `src/pages/RechargeFlow.tsx` ในฟังก์ชัน `handleConfirmPayment`:

```typescript
const handleConfirmPayment = async () => {
  setState((prev) => ({
    ...prev,
    status: 'processing',
  }));

  try {
    const response = await fetch('/api/process-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        playerInfo: state.playerInfo,
        packageId: state.selectedPackage?.id,
        amount: state.selectedPackage?.price,
      }),
    });
    
    const data = await response.json();
    
    if (data.success) {
      setState((prev) => ({
        ...prev,
        status: 'completed',
      }));
    } else {
      setState((prev) => ({
        ...prev,
        status: 'error',
        error: data.message,
      }));
    }
  } catch (error) {
    setState((prev) => ({
      ...prev,
      status: 'error',
      error: 'เกิดข้อผิดพลาดในการชำระเงิน',
    }));
  }
};
```

---

## Types

### PlayerInfo

```typescript
interface PlayerInfo {
  uid: string;
  playerId: string;
  server: string;
  nickname: string;
  isValidated: boolean;
}
```

### Package

```typescript
interface Package {
  id: string;
  name: string;
  amount: number;
  currency: string;
  price: number;
  discount?: number;
  points?: number;
  badge?: string;
  description?: string;
}
```

### RechargeSession

```typescript
interface RechargeSession {
  playerInfo: PlayerInfo;
  selectedPackage: Package | null;
  status: 'idle' | 'validating' | 'processing' | 'completed' | 'error';
  error?: string;
}
```

---

## 🎨 UI Components ที่ใช้

โปรเจกต์นี้ใช้ **shadcn/ui** components:

- **Card**: แสดงข้อมูลในกล่อง
- **Button**: ปุ่มการกระทำ
- **Input**: ช่องกรอกข้อมูล
- **Label**: ป้ายชื่อ
- **Select**: Dropdown เลือก
- **Badge**: ป้ายแสดง
- **Alert**: แสดงข้อความแจ้งเตือน

---

## 🚀 Best Practices

1. **Validation**: ตรวจสอบข้อมูลทั้งด้าน client และ server
2. **Error Handling**: แสดงข้อความข้อผิดพลาดที่ชัดเจน
3. **Loading States**: แสดงสถานะการโหลดเพื่อให้ผู้ใช้รู้ว่ากำลังประมวลผล
4. **Accessibility**: ใช้ semantic HTML และ ARIA labels
5. **Responsive Design**: ทดสอบบนอุปกรณ์ต่างๆ

---

## 📝 หมายเหตุ

- ข้อมูลแพ็กเกจปัจจุบันเป็นข้อมูล Mock ให้แทนที่ด้วย API จริง
- การตรวจสอบข้อมูลผู้เล่นปัจจุบันเป็นการจำลอง ให้เชื่อมต่อกับ Backend API
- การชำระเงินปัจจุบันเป็นการจำลอง ให้เชื่อมต่อกับ Payment Gateway

---

## 📞 Support

หากมีคำถามหรือปัญหา โปรดติดต่อทีมพัฒนา
