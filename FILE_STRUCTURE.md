# โครงสร้างไฟล์โปรเจกต์ (File Structure)

## 📁 ภาพรวมโครงสร้าง

```
recharge-system/
├── src/
│   ├── components/              # React Components
│   │   ├── ui/                  # UI Components (shadcn/ui)
│   │   │   ├── card.tsx         # Card container component
│   │   │   ├── button.tsx       # Button component
│   │   │   ├── input.tsx        # Input field component
│   │   │   ├── label.tsx        # Label component
│   │   │   ├── select.tsx       # Select dropdown component
│   │   │   ├── badge.tsx        # Badge/tag component
│   │   │   └── alert.tsx        # Alert notification component
│   │   ├── PlayerInfoForm.tsx   # ฟอร์มกรอกข้อมูลผู้เล่น
│   │   ├── PackageCard.tsx      # การ์ดแพ็กเกจแต่ละรายการ
│   │   └── PackageSelection.tsx # ส่วนเลือกแพ็กเกจ
│   ├── pages/                   # Page Components
│   │   └── RechargeFlow.tsx     # หน้าหลักการเติมเงิน
│   ├── types/                   # TypeScript Type Definitions
│   │   └── index.ts             # ประเภทข้อมูลทั้งหมด
│   ├── lib/                     # Utility Functions
│   │   └── utils.ts             # ฟังก์ชันช่วยเหลือ
│   ├── App.tsx                  # Main App Component
│   ├── main.tsx                 # Entry Point
│   └── index.css                # Global Styles
├── public/                      # Static Assets
├── .env                         # Environment Variables
├── .gitignore                   # Git Ignore File
├── index.html                   # HTML Entry Point
├── package.json                 # Project Dependencies
├── package-lock.json            # Dependency Lock File
├── tsconfig.json                # TypeScript Configuration
├── tsconfig.app.json            # App TypeScript Configuration
├── tsconfig.node.json           # Node TypeScript Configuration
├── vite.config.ts               # Vite Configuration
├── vitest.config.ts             # Vitest Configuration
├── tailwind.config.ts           # Tailwind CSS Configuration
├── postcss.config.js            # PostCSS Configuration
├── eslint.config.js             # ESLint Configuration
├── components.json              # shadcn/ui Configuration
├── README.md                    # Project README
├── IMPLEMENTATION_GUIDE.md      # Implementation Guide (ไฟล์นี้)
└── FILE_STRUCTURE.md            # File Structure Documentation
```

---

## 📄 รายละเอียดไฟล์ที่สำคัญ

### Core Components

#### `src/components/PlayerInfoForm.tsx`
**วัตถุประสงค์**: ฟอร์มสำหรับกรอกข้อมูลผู้เล่น

**ความรับผิดชอบ**:
- รับข้อมูล UID, Player ID, Server
- ตรวจสอบความถูกต้องของข้อมูล
- แสดงชื่อตัวละครที่ดึงมาจากระบบ
- จัดการข้อผิดพลาดและสถานะการโหลด

**Props**:
```typescript
{
  onValidate: (playerInfo: PlayerInfo) => void;
  isLoading?: boolean;
  error?: string;
  initialData?: Partial<PlayerInfo>;
}
```

---

#### `src/components/PackageCard.tsx`
**วัตถุประสงค์**: การ์ดแสดงแพ็กเกจแต่ละรายการ

**ความรับผิดชอบ**:
- แสดงข้อมูลแพ็กเกจ (ชื่อ, จำนวน, ราคา)
- แสดงป้ายแสดง (Badge) เช่น ส่วนลด, แต้มโบนัส
- แสดงสถานะการเลือก
- จัดการ interaction (click, hover)

**Props**:
```typescript
{
  package: Package;
  isSelected: boolean;
  onSelect: (pkg: Package) => void;
}
```

---

#### `src/components/PackageSelection.tsx`
**วัตถุประสงค์**: ส่วนเลือกแพ็กเกจและสรุปข้อมูล

**ความรับผิดชอบ**:
- แสดงตารางแพ็กเกจทั้งหมด
- สรุปแพ็กเกจที่เลือก
- คำนวณราคารวมและส่วนลด
- จัดการปุ่มการกระทำ

**Props**:
```typescript
{
  packages: Package[];
  onSelect: (pkg: Package) => void;
  selectedPackage: Package | null;
  isLoading?: boolean;
  onProceed?: () => void;
}
```

---

### Pages

#### `src/pages/RechargeFlow.tsx`
**วัตถุประสงค์**: หน้าหลักการเติมเงิน

**ความรับผิดชอบ**:
- จัดการการไหลของการเติมเงิน (Flow)
- แสดงตัวบ่งชี้ขั้นตอน (Step Indicator)
- จัดการสถานะหลายขั้นตอน
- ประสานงานระหว่าง components
- จัดการ state ของการเติมเงิน

**State Management**:
- `currentStep`: ขั้นตอนปัจจุบัน
- `playerInfo`: ข้อมูลผู้เล่น
- `selectedPackage`: แพ็กเกจที่เลือก
- `status`: สถานะการประมวลผล

---

### Types

#### `src/types/index.ts`
**ประเภทข้อมูลหลัก**:

```typescript
// ข้อมูลผู้เล่น
interface PlayerInfo {
  uid: string;
  playerId: string;
  server: string;
  nickname: string;
  isValidated: boolean;
}

// ข้อมูลแพ็กเกจ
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

// สถานะการเติมเงิน
interface RechargeSession {
  playerInfo: PlayerInfo;
  selectedPackage: Package | null;
  status: 'idle' | 'validating' | 'processing' | 'completed' | 'error';
  error?: string;
}
```

---

### Utilities

#### `src/lib/utils.ts`
**ฟังก์ชันช่วยเหลือ**:

```typescript
// รวม classNames โดยใช้ clsx และ tailwind-merge
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

### UI Components

#### `src/components/ui/card.tsx`
- `Card`: Container หลัก
- `CardHeader`: ส่วนหัว
- `CardTitle`: ชื่อเรื่อง
- `CardDescription`: คำอธิบาย
- `CardContent`: เนื้อหา
- `CardFooter`: ส่วนท้าย

#### `src/components/ui/button.tsx`
- Variants: `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`
- Sizes: `default`, `sm`, `lg`, `icon`

#### `src/components/ui/input.tsx`
- Input field พื้นฐาน
- Support สำหรับ placeholder, disabled, etc.

#### `src/components/ui/label.tsx`
- Label สำหรับ form fields
- Accessibility support

#### `src/components/ui/select.tsx`
- Dropdown select component
- Multiple options support
- Keyboard navigation

#### `src/components/ui/badge.tsx`
- Badge/tag display
- Variants: `default`, `secondary`, `destructive`, `outline`

#### `src/components/ui/alert.tsx`
- Alert notification
- Variants: `default`, `destructive`
- Support สำหรับ title และ description

---

### Configuration Files

#### `vite.config.ts`
- Vite configuration
- React plugin setup
- Build optimization

#### `tailwind.config.ts`
- Tailwind CSS configuration
- Custom theme colors
- Plugin setup

#### `tsconfig.json`
- TypeScript compiler options
- Path aliases
- Strict mode

#### `eslint.config.js`
- ESLint configuration
- React rules
- TypeScript support

---

### Entry Points

#### `index.html`
- HTML entry point
- Root div for React
- Script reference to main.tsx

#### `src/main.tsx`
- React application entry
- Root component mounting
- CSS import

#### `src/App.tsx`
- Main App component
- Renders RechargeFlow page

---

## 🔄 Data Flow

```
App.tsx
  └── RechargeFlow.tsx
      ├── Step 1: PlayerInfoForm
      │   ├── Input: UID, Player ID, Server
      │   └── Output: PlayerInfo (validated)
      │
      ├── Step 2: PackageSelection
      │   ├── Input: Packages array
      │   ├── Component: PackageCard (multiple)
      │   └── Output: Selected Package
      │
      └── Step 3: Summary & Payment
          ├── Display: Player Info + Package Info
          └── Action: Confirm Payment
```

---

## 📦 Dependencies

### Main Dependencies
- **react**: UI library
- **react-dom**: React DOM rendering
- **react-hook-form**: Form management
- **zod**: Schema validation
- **tailwindcss**: CSS framework
- **lucide-react**: Icon library
- **@radix-ui/***: Accessible UI components

### Dev Dependencies
- **typescript**: Type checking
- **vite**: Build tool
- **vitest**: Testing framework
- **eslint**: Code linting
- **tailwindcss**: CSS processing

---

## 🎯 Component Hierarchy

```
RechargeFlow (Page)
├── Header Section
├── Step Indicator
├── Main Content Area
│   ├── PlayerInfoForm (Step 1)
│   ├── PackageSelection (Step 2)
│   │   └── PackageCard (Multiple)
│   └── Summary (Step 3)
└── Sidebar
    ├── Current Step Info
    ├── Player Info Display
    ├── Package Info Display
    └── Benefits Info
```

---

## 💾 State Management

### Local State (RechargeFlow)
```typescript
{
  playerInfo: PlayerInfo;
  selectedPackage: Package | null;
  status: 'idle' | 'validating' | 'processing' | 'completed' | 'error';
  currentStep: 'player-info' | 'package-selection' | 'summary';
  error?: string;
}
```

### Component Props Flow
```
RechargeFlow
  ├── PlayerInfoForm
  │   └── onValidate callback
  ├── PackageSelection
  │   ├── packages prop
  │   ├── onSelect callback
  │   └── selectedPackage prop
  └── Summary Display
      └── Read-only data display
```

---

## 🚀 Build Output

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── vite.svg
```

---

## 📝 File Naming Conventions

- **Components**: PascalCase (e.g., `PlayerInfoForm.tsx`)
- **Pages**: PascalCase (e.g., `RechargeFlow.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Types**: camelCase (e.g., `index.ts`)
- **CSS**: lowercase (e.g., `index.css`)

---

## 🔗 Import Paths

```typescript
// Components
import { PlayerInfoForm } from '../components/PlayerInfoForm';

// Types
import { PlayerInfo, Package } from '../types';

// Utilities
import { cn } from '../lib/utils';

// UI Components
import { Card, CardContent } from '../components/ui/card';
```

---

## ✅ Checklist สำหรับการเพิ่มฟีเจอร์ใหม่

- [ ] สร้าง component ใหม่ใน `src/components/`
- [ ] สร้าง type definitions ใน `src/types/index.ts`
- [ ] เพิ่ม props interface
- [ ] เพิ่ม export ใน component file
- [ ] ใช้ UI components จาก `src/components/ui/`
- [ ] ทดสอบ component
- [ ] อัปเดต documentation

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Vite Documentation](https://vitejs.dev)
