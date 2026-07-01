export function Manifesto() {
  return (
    <section className="site-section section-paper py-24 sm:py-32 lg:py-40">
      <div className="site-container">
        <div className="grid gap-10 border-t border-[var(--line-light)] pt-8 lg:grid-cols-[4rem_minmax(0,1fr)] lg:gap-12">
          <p className="type-meta text-[var(--klein-blue)]">006</p>
          <h2 className="type-display max-w-6xl text-[var(--ink)]">
            在信息很多的时代，
            <br />
            替你慢慢挑选
            <span className="text-[var(--klein-blue)]">值得阅读</span>
            的东西。
          </h2>
        </div>
      </div>
    </section>
  );
}
