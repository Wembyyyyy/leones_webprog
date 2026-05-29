import Button from './Button';

const ArticleList = ({ articles }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {articles.map((article, index) => (
        <article key={article.name} className="rounded-xl border-2 border-[#0c2340] bg-[#fff7e8] p-4 shadow-[4px_4px_0_#0c2340]">
          <div className="aspect-4/3 overflow-hidden rounded-lg border-2 border-[#0c2340] bg-[#ffe7bf]">
            <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
          </div>

          <p className="mt-4 text-[11px] font-black uppercase tracking-[0.24em] text-[#c8102e]">
            Story {String(index + 1).padStart(2, '0')}
          </p>

          <h3 className="mt-2 text-lg font-black text-[#0c2340]">{article.title}</h3>

          <p className="mt-3 text-sm leading-6 text-[#17365d]">{article.content[0].substring(0, 140)}...</p>

          <Button to={`/articles/${article.name}`} className="mt-4">
            Read More
          </Button>
        </article>
      ))}
    </div>
  );
};

export default ArticleList;
