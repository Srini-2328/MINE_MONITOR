import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phoneNumber: '',
    otp: '',
    supervisorName: '',
    supervisorId: '',
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [loadingOtp, setLoadingOtp] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [generatedOtp, setGeneratedOtp] = useState('');

  const phone = useMemo(() => formData.phoneNumber.trim(), [formData.phoneNumber]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMessage('');
    setSuccessMessage('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validatePhone = (val) => {
    const digits = val.replace(/\D/g, '');
    return digits.length === 10;
  };

  const validateOtp = (val) => {
    return /^\d{6}$/.test(val);
  };

  const normalizePhoneDigits = (val) => val.replace(/\D/g, '').slice(0, 10);

  const generateOtp = () => {
    // random 6-digit number, padded with leading zeros
    const otp = String(Math.floor(Math.random() * 1_000_000)).padStart(6, '0');
    return otp;
  };

  const handleGetOTP = async () => {
    setErrorMessage('');
    setSuccessMessage('');

    const normalized = normalizePhoneDigits(phone);
    if (!validatePhone(normalized)) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }

    setLoadingOtp(true);
    setOtpSent(false);
    setOtpVerified(false);
    setGeneratedOtp('');
    setFormData((prev) => ({ ...prev, otp: '' }));

    try {
      // Simulate send delay (no SMS API)
      await new Promise((r) => setTimeout(r, 900));

      const otp = generateOtp();
      setGeneratedOtp(otp);
      setOtpSent(true);

      // Demo/testing visibility
      // eslint-disable-next-line no-console
      console.log('[Demo OTP] Sent OTP:', otp, 'to phone:', normalized);

      setSuccessMessage('OTP sent successfully.');
    } catch (err) {
      setErrorMessage('Failed to send OTP. Please try again.');
    } finally {
      setLoadingOtp(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e?.preventDefault?.();
    setErrorMessage('');
    setSuccessMessage('');

    if (!otpSent) {
      setErrorMessage('Please click Get OTP first.');
      return;
    }

    if (!validateOtp(formData.otp)) {
      setErrorMessage('OTP must be a 6-digit number.');
      return;
    }

    setLoadingVerify(true);
    try {
      // Simulate verify delay (no Firebase)
      await new Promise((r) => setTimeout(r, 600));

      if (formData.otp !== generatedOtp) {
        setOtpVerified(false);
        setErrorMessage('Invalid OTP');
        return;
      }

      setOtpVerified(true);
      setSuccessMessage('OTP verified successfully.');
    } catch (err) {
      setErrorMessage('OTP verification failed. Please try again.');
    } finally {
      setLoadingVerify(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.supervisorName.trim()) {
      setErrorMessage('Supervisor Name is required.');
      return;
    }

    if (!formData.supervisorId.trim()) {
      setErrorMessage('Supervisor ID is required.');
      return;
    }

    localStorage.setItem('supervisorName', formData.supervisorName.trim());
    localStorage.setItem('supervisorId', formData.supervisorId.trim());

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-500/30">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Mining Truck Monitor</h1>
          <p className="text-slate-400">Supervisor Login</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700/50 animate-fade-in delay-100">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter 10-digit phone number"
                  className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  maxLength={10}
                  autoComplete="tel"
                  inputMode="numeric"
                />
              </div>
            </div>

            {/* Demo-only OTP panel (shown after Get OTP) */}
            {otpSent && (
              <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-3">
                <p className="text-sm font-medium text-blue-200">Demo OTP</p>
                <p className="text-lg font-bold text-white tracking-widest">{generatedOtp}</p>
                <p className="text-xs text-slate-300 mt-1">(Also printed in console.)</p>
              </div>
            )}

            {errorMessage && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                {successMessage}
              </div>
            )}

            {/* OTP Input */}
            {otpSent && !otpVerified && (
              <div className="animate-fade-in">
                <label className="block text-sm font-medium text-slate-300 mb-2">OTP</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    maxLength={6}
                    inputMode="numeric"
                  />
                </div>
              </div>
            )}

            {/* Buttons */}
            {!otpSent && (
              <button
                type="button"
                onClick={handleGetOTP}
                disabled={loadingOtp}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loadingOtp ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending OTP...
                  </span>
                ) : (
                  'Get OTP'
                )}
              </button>
            )}

            {otpSent && !otpVerified && (
              <button
                type="button"
                onClick={handleVerifyOTP}
                disabled={loadingVerify}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loadingVerify ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  'Verify OTP'
                )}
              </button>
            )}

            {/* Supervisor fields */}
            {otpVerified && (
              <>
                <div className="animate-fade-in">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Supervisor Name</label>
                  <input
                    type="text"
                    name="supervisorName"
                    value={formData.supervisorName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full pl-4 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                    autoComplete="name"
                  />
                </div>

                <div className="animate-fade-in">
                  <label className="block text-sm font-medium text-slate-300 mb-2">Supervisor ID</label>
                  <input
                    type="text"
                    name="supervisorId"
                    value={formData.supervisorId}
                    onChange={handleChange}
                    placeholder="Enter your supervisor ID"
                    className="w-full pl-4 pr-4 py-3 bg-slate-900/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                    autoComplete="off"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-500/25 animate-fade-in"
                >
                  Login
                </button>
              </>
            )}
          </form>
        </div>

        <div className="mt-6 text-center text-slate-500 text-sm animate-fade-in delay-200">
          <p>
            Demo flow: enter phone → Get OTP → verify OTP → login.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

