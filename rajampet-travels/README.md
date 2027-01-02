# SLV Tours & Travels, Rajampet

One website with two phone apps.

| Address | What it is |
|---|---|
| `/` | Public website, written for Google search |
| `/app/` | Customer app: book, see trips, log in |
| `/owner/` | Owner app: all bookings, fares, balances |

Both apps install from the browser: open the page in Chrome on Android and press Install, or on iPhone use Share, then Add to Home Screen.

## Switch on login and live bookings

Until this is done, customers book on WhatsApp and each app keeps its trips on its own phone. It uses Firebase, which has a free plan.

1. At console.firebase.google.com, create a project.
2. In Authentication, turn on Google and Email/Password. In its settings, add `fahim6285.github.io` to the authorized domains.
3. In Firestore Database, create a database in production mode (region: `asia-south1`, Mumbai).
4. In `firestore.rules`, replace `OWNER_EMAIL_HERE` with the owner's Google email in small letters. Paste the whole file into the Rules tab in Firestore and press Publish.
5. In Project settings, add a Web app and copy its `firebaseConfig`. Put it in `assets/config.js`, with the same owner email.

The config is not a secret. The rules decide who can see what: a customer sees only their own trips, and only the owner sees all of them.
