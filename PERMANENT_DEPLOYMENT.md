# 🌍 Permanent Deployment Guide - ระบบเติมเงิน

## 🎯 เลือก Hosting Platform

เลือกตัวเลือกที่เหมาะสมกับคุณ:

| Platform | Cost | Setup | Performance | Recommendation |
|----------|------|-------|-------------|-----------------|
| **Vercel** | Free/$20/mo | 5 min | ⭐⭐⭐⭐⭐ | Best for React |
| **Netlify** | Free/$19/mo | 5 min | ⭐⭐⭐⭐ | Good alternative |
| **GitHub Pages** | Free | 10 min | ⭐⭐⭐ | Simple, no backend |
| **AWS S3 + CloudFront** | $1-5/mo | 20 min | ⭐⭐⭐⭐⭐ | Scalable |
| **DigitalOcean** | $5-12/mo | 30 min | ⭐⭐⭐⭐ | Full control |
| **Heroku** | $7-50/mo | 10 min | ⭐⭐⭐ | With backend |

---

## 🚀 Option 1: Vercel (แนะนำ) ⭐⭐⭐⭐⭐

### ข้อดี
- ✅ Free tier ดี
- ✅ Auto-deploy จาก GitHub
- ✅ Global CDN
- ✅ SSL ฟรี
- ✅ Analytics included
- ✅ Serverless functions

### ขั้นตอน

**1. สร้าง GitHub Repository**
```bash
cd /home/ubuntu/upload
git remote add origin https://github.com/YOUR_USERNAME/recharge-system.git
git branch -M main
git push -u origin main
```

**2. Deploy ไปยัง Vercel**
```bash
npm install -g vercel
vercel
```

**3. ตั้งค่า Custom Domain (Optional)**
- ไปที่ Vercel Dashboard → Settings → Domains
- เพิ่ม domain ของคุณ
- Update DNS records

**URL**: `https://recharge-system.vercel.app` หรือ custom domain

---

## 🚀 Option 2: Netlify

### ข้อดี
- ✅ Free tier ดี
- ✅ Easy deployment
- ✅ Form handling
- ✅ Functions support

### ขั้นตอน

**1. Push ไปยัง GitHub**
```bash
git push origin main
```

**2. Deploy ไปยัง Netlify**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**3. Connect GitHub Repository**
- ไปที่ https://app.netlify.com
- Click "New site from Git"
- Select GitHub
- Choose repository
- Click "Deploy"

**URL**: `https://recharge-system.netlify.app` หรือ custom domain

---

## 🚀 Option 3: GitHub Pages

### ข้อดี
- ✅ 100% Free
- ✅ No setup needed
- ✅ Integrated with GitHub

### ขั้นตอน

**1. Update package.json**
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/recharge-system"
}
```

**2. Install gh-pages**
```bash
npm install --save-dev gh-pages
```

**3. Add deploy scripts**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

**4. Deploy**
```bash
npm run deploy
```

**URL**: `https://YOUR_USERNAME.github.io/recharge-system`

---

## 🚀 Option 4: AWS S3 + CloudFront

### ข้อดี
- ✅ Cheap ($1-5/month)
- ✅ Global CDN
- ✅ Scalable
- ✅ Full control

### ขั้นตอน

**1. Create S3 Bucket**
```bash
aws s3 mb s3://recharge-system-bucket
```

**2. Enable Static Website Hosting**
```bash
aws s3 website s3://recharge-system-bucket \
  --index-document index.html \
  --error-document index.html
```

**3. Upload Files**
```bash
aws s3 sync dist/ s3://recharge-system-bucket --delete
```

**4. Create CloudFront Distribution**
- ไปที่ AWS CloudFront Console
- Create distribution
- Set S3 bucket as origin
- Enable HTTPS

**5. Point Domain**
- Update DNS CNAME to CloudFront domain

**URL**: `https://recharge.yourdomain.com`

---

## 🚀 Option 5: DigitalOcean App Platform

### ข้อดี
- ✅ $5-12/month
- ✅ Easy deployment
- ✅ Good performance
- ✅ Managed database support

### ขั้นตอน

**1. Create DigitalOcean Account**
- ไปที่ https://www.digitalocean.com

**2. Connect GitHub**
- ไปที่ App Platform
- Click "Create App"
- Select GitHub
- Choose repository

**3. Configure**
- Build command: `npm run build`
- Output directory: `dist`
- HTTP port: `8080`

**4. Deploy**
- Click "Deploy"

**URL**: `https://recharge-system-xxxxx.ondigitalocean.app` หรือ custom domain

---

## 🚀 Option 6: Traditional VPS (DigitalOcean, Linode, Vultr)

### ข้อดี
- ✅ Full control
- ✅ Custom configuration
- ✅ Cheap ($5-12/month)

### ขั้นตอน

**1. Create VPS**
- Ubuntu 22.04 LTS
- 1GB RAM minimum

**2. SSH into Server**
```bash
ssh root@YOUR_SERVER_IP
```

**3. Install Dependencies**
```bash
apt update && apt upgrade -y
apt install -y nodejs npm nginx certbot python3-certbot-nginx
```

**4. Clone Repository**
```bash
cd /var/www
git clone https://github.com/YOUR_USERNAME/recharge-system.git
cd recharge-system
npm install
npm run build
```

**5. Setup Nginx**
```bash
sudo nano /etc/nginx/sites-available/recharge
```

```nginx
server {
    listen 80;
    server_name recharge.yourdomain.com;

    location / {
        root /var/www/recharge-system/dist;
        try_files $uri $uri/ /index.html;
    }
}
```

**6. Enable SSL**
```bash
sudo certbot --nginx -d recharge.yourdomain.com
```

**7. Restart Nginx**
```bash
sudo systemctl restart nginx
```

**URL**: `https://recharge.yourdomain.com`

---

## 📊 Comparison Table

| Feature | Vercel | Netlify | GitHub Pages | AWS | DigitalOcean |
|---------|--------|---------|--------------|-----|--------------|
| Cost | Free | Free | Free | $1-5 | $5-12 |
| Setup Time | 5 min | 5 min | 10 min | 20 min | 15 min |
| Auto-deploy | ✅ | ✅ | ✅ | ❌ | ✅ |
| Global CDN | ✅ | ✅ | ✅ | ✅ | ❌ |
| SSL | ✅ | ✅ | ✅ | ✅ | ✅ |
| Serverless | ✅ | ✅ | ❌ | ✅ | ❌ |
| Database | ❌ | ❌ | ❌ | ✅ | ✅ |
| Backend | ❌ | ❌ | ❌ | ✅ | ✅ |

---

## 🔄 Auto-Deploy Setup

### GitHub Actions (ทำงานอัตโนมัติ)

สร้าง `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - run: npm install
      - run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## 🎯 Recommended Setup

### For Beginners
```
GitHub → Vercel
```
- ✅ Free
- ✅ Easy
- ✅ Auto-deploy
- ✅ Good performance

### For Production
```
GitHub → Vercel + Custom Domain + Analytics
```
- ✅ Professional
- ✅ Monitoring
- ✅ Custom branding

### For Scaling
```
GitHub → AWS S3 + CloudFront + Route53
```
- ✅ Unlimited scale
- ✅ Global CDN
- ✅ Cost effective

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Hosting platform selected
- [ ] Deployment completed
- [ ] Website accessible
- [ ] All features working
- [ ] SSL certificate active
- [ ] Custom domain setup (optional)
- [ ] Analytics enabled
- [ ] Monitoring setup
- [ ] Auto-deploy configured

---

## 📞 Support

### Documentation
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- AWS: https://docs.aws.amazon.com
- DigitalOcean: https://docs.digitalocean.com

### Community
- Stack Overflow
- GitHub Discussions
- Reddit r/webdev

---

## 🎉 You're Ready!

เว็บไซต์ของคุณพร้อมสำหรับ permanent deployment! 🚀

เลือก hosting platform และ deploy ตอนนี้!
