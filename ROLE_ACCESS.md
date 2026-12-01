# Role-based access prototype

This frontend-only prototype stores users, course additions, and messages in the current browser's `localStorage`. It does not connect to a shared database or authenticate email ownership.

- Admin demo login: `admin@learnit.local` / `admin1234`.
- Member demo login: `learner@example.com` / `member1234`.
- To create another member account, enter a new email and choose a password. The account is saved in this browser.
- Admins can publish or remove courses, search and filter the user directory, assign roles to users who have signed in on this browser, and send messages. Members can see received messages in the navigation.
- Admin navigation omits member-only XP, streak, learning paths, achievements, leaderboard, and certificates. Those routes are also unavailable to admins.

Passwords are stored as locally derived hashes, but the app and its role data run entirely in the browser. These demo credentials are visible in the source and do not provide secure authentication. Do not use real credentials or private information. Production role-based access requires a backend to authenticate users, persist records, and enforce admin permissions server-side.
