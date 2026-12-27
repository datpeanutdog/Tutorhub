TutorHub

TutorHub is a mobile app for finding and booking tutoring sessions. Browse sessions by subject or category, keep track of your bookings, and get a check-in reminder before a session when notifications are available.

Features

- Create an account and sign in with email and password.
- Search sessions by subject or tutor and filter by category.
- View session details and book a session with an optional topic.
- See and cancel your bookings, with schedule-conflict information.
- Schedule local check-in reminders 15 minutes before booked sessions.

Tech stack

- React Native and Expo
- TypeScript
- React Navigation
- Supabase Auth and database
- TanStack Query for server state
- Zustand for session-list filters


Requirements

- Node.js and npm
- A Supabase project
- An iOS or Android device/simulator for mobile development

Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Add the following values to a `.env` file in the project root:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
   ```

   These are read by the app when it initializes Supabase. Use the project's client-safe anon key, never a service-role key, in a mobile app.

3. Configure Supabase email/password authentication and create the `sessions` and `bookings` tables with row-level security policies appropriate for your app. The expected record shapes are defined by `TutorSession` and `Booking` in `src/types/tutoring.ts`.

4. Start the Expo development server:

   ```sh
   npm run start
   ```

   To start the server targeting a platform directly, use `npm run android` or `npm run ios`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run start` | Start the Expo development server. |
| `npm run android` | Start the server targeting Android. |
| `npm run ios` | Start the server targeting iOS. |
| `npm run web` | Start the server targeting web. |

Project layout

```text
src/
  components/   Reusable session and status views
  context/      Authentication state
  hooks/        Session data hooks
  navigation/   App navigation and route types
  screens/      Sign-in, sessions, bookings, and profile screens
  services/     Supabase access and booking reminders
  store/        Session-list filter state
  utils/        Filtering and booking helpers
```
