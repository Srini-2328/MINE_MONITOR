import React, { useState } from "react";
import {
  signInWithPhoneNumber,
  RecaptchaVerifier,
} from "firebase/auth";

import { auth } from "../firebase/firebaseAuth";

export default function PhoneAuth() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const sendOTP = async () => {
    try {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "normal",
          }
        );

        await window.recaptchaVerifier.render();
      }

      const result = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );

      setConfirmation(result);

      alert("OTP Sent");

    } catch (e) {
      console.error(e);
      alert(e.message);
    }
  };

  const verifyOTP = async () => {
    try {
      await confirmation.confirm(otp);
      alert("Phone Verified");
    } catch (e) {
      console.error(e);
      alert("Invalid OTP");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Firebase OTP Verification</h2>

      <input
        type="text"
        placeholder="+919865186427"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <br />
      <br />

      <button onClick={sendOTP}>
        Send OTP
      </button>

      <div id="recaptcha-container" style={{ marginTop: 20 }}></div>

      {confirmation && (
        <>
          <br />

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <br />
          <br />

          <button onClick={verifyOTP}>
            Verify OTP
          </button>
        </>
      )}
    </div>
  );
}