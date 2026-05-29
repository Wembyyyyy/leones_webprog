import { useParams } from 'react-router-dom';
import Button from '../components/Button';
import articles from '../assets/styles/article-content.js';

function ArticlePage() {
  const { name } = useParams();
  const article = articles.find((article) => article.name === name);

  if (!article) {
    return (
      <div className="flex w-full flex-col gap-6">
        <section className="rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] px-4 py-6 shadow-[4px_4px_0_#0c2340] sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-black text-[#0c2340]">Story not found</h1>
            <Button to="/articles" className="mt-6">Back to Articles</Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <section className="rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] px-4 py-6 shadow-[4px_4px_0_#0c2340] sm:px-6 sm:py-8 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4">
            <Button to="/articles">Back to Articles</Button>
          </div>

          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-[#c8102e]">Retro NBA Story</p>
          <h1 className="text-3xl font-black leading-tight text-[#0c2340] sm:text-4xl">{article.title}</h1>
          <p className="mt-2 text-sm text-[#17365d]">
            {article.name
              .split('-')
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ')}
          </p>
        </div>
      </section>

      <section className="rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] px-4 py-6 shadow-[4px_4px_0_#0c2340] sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 overflow-hidden rounded-xl border-2 border-[#0c2340] bg-[#ffe7bf]">
            <img src={article.image} alt={article.title} className="aspect-4/3 w-full object-cover" />
          </div>

          <div className="space-y-4 text-[#17365d]">
            {article.content.map((paragraph, index) => (
              <p key={index} className="whitespace-pre-wrap text-base leading-7 text-[#17365d]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t-2 border-[#0c2340] pt-6">
            <Button to="/articles">Back to Articles</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ArticlePage;
