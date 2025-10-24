import React, { useState } from 'react';
import { Plane, Mail, Lock, Eye, EyeOff, X } from 'lucide-react';

const SignIn = ({ onClose, onSwitchToSignUp }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement actual sign-in logic
    console.log('Sign In:', { email, password, rememberMe });
    // onClose(); // Close modal after successful sign-in
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm transform transition-all border border-gray-200">
        {/* Header */}
        <div className="relative p-4 border-b border-[#9FD3C7] bg-gradient-to-r from-[#9FD3C7]/20 to-[#E4BAD4]/20">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-[#333333]/60 hover:text-[#333333] transition p-1 rounded-full hover:bg-white/50"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2 mb-1">
            <div className="bg-[#9FD3C7] p-1.5 rounded-lg">
              <Plane className="w-5 h-5 text-[#333333]" />
            </div>
            <span className="text-xl font-bold text-[#333333]">TripGAI</span>
          </div>
          <h2 className="text-lg font-bold text-[#333333] mt-1">Welcome Back</h2>
          <p className="text-xs text-[#333333]/70">Sign in to continue your journey</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Email Field */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-[#333333]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9FD3C7]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full pl-10 pr-3 py-2.5 border-2 border-[#9FD3C7] rounded-lg focus:ring-2 focus:ring-[#E4BAD4] focus:border-[#E4BAD4] outline-none transition text-sm text-[#333333] placeholder-[#333333]/40"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <label className="block text-xs font-semibold text-[#333333]">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9FD3C7]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-10 pr-10 py-2.5 border-2 border-[#9FD3C7] rounded-lg focus:ring-2 focus:ring-[#E4BAD4] focus:border-[#E4BAD4] outline-none transition text-sm text-[#333333] placeholder-[#333333]/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#9FD3C7] hover:text-[#E4BAD4] transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 text-[#9FD3C7] border-[#9FD3C7] rounded focus:ring-[#E4BAD4] cursor-pointer"
              />
              <span className="text-xs text-[#333333]/70 font-medium">Remember me</span>
            </label>
            <a href="#" className="text-xs text-[#9FD3C7] hover:text-[#E4BAD4] font-semibold transition">
              Forgot password?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full py-2.5 bg-[#F6C667] text-[#333333] font-bold rounded-lg hover:bg-[#F6C667]/90 transition duration-200 shadow-lg hover:shadow-xl text-sm"
          >
            Sign In
          </button>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#9FD3C7]/30"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-[#333333]/60 font-medium">Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="flex items-center justify-center px-3 py-2 border-2 border-[#9FD3C7] rounded-lg hover:bg-[#9FD3C7]/10 transition font-medium text-[#333333] shadow-sm text-xs"
            >
              <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center px-3 py-2 border-2 border-[#9FD3C7] rounded-lg hover:bg-[#9FD3C7]/10 transition font-medium text-[#333333] shadow-sm text-xs"
            >
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              GitHub
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="p-4 border-t border-[#9FD3C7] bg-[#9FD3C7]/10 text-center rounded-b-2xl">
          <p className="text-xs text-[#333333]/70">
            Don't have an account?{' '}
            <button
              onClick={onSwitchToSignUp}
              className="text-[#9FD3C7] hover:text-[#E4BAD4] font-bold transition"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
