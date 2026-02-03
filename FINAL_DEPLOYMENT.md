# 🚀 TechPath Deployment Guide

## Prerequisites
- ✅ GitHub repository created and code pushed
- ✅ Firebase project set up with Auth + Firestore
- ✅ Razorpay account with API keys
- ✅ .env file updated with real keys

## Step 1: Environment Setup
```bash
# Update .env file with your actual keys
VITE_FIREBASE_API_KEY=your_real_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
# ... other Firebase keys

VITE_RAZORPAY_KEY_ID=rzp_test_your_key_id
```

## Step 2: Test Locally
```bash
npm install
npm run dev
```
- Test authentication (signup/signin)
- Test payment flow with ₹1
- Test progress tracking

## Step 3: Deploy to Production

### Option A: Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Option B: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option C: Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## Step 4: Post-Deployment Configuration

### Update Firebase Authorized Domains
1. Go to Firebase Console → Authentication → Settings
2. Add your deployment domain to "Authorized domains"

### Update Razorpay Settings
1. Go to Razorpay Dashboard → Settings
2. Update website URL to your live domain
3. Configure webhook for payment confirmations

## Step 5: Domain Setup
1. Buy domain from GoDaddy/Namecheap
2. Point domain to Vercel/Netlify nameservers
3. Enable SSL certificate

## Step 6: Final Testing
- ✅ Authentication works
- ✅ Payments process correctly
- ✅ User progress saves
- ✅ All links work
- ✅ Mobile responsive

## Step 7: Launch!
- Update social media profiles
- Send emails to potential users
- Start paid ads on LinkedIn/Facebook
- Monitor analytics and payments

## Revenue Goals
- Month 1: ₹50,000 (50 Pro users)
- Month 3: ₹2,00,000 (200 users)
- Month 6: ₹5,00,000 (500 users)
- Year 1: ₹10,00,000+ (1000+ users)

## Support
- Monitor Firebase console for errors
- Check payment failures in Razorpay
- User feedback on Discord/Telegram

**🎯 Target: ₹10Cr revenue in 3 years!**