import { useState } from "react";
import LogoPlaceholder from "./LogoPlaceholder.jsx";

export default function LoginView({
  accounts,
  onLoginSuccess,
  onSwitchToRegister,
}) {
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const identifier = loginForm.email.trim();
    const password = loginForm.password;

    if (!identifier || !password.trim()) {
      setLoginError("Fill up all fields!");
      return;
    }

    const normalizedId = identifier.toLowerCase();
    // Only the exact username "admin" is the admin account. Don't use includes("admin"):
    // it blocks volunteers whose email contains "admin", like badmin@example.com.
    const isAdminLogin = normalizedId === "admin";

    if (isAdminLogin) {
      if (password !== "admin123") {
        // FIX 1 (lock admin page): the error no longer shows the admin password
        setLoginError("Wrong username or password.");
        return;
      }
      setLoginError("");
      onLoginSuccess("admin");
      return;
    }

    // Only volunteers who registered can log in
    const account = accounts.find(
      (a) => a.email === normalizedId && a.password === password
    );
    if (!account) {
      setLoginError(
        "Wrong email or password. If you haven't registered yet, sign up first."
      );
      return;
    }

    setLoginError("");
    onLoginSuccess("volunteer", account);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white text-slate-900">
      {/* Left Brand Panel */}
      <div className="p-8 md:p-14 flex flex-col justify-between border-b md:border-b-0 md:border-r border-oso-primary/20">
        <div className="my-auto max-w-lg mx-auto">
          <LogoPlaceholder size="lg" />
          <h1 className="mt-6 text-4xl md:text-5xl font-bold tracking-tight text-oso-primary leading-tight">
            Volunteer for Ormoc&apos;s Strays
          </h1>
          <p className="mt-4 text-lg text-slate-700 leading-relaxed font-medium">
            OSO coordinates shift sign-ups, schedule slots, and care updates for
            Ormoc Strays Oasis volunteers and coordinators.
          </p>
        </div>
        <p className="text-sm font-medium text-slate-600">
          Ormoc Strays Oasis • All Rights Reserved
        </p>
      </div>

      {/* Right Login Form Panel */}
      <div className="p-8 md:p-14 flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-oso-primary mb-2">Log In</h2>
          <p className="text-base text-slate-600 mb-6">
            Enter your account details to continue.
          </p>

          <form
            onSubmit={handleSubmit}
            className="rounded border border-oso-primary/30 p-7 md:p-8 bg-white"
          >
            <div className="mb-5">
              <label className="block text-base font-semibold text-oso-primary mb-1.5">
                Username or Email Address
              </label>
              <input
                type="text"
                placeholder="juanluna@example.com"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
                className="w-full rounded border border-oso-primary/40 px-4 py-2.5 text-base focus:outline-none focus:border-oso-accent"
              />
            </div>

            <div className="mb-6">
              <label className="block text-base font-semibold text-oso-primary mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••••••"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                className="w-full rounded border border-oso-primary/40 px-4 py-2.5 text-base focus:outline-none focus:border-oso-accent"
              />
            </div>

            {loginError && (
              <p className="text-base font-semibold text-red-700 mb-4">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded bg-oso-accent px-6 py-3 text-base font-bold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
            >
              Log In
            </button>
          </form>

          <p className="mt-5 text-base text-slate-700">
            Don&apos;t have an account yet?{" "}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="underline font-bold text-oso-primary cursor-pointer"
            >
              Sign up here.
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}