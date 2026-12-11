# Hunt Map setup

## 1. Put it on your phone (GitHub Pages)
1. Upload `index.html`, `sw.js` (needed for offline maps) and this file to your GitHub repo, all in the top folder.
2. In the repo, open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick **main** and **/(root)**, then **Save**.
3. After about a minute, GitHub shows your link, something like `https://<your-username>.github.io/<repo-name>/`.
4. On your phone, open that link:
   - **iPhone:** in Safari, tap **Share → Add to Home Screen**.
   - **Android:** in Chrome, tap **⋮ → Add to Home screen** (or **Install app**).

Without step 2 below, the map works fine. Pins are just saved on each phone separately.

## 2. Turn on shared stands for you and your dad (Firebase, free)
1. Go to https://console.firebase.google.com, then **Add project**. Name it something like `hunt-map`. You can turn Google Analytics off.
2. **Turn on sign-in:** go to **Build → Authentication → Get started → Sign-in method → Anonymous → Enable → Save**.
3. **Add your site as allowed:** in **Authentication → Settings → Authorized domains**, add `<your-username>.github.io`.
4. **Create the database:** go to **Build → Firestore Database → Create database**. Choose a US location and **Start in production mode**.
5. **Set the rules:** in Firestore, open the **Rules** tab, replace everything with the following, then **Publish**:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /camps/{camp}/pins/{pin} {
         allow read, write: if request.auth != null && camp.size() >= 8;
       }
     }
   }
   ```
6. **Get the config:** go to **Project settings (gear icon) → General → Your apps**, click the **</>** (Web) icon, and register an app (no hosting needed). Firebase shows a `firebaseConfig = { ... }` block.
7. In `index.html`, find `const FIREBASE_CONFIG = null;` and replace `null` with that `{ ... }` block. These values are meant to be public, so it's safe for them to be in the repo.

## 3. Share with your dad
- On your phone, tap **👥** and then **Start a camp**. Any pins you already have get copied into the camp.
- Tap **Share code** and send the code to your dad.
- Your dad opens the same link, taps **👥**, enters the code, and taps **Join camp**.
- From then on, a stand or camera either of you adds, moves or deletes shows up on both phones. Changes made with no signal sync once you're back in range.

Keep the camp code private. Anyone who has it can see your spots.
