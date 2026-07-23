import { useState } from "react";
import { useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const getPasswordStrength = (password) => {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    if (score <= 1) return { label: "Weak", bars: 1, color: "bg-red-500" };
    if (score <= 3) return { label: "Medium", bars: 2, color: "bg-yellow-500" };
    return { label: "Strong", bars: 3, color: "bg-green-500" };
  };

  const strength = getPasswordStrength(user.password);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.password !== user.confirm) {
      alert("Passwords do not match!");
      return;
    }
    if (user.password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");

    if (existingUsers.find(u => u.email === user.email)) {
      alert("An account with this email already exists!");
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name: user.name,
      email: user.email,
      password: user.password,
    };

    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    localStorage.setItem("sessionUser", JSON.stringify(newUser));
    navigate("/home");
  };
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-10 flex flex-col items-center bg-black">
      <div className="flex items-center gap-2 mb-6 sm:mb-8 justify-center">
        <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#c8f400] rounded-xl flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="black"
            stroke="black"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
          </svg>
        </div>
        <span className="font-heading font-bold text-lg sm:text-xl">
          Sky<span className="text-[#c8f400]">Mart</span>
        </span>
      </div>

      <div className="bg-[#111111] border border-[#212121] w-full max-w-md sm:w-125 p-6 sm:p-10 rounded-2xl">
        <h2 className="font-heading font-bold text-xl sm:text-2xl mb-1">Create account</h2>
        <p className="text-white/40 text-sm font-body mb-6 sm:mb-8">
          Join SkyMart and start shopping
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="relative w-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-user absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <input
              type="text"
              name="name"
              placeholder="Full name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pl-10 text-sm leading-5 text-white outline-2 outline-transparent outline-offset-2 transition-all duration-200 focus:border-[#c8f400]"
              onChange={handleChange}
              value={user.name}
            />
          </div>
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-mail absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pl-10 text-sm leading-5 text-white outline-2 outline-transparent outline-offset-2 transition-all duration-200 focus:border-[#c8f400]"
              onChange={handleChange}
              value={user.email}
            />
          </div>
          <div>
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="lucide lucide-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password (min 6 chars)"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pl-10 pr-10 text-sm leading-5 text-white outline-2 outline-transparent outline-offset-2 transition-all duration-200 focus:border-[#c8f400]"
                onChange={handleChange}
                value={user.password}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-eye-off"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-eye"
                  >
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>
            {user.password.length > 0 && (
            <div className="flex gap-1.5 mt-2 items-center">
              <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength.bars >= 1 ? strength.color : 'bg-white/10'}`}></div>
              <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength.bars >= 2 ? strength.color : 'bg-white/10'}`}></div>
              <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${strength.bars >= 3 ? strength.color : 'bg-white/10'}`}></div>
              <span className={`text-xs font-body ml-1 ${strength.color.replace('bg-', 'text-')}`}>{strength.label}</span>
            </div>
            )}
          </div>
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirm"
              placeholder="Confirm password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pl-10 pr-10 text-sm leading-5 text-white outline-2 outline-transparent outline-offset-2 transition-all duration-200 focus:border-[#c8f400]"
              onChange={handleChange}
              value={user.confirm}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
            >
              {showConfirmPassword ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-eye-off"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-eye"
                >
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              )}
            </button>
          </div>
          <button
            type="submit"
            className="btn-volt bg-[#c8f400] hover:bg-[#cee75e] text-black rounded-2xl w-full flex items-center justify-center gap-2 py-3.5 mt-2 text-base font-heading font-bold"
          >
            Create Account
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="lucide lucide-arrow-right"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </form>

        <p className="text-center text-white/30 text-sm font-body mt-6">
          Already have an account?{" "}
          <a
            className="text-[#c8f400] hover:text-[#cee75e] font-semibold transition-colors"
            href="/"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;