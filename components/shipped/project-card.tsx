import { ArrowUpRight, Lock } from "lucide-react";
import { ShippedItem, ShippedLinkKind } from "@/types/shipped";
import { thumbSrc, thumbSrcSet } from "@/lib/thumbs";
import { cn } from "@/lib/utils";

const LINK_LABEL: Record<ShippedLinkKind, string> = {
  website: "Website",
  code: "Code",
  "app-store": "App Store",
  "google-play": "Google Play",
  "chrome-web-store": "Chrome Web Store",
};

function Tag({ children, accent = false }: { children: React.ReactNode; accent?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        accent ? "border-brand/40 text-brand" : "text-muted-foreground"
      )}
    >
      {children}
    </span>
  );
}

export default function ProjectCard({
  item,
  featured = false,
  priority = false,
}: {
  item: ShippedItem;
  featured?: boolean;
  priority?: boolean;
}) {
  const primary = item.links?.find((l) => l.url && !l.soon);
  const caseStudyUrl = item.caseStudy && item.caseStudy !== "soon" ? item.caseStudy : undefined;
  const href = caseStudyUrl ?? primary?.url;
  const external = !caseStudyUrl;
  const linkProps = href
    ? { href, ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : undefined;
  const meta = [item.platforms.join(" · "), item.year].filter(Boolean).join(" · ");

  const image = (
    // Pre-sized static WebP from scripts/thumbs.mjs; the site is a static export, so no next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={thumbSrc("shipped", item.thumbnail)}
      srcSet={thumbSrcSet("shipped", item.thumbnail)}
      sizes={featured ? "(min-width: 640px) 50vw, 136px" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 136px"}
      alt=""
      width={960}
      height={540}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
  const frame = "relative block aspect-video overflow-hidden rounded-md bg-muted ring-1 ring-border";

  return (
    <article
      className={cn(
        "group grid grid-cols-[8.5rem_1fr] gap-x-4 gap-y-2 sm:block",
        featured && "sm:grid sm:grid-cols-2 sm:gap-x-8 sm:items-center"
      )}
    >
      {linkProps ? (
        <a {...linkProps} tabIndex={-1} aria-hidden className={frame}>
          {image}
        </a>
      ) : (
        <div className={frame}>{image}</div>
      )}

      <div className="min-w-0 sm:mt-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{meta}</p>
        <h3 className={cn("mt-1 font-medium leading-snug", featured && "sm:text-2xl sm:font-semibold sm:tracking-tight")}>
          {linkProps ? (
            <a
              {...linkProps}
              className="decoration-brand underline-offset-4 group-hover:underline focus-visible:underline outline-none"
            >
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{item.tagline}</p>
        <p className="mt-2 hidden text-sm text-muted-foreground leading-relaxed sm:block">{item.description}</p>

        {(item.closedSource || item.caseStudy === "soon") && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.caseStudy === "soon" && <Tag accent>Case study soon</Tag>}
            {item.closedSource && (
              <Tag>
                <Lock className="h-2.5 w-2.5" />
                Closed source
              </Tag>
            )}
          </div>
        )}

        {(item.links?.length || caseStudyUrl) && (
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {caseStudyUrl && (
              <a href={caseStudyUrl} className="inline-flex items-center gap-0.5 text-sm text-brand hover:underline underline-offset-4">
                Case study
              </a>
            )}
            {item.links?.map((link) =>
              link.soon || !link.url ? (
                <span key={link.kind} className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  {link.label ?? LINK_LABEL[link.kind]}
                  <span className="font-mono text-[10px] uppercase tracking-wider">soon</span>
                </span>
              ) : (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-sm text-brand hover:underline underline-offset-4"
              >
                {link.label ?? LINK_LABEL[link.kind]}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              )
            )}
          </div>
        )}
      </div>
    </article>
  );
}
