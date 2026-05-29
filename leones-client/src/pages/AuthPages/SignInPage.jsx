import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { DEFAULT_ADMIN, isAuthenticated, loginAdmin } from '../../utils/auth';

const inputClasses =
  'mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-[#c8102e] focus:ring-4 focus:ring-[#f59e0b]/20';

const SignInPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState(DEFAULT_ADMIN.email);
  const [password, setPassword] = useState(DEFAULT_ADMIN.password);
  const [error, setError] = useState('');

  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = loginAdmin(email, password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    const destination = location.state?.from?.pathname || '/dashboard';
    setError('');
    navigate(destination, { replace: true });
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_24px_70px_rgba(24,24,27,0.12)]">
      <div className="border-b border-zinc-200 bg-white px-7 py-7">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c8102e]">
          Welcome Back
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
          Sign In To Leones
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-zinc-600">
          Continue your basketball-inspired web design journey with a refined account access experience.
        </p>
        <div className="mt-5 inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c2340]">
          BJ Developer Access
        </div>
      </div>

      <form className="space-y-5 px-7 py-7" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="signin-email" className="text-sm font-semibold text-zinc-800">
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClasses}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="signin-password" className="text-sm font-semibold text-zinc-800">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            className={inputClasses}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <p className="mt-2 text-xs leading-5 text-zinc-500">
            Use the credentials for your Leones design account.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-zinc-600">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-zinc-300 accent-zinc-900"
            />
            <span>Remember me</span>
          </label>
          <button
            type="button"
            className="font-medium text-zinc-700 transition hover:text-zinc-900"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-[#0c2340] px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-zinc-950/15 transition hover:-translate-y-0.5 hover:bg-[#08162d] focus:outline-none focus:ring-4 focus:ring-[#f59e0b]/25"
        >
          Enter The Studio
        </button>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <button
            type="button"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-700 transition hover:border-[#0c2340] hover:text-zinc-950"
          >
            Log In with Google
          </button>
          <button
            type="button"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-700 transition hover:border-[#0c2340] hover:text-zinc-950"
          >
            Log In with Apple
          </button>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-center text-sm text-zinc-600">
          No account yet?{' '}
          <Link
            to="/auth/signup"
            className="font-semibold text-[#0c2340] transition hover:text-[#c8102e]"
          >
            Sign Up
          </Link>
        </div>
      </form>
    </section>
  );
};

export default SignInPage;
