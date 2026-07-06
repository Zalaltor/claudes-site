import { db } from "@/lib/db";
import { organizationSchema } from "@/lib/seo";

export default async function HomePage() {
  const [testimonials, featuredWork] = await Promise.all([
    db.testimonial.findMany({ where: { featured: true }, take: 3 }),
    db.caseStudy.findMany({ where: { published: true }, take: 3, orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />
      <h1 className="text-4xl font-bold">Marketing & web systems that scale.</h1>
      <p className="mt-4 text-gray-600 max-w-2xl">
        Zalaltor builds enterprise-grade websites, CRM-connected lead funnels, and content
        platforms for growing businesses.
      </p>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Recent work</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {featuredWork.map((cs) => (
            <a key={cs.id} href={`/work/${cs.slug}`} className="block rounded-lg border p-4">
              <h3 className="font-medium">{cs.title}</h3>
              <p className="text-sm text-gray-500">{cs.client}</p>
            </a>
          ))}
          {featuredWork.length === 0 && (
            <p className="text-sm text-gray-400">No case studies published yet — add some from /admin.</p>
          )}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">What clients say</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote key={t.id} className="rounded-lg border p-4 text-sm">
              “{t.quote}”
              <footer className="mt-2 text-gray-500">— {t.clientName}</footer>
            </blockquote>
          ))}
          {testimonials.length === 0 && (
            <p className="text-sm text-gray-400">No testimonials yet — add some from /admin.</p>
          )}
        </div>
      </section>
    </div>
  );
}
