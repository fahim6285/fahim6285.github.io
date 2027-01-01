// One place for login and trips. With Firebase set up in config.js, trips are shared live
// between the customer app and the owner app. Without it, each app keeps trips on its own device.
import * as C from './config.js';
const {firebaseConfig, ownerEmail, emulator} = C;
export const cloud = !!firebaseConfig;
const V = 'https://www.gstatic.com/firebasejs/12.19.0/';
let A, D, auth, db;

export async function init() {
  if (!cloud) return;
  const app = await import(V + 'firebase-app.js');
  [A, D] = await Promise.all([import(V + 'firebase-auth.js'), import(V + 'firebase-firestore.js')]);
  const a = app.initializeApp(firebaseConfig);
  auth = A.getAuth(a); db = D.getFirestore(a);
  if (emulator) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', {disableWarnings: true}); D.connectFirestoreEmulator(db, '127.0.0.1', 8080); }
}
export const onUser = cb => A.onAuthStateChanged(auth, cb);
// For the screen only. The database rules make the real check.
export const isOwner = u => !!u && u.emailVerified && (u.email || '').toLowerCase() === ownerEmail.toLowerCase();
export const google = () => A.signInWithPopup(auth, new A.GoogleAuthProvider());
export const logIn = (email, pass) => A.signInWithEmailAndPassword(auth, email, pass);
export const signUp = async (email, pass, name) => { const c = await A.createUserWithEmailAndPassword(auth, email, pass); if (name) await A.updateProfile(c.user, {displayName: name}); return c; };
export const forgot = email => A.sendPasswordResetEmail(auth, email);
export const logOut = () => A.signOut(auth);

const device = key => {
  let map = new Map(), ok = true, tell = () => {};
  try { map = new Map(Object.entries(JSON.parse(localStorage.getItem(key) || '{}'))); } catch { ok = false; }
  const write = m => { if (ok) localStorage.setItem(key, JSON.stringify(Object.fromEntries(m))); map = m; tell(map); };
  return {ok,
    watch(cb) { tell = cb; cb(map); return () => { tell = () => {}; }; },
    async save(id, t) { write(new Map(map).set(id, t)); },
    async patch(id, t) { write(new Map(map).set(id, {...map.get(id), ...t})); },
    async del(id) { const m = new Map(map); m.delete(id); write(m); }};
};
const live = uid => {
  const c = D.collection(db, 'trips'), q = uid ? D.query(c, D.where('uid', '==', uid)) : c;
  return {ok: true,
    watch: (cb, err) => D.onSnapshot(q, s => cb(new Map(s.docs.map(d => [d.id, d.data()]))), err),
    save: (id, t) => D.setDoc(D.doc(c, id), t),
    patch: (id, t) => D.updateDoc(D.doc(c, id), t),
    del: id => D.deleteDoc(D.doc(c, id))};
};
export const customerTrips = u => cloud ? live(u.uid) : device('slv-my-trips');
export const allTrips = () => cloud ? live() : device('slv-trips');

const MSG = {'auth/invalid-credential': 'The email or password is not right.', 'auth/wrong-password': 'The email or password is not right.', 'auth/user-not-found': 'The email or password is not right.',
  'auth/email-already-in-use': 'This email already has an account. Log in instead.', 'auth/weak-password': 'Use a password of 6 or more characters.', 'auth/invalid-email': 'Check the email address.',
  'auth/missing-password': 'Enter your password.', 'auth/too-many-requests': 'Too many tries. Wait a few minutes and try again.', 'auth/popup-blocked': 'Allow pop-ups for this page, then try again.',
  'auth/popup-closed-by-user': '', 'auth/cancelled-popup-request': '', 'auth/network-request-failed': 'No internet connection. Try again.'};
export const explain = e => MSG[e?.code] ?? 'That did not work. Try again in a moment.';

// "Install app" button: shown only when the phone offers it.
export function installer(btn) {
  let ev; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; btn.hidden = false; });
  btn.addEventListener('click', () => { ev?.prompt(); btn.hidden = true; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}
