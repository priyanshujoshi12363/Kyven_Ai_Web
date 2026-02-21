# 🚀 Kyven – Pre-Launch Notification System

Kyven is an AI-powered study companion currently in development.  
This project implements the pre-registration system that allows users to:

- 🔔 Pre-register for launch
- 📲 Receive push notifications when Kyven goes live
- 💾 Store FCM tokens securely in MongoDB
- 📢 Send broadcast launch notifications using Firebase Admin

---

## 🛠 Tech Stack

- **Next.js (App Router)**
- **TypeScript**
- **MongoDB + Mongoose**
- **Firebase Cloud Messaging (FCM)**
- **Firebase Admin SDK**
- **Tailwind CSS**

---

## ⚙️ Features

### ✅ Pre-Registration Flow

1. User clicks **Pre-Register**
2. Browser requests notification permission
3. FCM token is generated
4. Token is saved in MongoDB
5. Admin can trigger broadcast notification on launch

## 🔐 Environment Variables

Create a `.env.local` file:

```
MONGODB_URI=

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=

FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

⚠️ Never commit `.env.local` to GitHub.

---

## 🚀 Running Locally

```bash
npm install
npm run dev

Visit:

http://localhost:3000
📢 Sending Launch Notification

To broadcast launch message:

Send POST request to:

/api/notify

This sends push notification to all saved subscribers.

🔒 Security Notes

Service account keys are stored in environment variables.

key.json should NEVER be committed.

Only Firebase public config is exposed in frontend.

🎯 Future Improvements

Email + push hybrid system

Invalid token auto-cleanup

Admin dashboard UI

Scheduled notifications

Analytics tracking

🧠 About Kyven

Kyven is an AI-powered tutor designed to:

Understand voice queries

Assist learning in real-time

Enhance focus and productivity

More features coming soon 🚀