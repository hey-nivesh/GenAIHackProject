# ZenithWork - Decentralized AI Job Marketplace

A modern job marketplace built with AI-powered matching and blockchain security, featuring intelligent agents that represent job seekers and employers.

## 🚀 Project Status: READY FOR DEPLOYMENT

Both frontend and backend are configured and ready for deployment on Vercel (frontend) and Railway (backend).

## 📁 Project Structure

```
GenAIHackProject/
├── Frontend/          # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── contexts/
│   │   └── lib/
│   ├── package.json
│   ├── vercel.json    # Vercel deployment config
│   └── vite.config.ts
└── Backend/           # Django + DRF
    ├── zenithwork_backend/
    ├── authentication/
    ├── requirements.txt
    ├── Procfile        # Railway deployment config
    └── runtime.txt
```

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Shadcn/ui** for UI components
- **React Router** for navigation
- **TanStack Query** for data fetching
- **Next-themes** for dark mode

### Backend
- **Django 4.2.7** with Python 3.11
- **Django REST Framework** for API
- **Django Allauth** for authentication
- **Google OAuth** integration
- **PostgreSQL** (production) / SQLite (development)
- **Whitenoise** for static files
- **Gunicorn** for production server

## 🚀 Deployment Guide

### Frontend Deployment (Vercel)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Connect your GitHub repository
   - Select the `Frontend` directory
   - Vercel will auto-detect Vite and deploy

3. **Environment Variables** (in Vercel dashboard)
   ```
   VITE_API_BASE_URL=https://your-backend-url.railway.app
   VITE_GOOGLE_CLIENT_ID=your-google-client-id
   ```

### Backend Deployment (Railway)

1. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Create new project
   - Connect your GitHub repository
   - Select the `Backend` directory

2. **Add PostgreSQL Database**
   - In Railway dashboard, add PostgreSQL service
   - Railway will auto-set `DATABASE_URL`

3. **Environment Variables** (in Railway dashboard)
   ```
   SECRET_KEY=your-secure-secret-key-here
   DEBUG=False
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

4. **Run Migrations**
   ```bash
   railway run python manage.py migrate
   ```

5. **Create Superuser**
   ```bash
   railway run python manage.py createsuperuser
   ```

## 🔧 Local Development

### Frontend
```bash
cd Frontend
npm install
npm run dev
```

### Backend
```bash
cd Backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## 📋 Features

- ✅ **AI-Powered Job Matching** - Intelligent algorithms match job seekers with employers
- ✅ **Blockchain Security** - Complete data ownership and transparent verification
- ✅ **Decentralized Platform** - No intermediaries, direct connections
- ✅ **Google OAuth** - Secure authentication
- ✅ **Responsive Design** - Works on all devices
- ✅ **Dark Mode** - Modern UI with theme switching
- ✅ **Real-time Updates** - Live job notifications and updates

## 🔒 Security Features

- **HTTPS Only** - All production traffic encrypted
- **HSTS** - HTTP Strict Transport Security enabled
- **CSRF Protection** - Cross-site request forgery protection
- **XSS Protection** - Cross-site scripting protection
- **Secure Cookies** - All cookies set with secure flags
- **CORS Configuration** - Proper cross-origin resource sharing

## 🌐 API Endpoints

After deployment, your API will be available at:
- **Base URL**: `https://your-app-name.railway.app`
- **Admin Panel**: `https://your-app-name.railway.app/admin/`
- **API Endpoints**: `https://your-app-name.railway.app/api/`

## 📊 Monitoring

- **Railway Dashboard**: Monitor backend performance and logs
- **Vercel Dashboard**: Monitor frontend performance and analytics
- **Database**: PostgreSQL metrics in Railway dashboard

## 🎯 Success Indicators

Your deployment is successful when:
- ✅ Frontend shows "Deployed" status in Vercel
- ✅ Backend shows "Deployed" status in Railway
- ✅ Database migrations run successfully
- ✅ Admin panel is accessible
- ✅ API endpoints respond correctly
- ✅ Frontend can connect to backend

## 🔗 Links

- **GitHub Repository**: https://github.com/hey-nivesh/GenAIHackProject
- **Frontend**: https://your-app-name.vercel.app
- **Backend API**: https://your-app-name.railway.app

---

**Your ZenithWork application is now ready for deployment! 🚀** 