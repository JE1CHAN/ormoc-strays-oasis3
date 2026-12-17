import { useState } from "react";
import LogoPlaceholder from "./logoPlaceholder.jsx";

export default function LoginView({
  onLoginSuccess,
  onSwitchToRegister,
}) {
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loginForm.email.trim() || !loginForm.password.trim()) {
      setLoginError("Fill up all fields!");
      return;
    }

    setLoginError("");
    const isAdmin = loginForm.email.toLowerCase().includes("admin");
    onLoginSuccess(isAdmin ? "admin" : "volunteer", loginForm.email.trim());
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white text-slate-900">
      {/* Left Brand Panel */}
      <div className="p-8 md:p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-oso-primary/20">
        <div className="my-auto max-w-md mx-auto">
          <LogoPlaceholder size="md" />
          <h1 className="mt-6 text-3xl font-bold tracking-tight uppercase text-oso-primary">
            Volunteer for Ormoc&apos;s Strays
          </h1>
          <p className="mt-3 text-sm text-slate-700 leading-relaxed">
            OSO coordinates shift sign-ups, schedule slots, and care updates for
            Ormoc Strays Oasis volunteers and coordinators.
          </p>
        </div>
        <p className="text-xs text-slate-600">
          Ormoc Strays Oasis • All Rights Reserved
        </p>
      </div>

      {/* Right Login Form Panel */}
      <div className="p-8 md:p-12 flex items-center justify-center">
        <div className="w-full max-w-md">
          <form
            onSubmit={handleSubmit}
            className="rounded border border-oso-primary/30 p-6 md:p-8 bg-white"
          >
            <div className="mb-4">
              <label className="block text-sm font-medium text-oso-primary mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="juanluna123@mail.com"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, email: e.target.value })
                }
                className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-oso-primary mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••••••"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({ ...loginForm, password: e.target.value })
                }
                className="w-full rounded border border-oso-primary/40 px-3 py-2 text-sm focus:outline-none focus:border-oso-accent"
              />
            </div>

            {loginError && (
              <p className="text-sm font-medium text-red-700 mb-4">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded bg-oso-accent px-6 py-2 text-sm font-semibold text-white hover:bg-oso-accent-dark transition duration-150 cursor-pointer"
            >
              Log In
            </button>
          </form>

          <p className="mt-4 text-xs text-slate-700">
            Don&apos;t have an account yet?{" "}
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="underline font-medium text-oso-primary cursor-pointer"
            >
              Sign up here.
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}