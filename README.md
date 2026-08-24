# 🎓 Student Registration Portal (Vercel + MongoDB Full-Stack)

**[Open Student Registration Form](https://student-registration-form-cyan-delta.vercel.app/)**

A modern, full-stack **Student Registration Form** web application built with **Node.js, Express, MongoDB (Mongoose)**, and a modern **Glassmorphism UI**.

Designed to deploy to **Vercel** with zero configuration and seamless serverless execution.

---

## 🌟 Features

- ⚡ **Vercel Serverless Ready**: Configured with `vercel.json` and cached MongoDB connection in `api/index.js`.
- 🎨 **Modern Glassmorphic UI**: Ambient mesh gradient orbs, frosted glass cards, responsive two-column layout.
- 🚀 **Asynchronous AJAX Submission**: Fast form submissions with loading animations and toast notification feedback.
- 📱 **Mobile-First & Responsive**: Perfect layout on smartphones, tablets, laptops, and desktops.
- 👥 **Interactive Student Records Drawer**: View, live search, count, and manage enrolled students in real-time.
- 🔒 **Input Validation**: Client-side and server-side validation for names, phone numbers, email addresses, and courses.

---

## 📁 Project Structure

```
├── api/
│   └── index.js          # Express Serverless API & MongoDB Handler (Vercel Entry)
├── public/               # Frontend Static Assets
│   ├── index.html        # Registration Form & Records UI
│   ├── style.css         # Glassmorphism Design System & Responsive Styles
│   └── script.js         # Asynchronous Form Handler & Real-time Toast System
├── .env.example          # Environment Variables Template
├── .gitignore            # Git exclusion file
├── index.html            # Root static file mirror
├── package.json          # Clean NPM dependencies and start scripts
├── README.md             # Documentation & Vercel deployment guide
├── script.js             # Root script mirror
├── server.js             # Local Development Server
├── style.css             # Root style mirror
└── vercel.json           # Vercel Routing & Serverless Configuration
```

---

## 🚀 How to Deploy on Vercel (Step-by-Step)

### Step 1: Create a Free MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and sign in/register for free.
2. Create a free **M0 Shared Cluster**.
3. Under **Database Access**, create a user (e.g., username: `admin`, password: `your_password`).
4. Under **Network Access**, click **Add IP Address** and choose **Allow Access From Anywhere** (`0.0.0.0/0`) so Vercel serverless functions can connect.
5. Under **Database > Clusters**, click **Connect** > **Drivers** (Node.js) and copy your connection string:
   ```
   mongodb+srv://admin:<password>@cluster0.abcde.mongodb.net/studentDB?retryWrites=true&w=majority
   ```
   *(Replace `<password>` with your actual database user password).*

---

### Step 2: Push this Code to your GitHub Repository

Commit and push all these updated files to your GitHub repository:
```bash
git add .
git commit -m "Fix Vercel deployment structure, package.json and serverless API"
git push origin main
```

---

### Step 3: Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New Project"**.
2. Import your GitHub repository: `Student-Regestration-Form`.
3. In the **Configure Project** screen:
   - **Framework Preset**: Other
   - **Root Directory**: `./` (leave default)
4. Under **Environment Variables**, add:
   - **Name / Key**: `MONGODB_URI`
   - **Value**: `mongodb+srv://admin:yourpassword@cluster0.abcde.mongodb.net/studentDB?retryWrites=true&w=majority`
5. Click **Deploy**! 🚀

Your website will be live in ~30 seconds with a `.vercel.app` URL!

---

## 💻 Local Development Setup

To run and test this project on your local machine:

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Create `.env` file**:
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   PORT=3000
   ```
   *(You can use local MongoDB or your MongoDB Atlas URI)*

3. **Start the local server**:
   ```bash
   npm start
   ```

4. Open your browser at:
   `http://localhost:3000`

---

## 🇮🇳 ગુજરાતી માર્ગદર્શિકા (Gujarati Guide)

### Vercel પર પ્રોજેક્ટ કેમ ફેલ થતો હતો?
1. **ખોટી `package.json` ફાઇલ**: તમારા repo માં Mongoose લાઇબ્રેરીની અંદરની ફાઇલ હતી, જેથી Vercel બિલ્ડ નહોતું કરી શકતું.
2. **Localhost MongoDB (`127.0.0.1:27017`)**: Vercel ક્લાઉડ સર્વર પર Local MongoDB નથી હોતો. તેથી **MongoDB Atlas (Cloud)** ની કનેક્શન લિંક વાપરવી પડે.
3. **Serverless Function**: Vercel માટે `api/index.js` અને `vercel.json` ની જરૂર હતી.

### હવે Vercel પર કેવી રીતે અપલોડ કરવું?
1. આ બધા નવા કોડને તમારા GitHub Repo માં Push કરો.
2. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) પર ફ્રી એકાઉન્ટ બનાવી Database Connection URL મેળવો.
3. [Vercel](https://vercel.com) પર જઈને તમારું Repo સિલેક્ટ કરો.
4. **Environment Variables** માં `MONGODB_URI` ઉમેરી તેમાં તમારી MongoDB Atlas ની કનેક્શન લિંક પેસ્ટ કરો.
5. **Deploy** બટન પર ક્લિક કરો. તમારો પ્રોજેક્ટ Vercel પર 100% સફળતાપૂર્વક Live થઈ જશે!
