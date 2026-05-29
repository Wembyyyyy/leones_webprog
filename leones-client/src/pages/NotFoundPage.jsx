import Button from '../components/Button';

function NotFoundPage() {
  return (
    <div className="flex w-full justify-center bg-[#ffe7bf] px-4 py-10 sm:px-6 lg:px-8">
      <section className="relative w-full max-w-6xl overflow-hidden rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] shadow-[6px_6px_0_#0c2340]">
        <div className="absolute -top-10 right-8 h-40 w-40 rounded-full border-4 border-[#f59e0b] opacity-50"></div>
        <div className="absolute -bottom-16 left-8 h-52 w-52 rounded-full border-4 border-[#c8102e] opacity-30"></div>

        <div className="border-b-4 border-[#f59e0b] bg-[#0c2340] px-6 py-4">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#fff7e8]">Arena Alert</p>
        </div>

        <div className="relative grid min-h-[520px] gap-8 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">Error Page</p>
            <h1 className="mt-3 text-6xl font-black leading-none text-[#0c2340] sm:text-7xl">404</h1>
            <h2 className="mt-3 text-2xl font-black text-[#0c2340] sm:text-4xl">Out Of Bounds</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#17365d] sm:text-base">
              This play is dead. The page you requested is not available right now. Head back to home court and keep exploring.
            </p>
            <div className="mt-8">
              <Button to="/">Back Home</Button>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="grid h-72 w-72 place-items-center rounded-full border-4 border-[#0c2340] bg-[#f59e0b]">
              <div className="grid h-56 w-56 place-items-center rounded-full border-4 border-[#0c2340] bg-[#fff7e8]">
                <p className="text-6xl font-black text-[#c8102e]">404</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default NotFoundPage;
