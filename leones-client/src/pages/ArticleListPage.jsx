import huskyImage from '../images/Husky.jpg';
import Button from '../components/Button';
import ArticleList from '../components/ArticleList';
import articles from '../assets/styles/article-content.js';

const ArticleListPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="grid gap-6 rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] px-4 py-6 shadow-[4px_4px_0_#0c2340] sm:px-6 sm:py-8 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">Articles</p>
          <h1 className="max-w-xl text-3xl font-black leading-tight text-[#0c2340] sm:text-4xl">Basketball web design stories by BJ</h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#17365d] sm:text-base">
            These articles show how I think as a web developer for Leones, combining basketball visuals, branding ideas,
            and frontend design decisions into one focused creative direction.
          </p>
          <div className="mt-6">
            <Button to="/">Back Home</Button>
          </div>
        </div>

        <article className="overflow-hidden rounded-xl border-2 border-[#0c2340] bg-white">
          <img src={huskyImage} alt="Articles hero" className="h-64 w-full object-cover" />
          <div className="border-t-2 border-[#0c2340] bg-[#ffe7bf] p-4">
            <h2 className="text-lg font-black text-[#0c2340]">Leones Design Playbook</h2>
            <p className="mt-2 text-sm leading-6 text-[#17365d]">Each article breaks down how basketball energy can be translated into digital design and UI storytelling.</p>
          </div>
        </article>
      </section>

      <section className="rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] px-4 py-6 shadow-[4px_4px_0_#0c2340] sm:px-6 sm:py-8 lg:px-8">
        <div className="mb-6">
          <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">Featured Stories</p>
          <h2 className="mt-2 text-2xl font-black text-[#0c2340]">Leones basketball design archive</h2>
        </div>
        <ArticleList articles={articles} />
      </section>
    </div>
  );
};

export default ArticleListPage;
