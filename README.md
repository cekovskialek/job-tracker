📱 JobTracker – Internship & Job Application Tracker

JobTracker is a mobile application built with React Native that helps students and junior developers track job/internship applications, prepare for interviews, and set career goals — all in one place.

The app focuses on clean architecture, secure local authentication, and offline-first functionality.

🚀 Features
Core Features (Implemented)

✅ User Authentication

Register & Login

Secure session management using Encrypted Storage

✅ Application Tracking

Create, view, edit, delete job applications

Track company, position, status, deadlines, contacts, and notes

✅ Interview Preparation

Checklist (company research, job description review, practice questions)

Interview preparation notes per application

✅ Career Goals

Create measurable career goals

Increment / decrement progress

✅ Offline Support

All data persists locally and works without internet

✅ Multi-user Support

Each user sees only their own applications and goals

UI & UX

Clean and modern UI

Reusable UI components

Consistent spacing, cards, and typography

Keyboard handling for forms

🏗️ Architecture & Code Structure

The project follows clean architecture principles with clear separation of concerns:

src/
 ├── components/        # Reusable UI components (buttons, inputs, containers)
 ├── screens/
 │   ├── auth/          # Login & Register screens
 │   ├── app/           # Application-related screens
 ├── store/             # Context-based state management
 ├── navigation/        # Navigation stacks


Screen Structure

Each screen is split into:

index.tsx – UI

logic.ts – business logic

styles.ts – styling

This improves:

Readability

Maintainability

Testability

🔐 Security Decisions
Why Encrypted Storage?

User credentials and session data are stored using
react-native-encrypted-storage

Prevents sensitive data from being stored as plain text

Better aligns with real-world mobile security practices

Passwords are hashed before storage and never saved as raw values.

🧠 State Management

Uses React Context API

Separate contexts for:

Authentication

Applications

Goals

Predictable data flow

No prop drilling

⚡ Performance Optimizations

FlatList used for rendering lists

Virtualization for large datasets

Improved memory usage

Memoization (useMemo) for derived data

Separation of logic to reduce unnecessary re-renders


🛠️ Tech Stack

React Native

TypeScript

React Navigation

Context API

Encrypted Storage

Jest

▶️ Running the Project
npm install
npx react-native run-android

📌 Future Improvements

Push notifications for upcoming deadlines

Cloud sync (Firebase)

Biometric authentication

Advanced analytics & statistics

🎓 Academic Context

This project was developed as part of the Mobile Application Development – Capstone Project
for the Software Engineering and Innovations program.

It demonstrates:

Software engineering principles

Clean architecture

Secure mobile development practices

Real-world problem solving

