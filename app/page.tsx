"use client";

import { useState } from "react";
import zxcvbn from "zxcvbn";

const checkPasswordRules = (password: string) => ({
  minLength: password.length >= 8,
  hasUpperCase: /[A-Z]/.test(password),
  hasLowerCase: /[a-z]/.test(password),
  hasNumber: /[0-9]/.test(password),
  hasSpecialChar: /[^A-Za-z0-9]/.test(password),
});

export default function Home() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [crackTime, setCrackTime] = useState("");
  const [score, setScore] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const checkStrength = (password: string) => {
    if (!password) {
      setStrength("");
      setCrackTime("");
      setScore(0);
      return;
    }

    const result = zxcvbn(password);
    const scoreLabels = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"];
    setStrength(scoreLabels[result.score]);
    setCrackTime(result.crack_times_display.offline_slow_hashing_1e4_per_second);
    setScore(result.score);
  };

  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-blue-600",
  ];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="w-full max-w-5xl px-6 py-12 flex flex-col items-center">
        {/* App header */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-md">
            Sarva Security Tools!
          </h1>
          <p className="text-gray-300 mt-3 text-lg">
            Test your password strength instantly with smart analysis powered by{" "}
            <span className="text-blue-400 font-semibold">zxcvbn</span>.
          </p>
        </header>

        {/* Password Checker Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 max-w-lg w-full text-white transition-all">
          <h2 className="text-3xl font-semibold mb-8 text-center tracking-tight">
            🔒 Password Strength Checker
          </h2>

          {/* Input field */}
          <div className="relative mb-6">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                checkStrength(e.target.value);
              }}
              className="w-full p-4 rounded-lg bg-white/5 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="Enter your password"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 px-4 text-gray-300 hover:text-white text-sm transition-colors"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Strength bar */}
          <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden mb-4">
            <div
              className={`h-full transition-all duration-500 ${colors[score]}`}
              style={{ width: `${(score / 4) * 100}%` }}
            ></div>
          </div>

          {/* Strength label */}
          {strength && (
            <p
              className={`text-lg font-medium mb-2 ${
                score === 0
                  ? "text-red-400"
                  : score === 1
                  ? "text-orange-400"
                  : score === 2
                  ? "text-yellow-400"
                  : score === 3
                  ? "text-green-400"
                  : "text-blue-400"
              }`}
            >
              {strength} Password
            </p>
          )}

          {/* Crack time */}
          {crackTime && (
            <p className="text-sm text-gray-300 mb-6">
              🧠 Estimated time to crack:{" "}
              <span className="font-semibold text-white">{crackTime}</span>
            </p>
          )}

          {/* Password requirements */}
          <div className="border-t border-white/10 pt-4">
            <p className="text-lg font-medium mb-2">Password Requirements</p>
            <ul className="space-y-2 text-sm">
              {Object.entries(checkPasswordRules(password)).map(
                ([rule, isValid], idx) => (
                  <li
                    key={idx}
                    className={`flex items-center ${
                      isValid ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    <span className="mr-2 text-lg">
                      {isValid ? "✅" : "❌"}
                    </span>
                    {rule === "minLength" && "At least 8 characters"}
                    {rule === "hasUpperCase" &&
                      "At least one uppercase letter"}
                    {rule === "hasLowerCase" &&
                      "At least one lowercase letter"}
                    {rule === "hasNumber" && "At least one number"}
                    {rule === "hasSpecialChar" &&
                      "At least one special character"}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-sm text-gray-400">
          Made with ❤️ by{" "}
          <a
            href="https://sarvajithkarun.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline transition-colors"
          >
            Sarvajith Karun
          </a>
        </footer>
      </div>
    </main>
  );
}