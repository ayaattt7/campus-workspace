# Campus Workspace (CSE-2340 MP5-MP6)
A React app where verified ac.bd users keep private notes.

## Features
Routing with protected pages, email verification, note add/view/edit/delete, responsive UI.

## Install
1. `npm install`
2. Copy `.env.example` to `.env` and fill in your Firebase web config
3. `npm run dev`

## Firebase setup
1. Create a project and add a Web app
2. Authentication: enable Email/Password
3. Create a Firestore database
4. Paste the rules below into Firestore > Rules and Publish

## Deploy (Vercel)
Import the GitHub repo, add the four VITE_ variables, deploy. Add the Vercel domain under Authentication > Settings > Authorized domains.

## Firestore rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function allowedUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower().matches('.+@([a-z0-9-]+[.])*ac[.]bd');
    }
    function validNote() {
      return request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.title is string
        && request.resource.data.content is string
        && request.resource.data.createdAt is timestamp;
    }
    match /notes/{noteId} {
      allow read, delete: if allowedUser() && resource.data.userId == request.auth.uid;
      allow create: if allowedUser() && validNote()
        && request.resource.data.userId == request.auth.uid;
      allow update: if allowedUser() && validNote()
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == resource.data.userId
        && request.resource.data.createdAt == resource.data.createdAt;
    }
  }
}
```
