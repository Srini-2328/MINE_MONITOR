import { getAuth, RecaptchaVerifier } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';
import { app } from './firebaseConfig.js';

export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);


/**
 * If your Firebase project uses phone auth, you must set up a reCAPTCHA verifier.
 * This app provides a helper that can be used by the login page.
 */

export function createRecaptchaVerifier(containerId) {
  // Note: containerId should be the ID of an element in the DOM.
  // Example: <div id="recaptcha-container" />
  // We export a function to keep initialization inside the login page.
  const appVerifier = new RecaptchaVerifier(auth, containerId, {
    size: 'normal',
  });

  return appVerifier;
}


