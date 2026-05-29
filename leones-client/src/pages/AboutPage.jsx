import germanImage from '../images/German.jpg';
import goldenImage from '../images/Golden.jpg';

const AboutPage = () => {
  return (
    <div className="space-y-4">
      <section className="grid gap-6 rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] p-4 shadow-[4px_4px_0_#0c2340] sm:p-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">About BJ</p>
          <h1 className="mt-3 text-3xl font-black text-[#0c2340]">Leones Is My Basketball Design Identity</h1>
          <p className="mt-4 text-sm leading-7 text-[#17365d]">
            I am BJ, a web developer building basketball-themed digital experiences under the Leones name. My work blends
            sports culture, bold layouts, and frontend development into polished web interfaces.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#17365d]">
            The goal is simple: create pages that feel like game-night promotions while still staying clean, responsive, and easy to navigate.
          </p>
        </div>

        <article className="overflow-hidden rounded-xl border-2 border-[#0c2340] bg-white">
          <img src={germanImage} alt="About visual" className="h-72 w-full object-cover" />
          <div className="border-t-2 border-[#0c2340] bg-[#ffe7bf] p-4">
            <h2 className="text-lg font-black text-[#0c2340]">Built Around Hoops Energy</h2>
            <p className="mt-2 text-sm leading-6 text-[#17365d]">Every page is designed to feel like a basketball campaign mixed with clean frontend craft.</p>
          </div>
        </article>
      </section>

      <section className="grid gap-4 rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] p-4 shadow-[4px_4px_0_#0c2340] sm:p-6 md:grid-cols-2">
        <article className="rounded-lg border-2 border-[#0c2340] bg-white p-5">
          <h3 className="text-lg font-black text-[#0c2340]">What I Build</h3>
          <p className="mt-3 text-sm leading-7 text-[#17365d]">
            I focus on basketball landing pages, sports-inspired brand showcases, and custom React interfaces that balance personality with usability.
          </p>
        </article>

        <article className="overflow-hidden rounded-lg border-2 border-[#0c2340] bg-white">
          <img src={goldenImage} alt="Objectives visual" className="h-48 w-full object-cover" />
          <div className="border-t-2 border-[#0c2340] bg-[#ffe7bf] p-4">
            <h3 className="text-lg font-black text-[#0c2340]">Design Direction</h3>
            <p className="mt-2 text-sm leading-6 text-[#17365d]">Leones uses NBA-inspired colors, strong contrast, and logo-driven composition to make every layout feel athletic and premium.</p>
          </div>
        </article>
      </section>
    </div>
  );
};

export default AboutPage;
