import bulldogImage from '../images/Bulldog.jpg';
import chihuahuaImage from '../images/chihuahua.jpg';
import dachshundImage from '../images/Dachshund.jpg';

import Button from '../components/Button';

const HomePage = () => {
  const highlights = [
    { value: '12', label: 'Basketball Concepts' },
    { value: '08', label: 'Brand Pages' },
    { value: '24', label: 'Custom Components' }
  ];

  return (
    <div className="space-y-4">
      <section className="grid gap-6 rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] p-4 shadow-[4px_4px_0_#0c2340] sm:p-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">Leones Studio</p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-[#0c2340]">Basketball Web Design By BJ</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[#17365d]">
            Leones is my basketball-inspired web design space where I build sports-themed layouts, landing pages,
            and branded interfaces with strong energy, clean structure, and a court-side visual identity.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/articles">View Basketball Designs</Button>
            <Button to="/about" className="bg-[#0c2340] text-[#fff7e8] hover:bg-[#17365d] hover:text-[#fff7e8]">About BJ</Button>
          </div>
        </div>

        <article className="overflow-hidden rounded-xl border-2 border-[#0c2340] bg-white">
          <img src={bulldogImage} alt="Leones basketball design spotlight" className="h-72 w-full object-cover" />
          <div className="border-t-2 border-[#0c2340] bg-[#ffe7bf] p-4">
            <h2 className="text-lg font-black text-[#0c2340]">Featured Court Build</h2>
            <p className="mt-2 text-sm leading-6 text-[#17365d]">
              Featured concept layouts are presented like basketball campaign posters with strong headlines and bold card framing.
            </p>
          </div>
        </article>
      </section>

      <section className="rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] p-4 shadow-[4px_4px_0_#0c2340] sm:p-6">
        <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">Studio Board</p>
        <h2 className="mt-2 text-2xl font-black text-[#0c2340]">What Leones Delivers</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {highlights.map((item) => (
            <article key={item.label} className="rounded-lg border-2 border-[#0c2340] bg-white p-4">
              <p className="text-3xl font-black text-[#0c2340]">{item.value}</p>
              <p className="mt-1 text-[11px] font-black uppercase tracking-[0.24em] text-[#c8102e]">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] p-4 shadow-[4px_4px_0_#0c2340] sm:p-6 md:grid-cols-3">
        {[
          { image: chihuahuaImage, title: 'Brand Identity', text: 'I shape basketball-first branding with energetic typography, logo placement, and strong color direction.' },
          { image: dachshundImage, title: 'Sports UI Design', text: 'I build pages that feel like modern court campaigns, scoreboards, and team feature experiences.' },
          { image: bulldogImage, title: 'Developer Execution', text: 'As a web developer, I turn design concepts into responsive React pages with reusable components.' }
        ].map((item) => (
          <article key={item.title} className="overflow-hidden rounded-lg border-2 border-[#0c2340] bg-white">
            <img src={item.image} alt={item.title} className="h-40 w-full object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-black text-[#0c2340]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#17365d]">{item.text}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
