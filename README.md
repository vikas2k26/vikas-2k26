# VIKAS 2K26 registration website

A responsive React + Vite website for the VIKAS 2K26 college event. Each event has a separate registration action. Every successful submission creates one document in the Firestore `registrations` collection.

## 1. Requirements

- Node.js 18 or newer
- A Google account to create a Firebase project

## 2. Run the website

Open this folder in VS Code or a terminal:

```bash
npm install
```

Copy `.env.example` to `.env.local` and fill in the Firebase Web App configuration values.

Then run:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## 3. Connect Firebase

1. Open https://console.firebase.google.com/ and create a project named `vikas-2k26` (or another project ID).
2. In Project Overview, add a Web App.
3. Copy the Firebase config values into `.env.local`. Do not add quote marks around the values.
4. In Firebase Console, open **Build → Firestore Database** and create a database.
5. Choose a region close to your users, if available.
6. Open the Firestore **Rules** tab, paste the contents of `firestore.rules`, and publish.
7. Restart the Vite server after editing `.env.local` (stop it with Ctrl+C, then run `npm run dev` again).

## 4. View registrations

In Firebase Console, open **Firestore Database → Data → registrations**. Each event submission is saved as its own document with the student's details, event name, category, and submission timestamp.

## 5. Build for hosting

```bash
npm run build
```

The production website is generated in the `dist` folder. You can deploy it using Firebase Hosting or another static website host.

### Firebase Hosting quick start

Install the Firebase CLI and sign in:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
```

When asked for the public directory, enter `dist`. Configure as a single-page app: **Yes**. Then:

```bash
npm run build
firebase deploy
```

## Important notes before publishing

- The poster gives event names and dates, but not event descriptions, fees, eligibility, capacity, contact details, or registration deadlines. Those have intentionally not been invented; add confirmed details when the organizers provide them.
- The public website can create registrations but cannot read the registration list. This is intentional. Review submissions in the Firebase Console, or add a protected organizer login/dashboard before giving coordinators direct access.
- Firebase web config is designed to be present in a browser app. Firestore Security Rules are essential; never publish service-account private keys or admin credentials in frontend code.
- Add Firebase App Check, spam protection, and an organizer access process before a large public launch.
