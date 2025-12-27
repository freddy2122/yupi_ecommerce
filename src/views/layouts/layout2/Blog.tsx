import React from "react";

const featured = {
  pill: "Expérience Clients",
  title: "Avis clients : comment les collecter et bien les utiliser ?",
  excerpt:
    "Les études le montrent : un produit accompagné d’avis clients se vend beaucoup mieux. Comment exploiter ces avis pour rassurer et vendre davantage ?",
  image: "/images/blog/main.jpg",
  href: "/blog/blog-details",
};

const resources = [
  {
    label: "Ressources",
    title: "GUIDE - Comment financer mon projet de site ?",
    cta: "Télécharger",
    href: "/blog/blog-details",
  },
];

const popular = [
  {
    pill: "Expérience Clients",
    title: "Avis clients : comment les collecter et bien les utiliser ?",
    excerpt:
      "Les avis produits occupent aujourd’hui une place incontournable dans la stratégie e-commerce. Dans un...",
    href: "/blog/blog-details",
  },
  {
    pill: "Expérience Clients",
    title: "Comment améliorer l’expérience client d’un site e-commerce ?",
    excerpt:
      "Le but d’un e-commerce est de vendre. Pour cela, il est nécessaire de convertir le maximum de nouveaux...",
    href: "/blog/blog-details",
  },
];

const BlogSection: React.FC = () => (
  <section className="bg-white py-10 sm:py-12">
    {/* <!--title start--> */}
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl">Blog</h2>
          <p className="mt-1 text-sm font-medium text-neutral-600">Ressources et articles populaires.</p>
        </div>
        <a href="/blog" className="text-sm font-semibold text-secondary transition hover:text-secondary/80">
          Voir tout
        </a>
      </div>
    </div>
    {/* <!--title end--> */}
    <div className="mt-6 w-full px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            <a href={featured.href} className="block">
              <div className="relative aspect-[16/7] w-full overflow-hidden bg-neutral-100">
                <img src={featured.image} alt={featured.title} className="h-full w-full object-cover" />
              </div>
            </a>

            <div className="p-6">
              <div className="inline-flex items-center rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-semibold text-secondary ring-1 ring-secondary/20">
                {featured.pill}
              </div>

              <h3 className="mt-4 text-xl font-semibold leading-snug text-neutral-900 sm:text-2xl">
                <a href={featured.href} className="hover:text-secondary">
                  {featured.title}
                </a>
              </h3>

              <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">{featured.excerpt}</p>
            </div>
          </article>
        </div>

        <aside className="space-y-8 lg:col-span-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-400">#ressources</div>
            <div className="mt-3 space-y-3">
              {resources.map((r, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <a href={r.href} className="text-sm font-semibold text-neutral-900 hover:text-secondary">
                      {r.title}
                    </a>
                    <a
                      href={r.href}
                      className="shrink-0 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-secondary/90"
                    >
                      {r.cta}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-neutral-400">#populaires</div>
            <div className="mt-3 space-y-4">
              {popular.map((p, idx) => (
                <article key={idx} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                  <div className="inline-flex items-center rounded-full bg-secondary/10 px-4 py-1.5 text-xs font-semibold text-secondary ring-1 ring-secondary/20">
                    {p.pill}
                  </div>
                  <h4 className="mt-3 text-sm font-semibold leading-snug text-neutral-900">
                    <a href={p.href} className="hover:text-secondary">
                      {p.title}
                    </a>
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-neutral-600 line-clamp-2">{p.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default BlogSection;
