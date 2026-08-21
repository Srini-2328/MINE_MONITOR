import { getAuth, RecaptchaVerifier } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
import { app } from "./firebaseConfig";

export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);

export function createRecaptchaVerifier(containerId) {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      containerId,
      {
        size: "normal",
      }
    );
  }

  return window.recaptchaVerifier;
}