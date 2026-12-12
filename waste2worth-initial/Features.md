# 🚀 Features

## 1. 🏠 Home Page

- Clean landing page with hero section & call-to-action.

- Displays quick stats (meals saved, donors, NGOs).

- Shows a preview of available food items.

- Simple guide: List Food → Browse → Claim → Pickup.


## 2.🔑 Authentication

- Login and Register using Firebase Authentication.

- Register as Donor or Receiver/NGO.

- Secure login with Email/Password (and Google Auth in future).

## 3. 🍲 Add Food (Donor Only)

- Donors can add new food listings with:

- Name, description, photo, quantity

- Pickup location, expiry time

- Data stored in Firestore.

## 4. 📊 Food Dashboard (Receiver/NGO)

- Grid/list of all available food items.

- Filters by location, type, expiry.

- Each food shown as FoodCard with details.

- NGOs can claim food, marking it reserved.

## 5. 📌 Food Detail Page

Full details of a food listing.

Shows donor info & pickup location.

Claim button → updates database.

---

## 🔄 Shared Components

1. Navbar → Navigate between Home, Dashboard, Add Food, Login/Register.

2. Footer → credits, social links.

3. FoodCard → reusable design for listings.

4. FoodFilter → for searching & filtering food items.

5. InputField → consistent styled form inputs.

---

## 🔗 App Flow

1. Donor registers & logs in.

2. Donor adds food → listing appears in dashboard.

3. NGO logs in → browses dashboard → claims food.

4. Donor receives notification (manual/auto).

5. Food is picked up offline → waste reduced ✅.

---

## 📦 Tech Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Firebase Firestore (database), Firebase Auth (login)
- Hosting: Firebase Hosting
