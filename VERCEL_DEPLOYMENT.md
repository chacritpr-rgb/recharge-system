# 🚀 Vercel Deployment Guide - ระบบเติมเงิน

## ✅ ขั้นตอนการ Deploy ไปยัง Vercel

Vercel เป็นแพลตฟอร์มที่ดีที่สุดสำหรับ deploy React apps เพราะ:
- ✅ Free tier ที่ดี
- ✅ Auto-deploy จาก GitHub
- ✅ SSL certificate ฟรี
- ✅ CDN ทั่วโลก
- ✅ Serverless functions (ถ้าต้อง)
- ✅ Analytics และ monitoring

---

## 📋 ขั้นตอนการ Deploy

### ขั้นตอนที่ 1: สร้าง GitHub Repository

#### ตัวเลือก A: ใช้ GitHub Web UI (ง่ายที่สุด)

1. ไปที่ https://github.com/new
2. กรอก Repository name: `recharge-system`
3. เลือก Public (ถ้าต้องการ)
4. คลิก "Create repository"

#### ตัวเลือก B: ใช้ Command Line

```bash
# ตั้งค่า GitHub SSH key (ถ้ายังไม่มี)
ssh-keygen -t ed25519 -C "your-email@example.com"

# Copy public key ไปที่ GitHub Settings > SSH and GPG keys
cat ~/.ssh/id_ed25519.pub

# Push code ไปยัง GitHub
cd /home/ubuntu/upload
git remote add origin git@github.com:YOUR_USERNAME/recharge-system.git
git branch -M main
git push -u origin main
```

---

### ขั้นตอนที่ 2: Deploy ไปยัง Vercel

#### ตัวเลือก A: Vercel Web UI (แนะนำ)

1. ไปที่ https://vercel.com
2. คลิก "Sign Up" (ใช้ GitHub account)
3. Authorize Vercel เข้าถึง GitHub
4. คลิก "New Project"
5. เลือก Repository `recharge-system`
6. ตั้งค่า Project:
   - **Framework Preset**: Vite
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
7. คลิก "Deploy"

#### ตัวเลือก B: Vercel CLI

```bash
# ติดตั้ง Vercel CLI
npm install -g vercel

# Login ไปยัง Vercel
vercel login

# Deploy
cd /home/ubuntu/upload
vercel

# Follow the prompts:
# ? Set up and deploy "~/upload"? [Y/n] → Y
# ? Which scope do you want to deploy to? → Your account
# ? Link to existing project? [y/N] → N
# ? What's your project's name? → recharge-system
# ? In which directory is your code located? → ./
# ? Want to modify these settings? [y/N] → N
```

---

## 🎯 หลังจาก Deploy

### ✅ ตรวจสอบ Deployment

1. Vercel จะให้ URL ชั่วคราว เช่น:
   ```
   https://recharge-system-xxxxx.vercel.app
   ```

2. ตรวจสอบเว็บไซต์ทำงานได้ถูกต้อง

3. ดู Deployment logs:
   ```bash
   vercel logs
   ```

### 🔄 Auto-Deploy

เมื่อ push code ไปยัง GitHub:
```bash
git add .
git commit -m "Update features"
git push origin main
```

Vercel จะ auto-deploy โดยอัตโนมัติ! ✨

---

## 🌐 ตั้งค่า Custom Domain (Optional)

### ขั้นตอนที่ 1: ซื้อ Domain

ซื้อ domain จาก:
- Namecheap
- GoDaddy
- Google Domains
- Cloudflare

### ขั้นตอนที่ 2: เชื่อมต่อกับ Vercel

1. ไปที่ Vercel Dashboard
2. เลือก Project `recharge-system`
3. ไปที่ "Settings" → "Domains"
4. คลิก "Add Domain"
5. ป้อน domain name (เช่น `recharge.yourdomain.com`)
6. Vercel จะให้ DNS records
7. ไปที่ Domain registrar และ update DNS records
8. รอ 24-48 ชั่วโมงให้ DNS propagate

### DNS Records ที่ต้องเพิ่ม

```
Type: CNAME
Name: recharge (หรือ subdomain ของคุณ)
Value: cname.vercel-dns.com
```

---

## 📊 Monitoring & Analytics

### ใน Vercel Dashboard

1. **Deployments**: ดู history ของ deployments
2. **Analytics**: ดู traffic, performance
3. **Logs**: ดู error logs
4. **Settings**: ตั้งค่า environment variables

### Environment Variables

ถ้าต้องการใช้ API keys:

1. ไปที่ Project Settings → Environment Variables
2. เพิ่ม variables:
   ```
   VITE_API_URL=https://api.yourdomain.com
   VITE_API_KEY=your-api-key
   ```

3. ใช้ใน code:
   ```typescript
   const apiUrl = import.meta.env.VITE_API_URL;
   ```

---

## 🔒 Security

### SSL/TLS Certificate
- ✅ Vercel ให้ SSL certificate ฟรี
- ✅ Auto-renew
- ✅ HTTPS enabled by default

### Rate Limiting
- ✅ Vercel มี built-in rate limiting
- ✅ DDoS protection

### Environment Variables
- ✅ ไม่ expose ใน source code
- ✅ Secure storage ใน Vercel

---

## 🚨 Troubleshooting

### Build Failed

```bash
# ตรวจสอบ build locally
npm run build

# ดู build logs ใน Vercel Dashboard
# Deployments → Failed → View logs
```

### 404 Errors

ถ้า SPA routes ไม่ทำงาน:

1. สร้าง `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

2. Push ไปยัง GitHub
3. Vercel จะ auto-redeploy

### Slow Performance

1. ตรวจสอบ Analytics ใน Vercel
2. ลด bundle size:
   ```bash
   npm run build -- --analyze
   ```
3. ใช้ code splitting
4. ใช้ lazy loading

---

## 📈 Performance Tips

### 1. Image Optimization
```typescript
// ใช้ next/image หรือ similar
import { Image } from '@/components/ui/image';

<Image src="..." alt="..." width={300} height={200} />
```

### 2. Code Splitting
```typescript
// ใช้ React.lazy
const PackageSelection = React.lazy(() => 
  import('./components/PackageSelection')
);
```

### 3. Caching
```typescript
// ใน vercel.json
{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## 🔄 CI/CD Pipeline

### Automatic Testing (Optional)

สร้าง `.github/workflows/test.yml`:

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run test
```

---

## 📞 Support

### Vercel Documentation
- https://vercel.com/docs

### GitHub Pages Alternative
ถ้าต้องการ host บน GitHub Pages:

```bash
# สร้าง gh-pages branch
npm run build
git add dist/
git commit -m "Build"
git subtree push --prefix dist origin gh-pages
```

URL: `https://YOUR_USERNAME.github.io/recharge-system`

---

## ✅ Deployment Checklist

- [ ] GitHub repository สร้างแล้ว
- [ ] Code push ไปยัง GitHub
- [ ] Vercel account สร้างแล้ว
- [ ] Project connected ไปยัง Vercel
- [ ] Build successful
- [ ] Website accessible
- [ ] All features working
- [ ] Custom domain setup (optional)
- [ ] SSL certificate active
- [ ] Analytics enabled

---

## 🎉 Ready for Production!

เว็บไซต์ของคุณพร้อมสำหรับ:
- ✅ Production use
- ✅ Real users
- ✅ Scaling

**Permanent URL**: `https://recharge-system-xxxxx.vercel.app`

หรือ custom domain ของคุณ!

---

## 📝 Next Steps

1. **API Integration**: เชื่อมต่อ backend API
2. **Payment Gateway**: เพิ่ม payment processing
3. **Analytics**: ติดตั้ง analytics (Google Analytics, Mixpanel)
4. **Monitoring**: ติดตั้ง error tracking (Sentry)
5. **Optimization**: ปรับปรุง performance

ทุกอย่างพร้อมแล้ว! 🚀
