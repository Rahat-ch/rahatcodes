import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import Footer from "@/components/footer";
import ProjectCard from "@/components/shipped/project-card";
import { ShippedData } from "@/types/shipped";
import shippedData from "@/data/shipped.json";

export const metadata: Metadata = {
  title: "Shipped - Rahat Codes",
  description: "Products, apps, AI agents and tools built and shipped by Rahat Chowdhury.",
};

const data = shippedData as ShippedData;

const SECTIONS: { id: keyof ShippedData; title: string; description: string }[] = [
  { id: "products", title: "Products", description: "Apps and tools that real people use, on the web, in app stores and in the browser." },
  { id: "ai", title: "AI", description: "Agents and the tools around them, from private deployments for teams to open infrastructure for keeping agents in check." },
];

export default function ShippedPage() {
  return (
    <>
      <SiteHeader />
      <main className="px-4">
        <div className="max-w-6xl mx-auto">
          <section className="py-12 md:py-20">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Products</p>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold tracking-tight">
              Shipped<span className="text-brand">.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Things I&apos;ve built and put in front of users, from app store releases to AI agents and the tools around them.
            </p>
          </section>
        </div>

        <nav aria-label="Sections" className="sticky top-0 z-10 -mx-4 border-y bg-background/85 px-4 backdrop-blur">
          <ul className="no-scrollbar max-w-6xl mx-auto flex gap-3 sm:gap-6 overflow-x-auto py-3 text-[13px] sm:text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground transition-colors">
                  {s.title}
                  <span className="ml-1 sm:ml-1.5 font-mono text-xs text-brand">{data[s.id].length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-6xl mx-auto">
          {SECTIONS.map((section, i) => {
            const items = data[section.id];
            return (
              <section key={section.id} id={section.id} className="scroll-mt-14 border-b py-12 md:py-16 last:border-b-0">
                <header className="mb-8 md:mb-10">
                  <p className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-1 text-2xl md:text-3xl font-bold tracking-tight">
                    {section.title}
                    <span className="text-brand">.</span>
                  </h2>
                  <p className="mt-2 text-muted-foreground">{section.description}</p>
                </header>

                {items.length === 1 ? (
                  <ProjectCard item={items[0]} featured priority={i === 0} />
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
                    {items.map((item, j) => (
                      <ProjectCard key={item.id} item={item} priority={i === 0 && j < 3} />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
