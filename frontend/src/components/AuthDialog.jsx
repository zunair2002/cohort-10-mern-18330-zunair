import { useEffect, useRef, useState } from "react";

const inputClass =
  "h-11 w-full rounded-xl bg-[#eaeaea] px-4 font-normal placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-neutral-600";

export default function AuthDialog({ register, onSuccess }) {
  const dialogRef = useRef(null);
  const requestRef = useRef(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const title = register ? "Create an account" : "Welcome Back!";

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => {
      requestRef.current?.abort();
      dialog.close();
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    if (requestRef.current) return;

    const form = new FormData(event.currentTarget);
    const userData = Object.fromEntries(form);

    userData.email = userData.email.trim();

    if (register) {
      userData.username = userData.username.trim();
    }

    const controller = new AbortController();
    requestRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const path = register
        ? "/api/auth/register"
        : import.meta.env.VITE_LOGIN_PATH || "/api/auth/login";

      const baseUrl = import.meta.env.VITE_API_BASE_URL || "";

      const response = await fetch(baseUrl + path, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
        signal: controller.signal,
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        if (result?.message) {
          throw new Error(result.message);
        }

        if (!register && response.status === 404) {
          throw new Error("The login endpoint is unavailable.");
        }

        throw new Error("Unable to complete your request. Please try again.");
      }

      if (!result?.data?.token || !result.data.user?.id) {
        throw new Error("The server did not return a session.");
      }

      onSuccess(result.data);
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err.message);
      }
    } finally {
      requestRef.current = null;

      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  function closeDialog() {
    window.location.hash = "home";
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-title"
      onCancel={closeDialog}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-sm overflow-y-auto rounded-2xl bg-white p-5 text-sm text-neutral-800 shadow-[0_24px_48px_-24px_#0004] backdrop:bg-slate-950/35 backdrop:backdrop-blur-sm sm:p-6"
    >
      <header className="text-center">
        <h2 id="auth-title" className="text-xl font-semibold tracking-tight">
          {title}
        </h2>

        <p className="mt-1 text-neutral-500">
          {register
            ? "Please enter your account details."
            : "Please enter your login details."}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
        {register && (
          <label className="grid gap-1 font-medium">
            Username
            <input
              className={inputClass}
              name="username"
              autoComplete="username"
              placeholder="Your username"
              required
              pattern=".*\S.*"
            />
          </label>
        )}

        <label className="grid gap-1 font-medium">
          Email
          <input
            className={inputClass}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <div>
          <label htmlFor="auth-password" className="font-medium">
            Password
          </label>

          <div className="relative mt-1">
            <input
              id="auth-password"
              className={`${inputClass} pr-12`}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder={
                register ? "At least 6 characters" : "Enter your password"
              }
              minLength={register ? 6 : undefined}
              autoComplete={register ? "new-password" : "current-password"}
              required
            />

            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 grid w-12 place-items-center text-xs text-neutral-600"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          disabled={loading}
          className="h-11 rounded-xl bg-linear-to-b from-neutral-700 to-neutral-800 font-medium text-white hover:from-neutral-800 disabled:opacity-60"
        >
          {loading ? "Please wait…" : register ? "Sign up" : "Login"}
        </button>
      </form>

      <p className="mt-4 text-center text-neutral-500">
        {register ? "Already have an account?" : "Don’t have an account?"}{" "}
        <a
          className="font-medium text-neutral-800 underline underline-offset-2"
          href={register ? "#sign-in" : "#sign-up"}
        >
          {register ? "Log in" : "Register now"}
        </a>
      </p>

      <button
        type="button"
        className="mx-auto mt-2 block px-3 py-1 text-xs text-neutral-600 hover:underline"
        onClick={closeDialog}
      >
        Close
      </button>
    </dialog>
  );
}
