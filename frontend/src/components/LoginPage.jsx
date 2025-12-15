// src/components/LoginPage.jsx
import React, { useState } from 'react';
import API from '../api';

const LoginPage = ({ onLogin }) => {
  const [userType, setUserType] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [credentials, setCredentials] = useState({
    grNumber: '',
    username: '',
    password: ''
  });
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCredentialsChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const grNumber = userType === 'student'
        ? credentials.grNumber
        : credentials.username;

      const { data } = await API.post('/auth/login', {
        grNumber,
        password: credentials.password
      });

      localStorage.setItem('name', data.name);
      localStorage.setItem('grNumber', data.grNumber);
      localStorage.setItem('department', data.department);
      localStorage.setItem('mahadbtId', data.mahadbtId);

      sessionStorage.setItem(`${data.role}_token`, data.token);
      localStorage.setItem(`${data.role}_token`, data.token);

      onLogin(data.role);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSendResetLink = async (e) => {
    e.preventDefault();
    console.log('Send reset link to', email);
    setShowPopup(true);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800"
    >
      {/* Animated floating lights */}
      <div className="absolute w-72 h-72 bg-purple-600 opacity-20 rounded-full blur-3xl -top-10 -left-10 animate-pulse" />
      <div className="absolute w-72 h-72 bg-pink-600 opacity-20 rounded-full blur-3xl -bottom-10 -right-10 animate-pulse" />

      <div className="relative z-10 w-full max-w-md p-8 bg-white/10 rounded-2xl shadow-2xl backdrop-blur-xl border border-white/20 animate-fadeIn transform transition hover:scale-[1.02]">
        
        {/* Logo */}
        <img
          src="/images/college-logo.png"
          alt="College Logo"
          className="mx-auto h-20 mb-6 drop-shadow-lg animate-fadeIn"
        />

        {/* Toggle */}
        {!isForgot && (
          <div className="flex justify-center space-x-4 mb-6">
            {['student', 'admin'].map(type => (
              <button
                key={type}
                onClick={() => setUserType(type)}
                className={`px-5 py-2 rounded-full text-sm font-semibold shadow-lg transition 
                ${
                  userType === type
                    ? 'bg-white text-gray-900 scale-105 shadow-xl'
                    : 'bg-white/10 text-white border border-white/30 hover:bg-white/20'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        )}

        {/* Login Form */}
        {!isForgot && (
          <form onSubmit={handleLoginSubmit} className="space-y-5 animate-fadeIn">
            
            <div>
              <label className="block text-sm text-gray-200 mb-1 font-medium">
                {userType === 'student' ? 'GR Number' : 'Username'}
              </label>
              <input
                name={userType === 'student' ? 'grNumber' : 'username'}
                type="text"
                required
                value={userType === 'student' ? credentials.grNumber : credentials.username}
                onChange={handleCredentialsChange}
                placeholder={`Enter your ${userType === 'student' ? 'GR Number' : 'Username'}`}
                className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 
                focus:ring-2 focus:ring-purple-400 focus:bg-white/20 transition shadow-lg"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-200 mb-1 font-medium">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={credentials.password}
                  onChange={handleCredentialsChange}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 pr-12 
                  focus:ring-2 focus:ring-purple-400 focus:bg-white/20 transition shadow-lg"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-300 hover:text-white text-lg"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={() => setIsForgot(true)}
                className="text-sm text-gray-300 hover:text-white transition"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold 
              bg-gradient-to-r from-purple-500 to-indigo-600 
              text-white shadow-xl hover:scale-[1.02] transition disabled:opacity-50"
              disabled={loading}
            >
              {loading ? 'Signing In…' : 'Sign In'}
            </button>

          </form>
        )}

        {/* Forgot Password Form */}
        {isForgot && (
          <form onSubmit={handleSendResetLink} className="space-y-5 animate-fadeIn">
            <div>
              <label className="block text-sm text-gray-200 mb-1 font-medium">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-white/10 text-white placeholder-gray-300 
                focus:ring-2 focus:ring-purple-400 focus:bg-white/20 transition shadow-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold 
              bg-gradient-to-r from-purple-500 to-indigo-600 
              text-white shadow-xl hover:scale-[1.02] transition"
            >
              Send Reset Link
            </button>

            <p className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setIsForgot(false)}
                className="text-sm text-gray-300 hover:text-white transition"
              >
                Back to Login
              </button>
            </p>
          </form>
        )}

        {/* Popup */}
        {showPopup && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fadeIn">
            <div className="bg-white p-6 rounded-xl shadow-2xl text-center space-y-4 w-80">
              <p className="text-gray-800 text-lg font-semibold">
                A reset link has been sent to <br />
                <strong>{email}</strong>.
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition shadow-md"
              >
                OK
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default LoginPage;
