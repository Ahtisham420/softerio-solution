# 🚀 Softerio Solutions - Job Application Portal

A modern, fully responsive job application portal with beautiful particle network animations, CV upload, and email notifications.

## ✨ Features

- 🎨 **Beautiful UI** - Cyberpunk-inspired design with interactive particle network
- 📱 **Fully Responsive** - Works on all devices
- 📄 **CV Upload** - PDF/DOC file upload support
- 📧 **Email Notifications** - Automatic email to HR with application details
- 🔗 **Auto Redirect** - Redirects to softeriosolution.com after submit
- 3️⃣ **3-Step Form** - Personal Info → CV & Role → Questions

## 🚀 Quick Start

### Installation

```bash
cd foam

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Configure Email (Optional)

Create `backend/.env`:
```env
PORT=5000

# Email Configuration (Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
RECIPIENT_EMAIL=hr@softeriosolution.com
```

**Note:** For Gmail, you need to create an App Password:
1. Go to Google Account Settings
2. Security → 2-Step Verification → App passwords
3. Generate a new app password for "Mail"

### Run Application

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

Open: http://localhost:3000

## 📁 Project Structure

```
foam/
├── backend/
│   ├── routes/
│   │   └── apply.js          # Application submission
│   ├── uploads/              # CV files stored here
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ParticleNetwork.js
│   │   ├── pages/
│   │   │   ├── Apply.js
│   │   │   └── Apply.css
│   │   └── App.js
│   └── package.json
│
└── README.md
```

## 📋 Form Fields

### Step 1: Personal Information
- Full Name *
- Email *
- Phone *
- City
- LinkedIn Profile
- Portfolio Website

### Step 2: CV & Professional Details
- Upload CV (PDF/DOC) *
- Position Applying For *
- Years of Experience *
- Current Company
- Expected Salary
- Notice Period
- Key Skills

### Step 3: Questions
- Why do you want to join? *
- Major achievements/projects
- When can you start? *
- Work preference
- Willing to relocate?
- References

## 🔌 API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/apply` | Submit job application |
| GET | `/api/health` | Server health check |

## 📧 Email Template

When someone applies, an email is sent with:
- All form details in a beautiful HTML template
- CV attached
- Timestamp

## 🎨 UI Features

- **Particle Network** - Interactive dots that connect when close
- **Robot Background** - Futuristic AI robot image
- **Glass Morphism** - Blur card effects
- **Progress Steps** - 3-step visual progress
- **Animations** - Smooth transitions

## 📄 License

MIT License

---

Made with ❤️ by Softerio Solutions
