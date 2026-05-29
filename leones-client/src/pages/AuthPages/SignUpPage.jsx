import { Link } from 'react-router-dom';

const inputClasses =
  'mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 focus:border-[#c8102e] focus:ring-4 focus:ring-[#f59e0b]/20';

const SignUpPage = () => {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_24px_70px_rgba(24,24,27,0.12)]">
      <div className="border-b border-zinc-200 bg-white px-7 py-7">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c8102e]">
          Start Here
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0c2340] sm:text-4xl">
          Create Your Leones Account
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-zinc-600">
          Join the basketball design studio with a registration page built for a stronger first impression.
        </p>
        <div className="mt-5 inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0c2340]">
          Build With BJ
        </div>
      </div>

      <form className="space-y-5 px-7 py-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="first-name" className="text-sm font-semibold text-zinc-800">
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              placeholder="Benjamin"
              autoComplete="given-name"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="last-name" className="text-sm font-semibold text-zinc-800">
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              placeholder="Leones"
              autoComplete="family-name"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="text-sm font-semibold text-zinc-800">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="text-sm font-semibold text-zinc-800">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            placeholder="Create your password"
            autoComplete="new-password"
            className={inputClasses}
          />
          <p className="mt-2 text-xs leading-5 text-zinc-500">
            Use a secure password for your Leones studio profile.
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm text-zinc-600">
          Your account lets you explore the basketball-themed web design experience and future protected pages.
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-[#c8102e] px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white shadow-lg shadow-[#c8102e]/20 transition hover:-translate-y-0.5 hover:bg-[#a60d24] focus:outline-none focus:ring-4 focus:ring-[#f59e0b]/25"
        >
          Create Account
        </button>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <button
            type="button"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-700 transition hover:border-[#0c2340] hover:text-zinc-950"
          >
            Sign Up with Google
          </button>
          <button
            type="button"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-700 transition hover:border-[#0c2340] hover:text-zinc-950"
          >
            Sign Up with Apple
          </button>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-center text-sm text-zinc-600">
          Already have an account?{' '}
          <Link
            to="/auth/signin"
            className="font-semibold text-[#0c2340] transition hover:text-[#c8102e]"
          >
            Log In
          </Link>
        </div>
      </form>
    </section>
  );
};

export default SignUpPage;
