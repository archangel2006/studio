# Waste2Worth Structure

```
Waste2Worth/
├── public/                 # Static assets
│   
├── src/
│   ├── assets/             # Images, icons, logos
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── FoodCard.jsx
│   │   ├── FoodFilter.jsx
│   │   └── InputField.jsx
│   │
│   ├── pages/              # Main app pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── AddFood.jsx
│   │   ├── FoodDashboard.jsx
│   │   └── FoodDetail.jsx
│   │
│   ├── context/            # Global state (Auth, Food listings)
│   │   ├── AuthContext.jsx
│   │   └── FoodContext.jsx
│   │
│   ├── firebase/           # Firebase config + helpers
│   │   └── firebaseConfig.js
│   │
│   ├── App.jsx             # Routing setup
│   ├── main.jsx            # React entrypoint
│   └── index.css           # Tailwind base styles
│
├── .gitignore
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 1. Create Project 
```
npm create vite@latest food-waste-exchange
cd food-waste-exchange
npm install
```

## 2. Install Tailwind
```
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Inside tailwind.config.js
```
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: { extend: {} },
  plugins: [],
}
```

Inside src/index.css
```
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 3. Install Firebase
```
npm install firebase
```
Create src/firebas/firbaseConfig.js
```
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
```
