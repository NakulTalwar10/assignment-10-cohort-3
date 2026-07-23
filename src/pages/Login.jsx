import { useState } from "react";
import { useNavigate } from "react-router";

const Login = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find(
      (u) => u.email === user.email && u.password === user.password
    );

    if (!foundUser) {
      alert("Invalid email or password!");
      return;
    }

    localStorage.setItem("sessionUser", JSON.stringify(foundUser));
    navigate("/home");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 gap-px bg-[white]">
      <div className="p-6 sm:p-10 bg-[#111111]">
        <div className="flex items-center gap-2 mb-8">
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
          <span className="font-heading font-bold text-xl sm:text-2xl">
            Sky<span className="text-[#c8f400]">Mart</span>
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center relative z-10 mt-10 sm:mt-20">
          <p className="text-[#c8f400] text-xs sm:text-sm font-body font-medium mb-4 tracking-widest uppercase">
            Welcome back
          </p>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
            Shop the future.
            <br />
            <span className="text-[#c8f400]">Today.</span>
          </h1>
          <p className="text-white/40 text-sm sm:text-base font-body max-w-sm leading-relaxed">
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-8 sm:mt-12">
            <div className="bg-white/4 border border-white/8 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
              <p className="font-heading font-bold text-lg sm:text-xl text-[#c8f400]">20K+</p>
              <p className="text-white/40 text-[10px] sm:text-xs font-body mt-1">Products</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
              <p className="font-heading font-bold text-lg sm:text-xl text-[#c8f400]">50K+</p>
              <p className="text-white/40 text-[10px] sm:text-xs font-body mt-1">Users</p>
            </div>
            <div className="bg-white/4 border border-white/8 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
              <p className="font-heading font-bold text-lg sm:text-xl text-[#c8f400]">4.9★</p>
              <p className="text-white/40 text-[10px] sm:text-xs font-body mt-1">Rating</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-10 bg-black flex justify-center items-center">
        <div className="bg-[#111111] border border-[#212121] w-full max-w-md sm:w-125 p-6 sm:p-10 rounded-2xl">
          <h2 className="font-heading font-bold text-xl sm:text-2xl mb-1">Sign in</h2>
          <p className="text-white/40 text-sm font-body mb-6 sm:mb-8">
            Enter your credentials to continue
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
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
            </div>
            <button
              type="submit"
              className="btn-volt bg-[#c8f400] hover:bg-[#cee75e] text-black rounded-2xl w-full flex items-center justify-center gap-2 py-3.5 mt-2 text-base font-heading font-bold"
            >
              Sign In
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
            Don't have an account?{" "}
            <a
              className="text-[#c8f400] hover:text-[#cee75e] font-semibold transition-colors"
              href="/register"
            >
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;