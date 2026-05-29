import { Link, Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-white text-zinc-900">
      <div className="grid min-h-screen w-full lg:grid-cols-[0.95fr_1fr]">
        <main className="flex items-center bg-[#fffdf8] px-6 py-10 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-lg">
            <Outlet />
            <div className="mt-6">
              <Link
                to="/"
                className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
              >
                Back Home
              </Link>
            </div>
          </div>
        </main>

        <aside className="relative hidden overflow-hidden border-l-2 border-[#0c2340] bg-[linear-gradient(160deg,#0c2340_0%,#111827_55%,#c8102e_100%)] lg:flex lg:items-center lg:justify-center lg:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.28),transparent_28%)]" />
          <div className="absolute left-10 top-10 rounded-full border border-white/15 px-4 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-[#f59e0b]">
            Leones
          </div>
          <div className="absolute bottom-10 right-10 rounded-full border border-white/15 px-4 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-white/80">
            BJ Developer
          </div>

          <div className="relative flex w-full max-w-xl flex-col items-center text-center text-white">
            <div className="relative grid h-72 w-72 place-items-center rounded-full border-[10px] border-[#f59e0b] bg-[#f28c28] shadow-[0_0_0_10px_rgba(255,255,255,0.06)]">
              <span className="absolute inset-y-0 left-1/2 w-[6px] -translate-x-1/2 bg-[#0c2340]" />
              <span className="absolute inset-x-0 top-1/2 h-[6px] -translate-y-1/2 bg-[#0c2340]" />
              <span className="absolute h-[280px] w-[6px] rotate-45 bg-[#0c2340]" />
              <span className="absolute h-[280px] w-[6px] -rotate-45 bg-[#0c2340]" />
              <div className="grid h-36 w-36 place-items-center rounded-full border-4 border-white/30 bg-white/10 text-4xl font-black tracking-[0.18em] text-[#fff7e8]">
                BJ
              </div>
            </div>

            <h2 className="mt-10 text-4xl font-black uppercase tracking-[0.08em] text-[#fff7e8]">
              Playmaker Access
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-zinc-200">
              Step into the Leones basketball design studio with a courtside auth experience built for BJ web projects.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default AuthLayout;
