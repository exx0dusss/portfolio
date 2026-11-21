import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageShell, Prose, Section, SectionGroup, SectionLabel } from "@/components/page";
import { TechLink } from "@/components/tech-link";
import { hasLocale } from "@/i18n";

import {
  ComparisonTable,
  DesignNote,
  FeatureGrid,
  GalleryCover,
  LockedNote,
  NextProjectLink,
  OpenGalleryButton,
  ProjectBanner,
  ProjectCover,
  ProjectHero,
  projectMetadata,
  ProjectStructuredData,
  projectTheme,
  ProjectTabs,
} from "../_components";
import { ShotGallery } from "../_components/gallery";
import {
  SALON_ACCENTS,
  SALON_BANNER,
  SALON_COMPARE,
  SALON_COVER,
  SALON_GALLERY_PATH,
  SALON_MORE_SHOT,
  SALON_PREVIEW,
  SALON_SHOTS,
  SALON_SLIDES,
  SALON_TABS,
} from "./_components/pages";
import { BeforeAfter } from "./_components/before-after";

const SEO = {
  slug: "salonsvitlo",
  title: "SalonSvitlo",
  description:
    "A full-stack e-commerce product for a lighting business with 20+ years in the trade: a storefront with about 23,000 products, guest checkout and order tracking, plus a closed back office.",
};

export const metadata: Metadata = projectMetadata(SEO);

export default async function SalonSvitloPage({ params }: { params: Promise<{ lang: string }> }) {
  // every language serves the page; its text is English (lang="en" on the shell)
  if (!hasLocale((await params).lang)) notFound();
  return (
    <>
      <ProjectBanner {...SALON_BANNER} />
      <PageShell lang="en" {...projectTheme(SALON_ACCENTS)}>
        <ProjectStructuredData {...SEO} />
        <ProjectHero
          name="SalonSvitlo"
          favicon="/projects/salonsvitlo/favicon.png"
          faviconFilled
          tagline="A full-stack e-commerce product for a lighting business with 20+ years in the trade — its storefront, landing and Telegram bot."
          meta={[
            { key: "Year", value: "2024 — present", sub: "this platform since March 2026" },
            { key: "Role", value: "Full-stack developer", sub: "storefront, API & back office" },
            { key: "Type", value: "E-commerce platform", sub: "storefront and closed back office" },
            {
              key: "Status",
              value: "Live",
              sub: "launched November 2026",
            },
          ]}
          difficulty={{ level: 5, label: "Very hard" }}
          openness={{ tone: "client", label: "Client work · private" }}
          stack={[
            "tanstack-start",
            "react",
            "tailwind",
            "nestjs",
            "drizzle",
            "postgresql",
            "redis",
            "bullmq",
            "better-auth",
            "docker",
            "github",
            "sentry",
          ]}
          extraActions={<OpenGalleryButton count={SALON_SLIDES.length} />}
        />
        <ProjectTabs tabs={SALON_TABS} current="/projects/salonsvitlo" />

        <Section>
          <ProjectCover>
            <GalleryCover
              cover={{
                placeholder: SALON_COVER.title,
                src: SALON_COVER.src,
                alt: SALON_COVER.alt,
              }}
            />
          </ProjectCover>
        </Section>

        <Section id="overview">
          <SectionLabel>Overview</SectionLabel>
          <Prose>
            <p className="max-w-tagline">
              SalonSvitlo is a lighting business in Dnipro with more than twenty years in the trade.
              I’m building its new commerce platform: the public storefront, a landing page and a
              Telegram bot around it, and the back office that runs the shop.
            </p>
            <p style={{ marginTop: 18 }}>
              The storefront is the part I can show. It sells about{" "}
              <strong>23,000 lamps, chandeliers and fittings from 37 brands</strong>, in Ukrainian
              and English, with delivery by Nova Poshta and Ukrposhta, payment by card, Apple Pay,
              Google Pay, Monobank or instalments, and pickup from the showroom.
            </p>
            <p>
              It went live on salonsvitlo.com.ua in November 2026, replacing the shop’s Horoshop
              store. The screenshots on this page are the live store, shot as a guest a few days
              after launch.
            </p>
          </Prose>
        </Section>

        <Section id="features">
          <SectionLabel>What’s in the storefront</SectionLabel>
          <FeatureGrid
            features={[
              {
                fn: "Catalogue",
                title: "Filters built from the data",
                description:
                  "Every category filters by the attributes its products really have — colour, socket, power, size — and the counts follow each pick.",
              },
              {
                fn: "Search",
                title: "Suggestions as you type",
                description:
                  "Category chips, popular queries and product matches appear while typing, backed by Meilisearch.",
              },
              {
                fn: "Product",
                title: "Prices that explain themselves",
                description:
                  "A discount ladder by order total, free delivery from ₴2,000, stock with a dispatch date, and a calculator that says how many fixtures a room needs.",
              },
              {
                fn: "Cart",
                title: "A cart that nudges",
                description:
                  "A bar toward free delivery and the next discount step, and bulbs matched to each fixture’s sockets.",
              },
              {
                fn: "Checkout",
                title: "No account needed",
                description:
                  "Guest checkout in three steps: contacts, delivery by Nova Poshta, Ukrposhta, courier, locker or the showroom, then payment.",
              },
              {
                fn: "Account",
                title: "Orders you can follow",
                description:
                  "A status timeline with Nova Poshta tracking, returns within 14 days, saved addresses, a wishlist and a loyalty discount tier.",
              },
              {
                fn: "Content",
                title: "Guides and a style quiz",
                description:
                  "Buying guides by room and fixture type, and a short quiz that suggests a style.",
              },
              {
                fn: "Phones",
                title: "The same flows on a phone",
                description:
                  "A bottom tab bar, filter and cart sheets and a sticky buy bar, so nothing on desktop is missing on a phone.",
              },
            ]}
          />
        </Section>

        <Section id="gallery">
          <SectionLabel>Gallery</SectionLabel>
          <ShotGallery
            groups={[{ shots: SALON_PREVIEW }]}
            slides={SALON_SLIDES}
            more={{
              href: SALON_GALLERY_PATH,
              count: SALON_SHOTS.length - SALON_PREVIEW.length,
              shot: SALON_MORE_SHOT,
            }}
          />
        </Section>

        <Section id="before-after">
          <SectionLabel>Before and after</SectionLabel>
          <Prose>
            <p>
              The day before the switch I crawled the old store end to end: 23,543 URLs indexed, 906
              screenshots of every page type and state, and every page that isn’t a product timed in
              a fresh browser, on desktop and on a phone. A day later I ran the same scripts against
              the new storefront on the same domain.
            </p>
            <p>
              Google’s real-user data had the old store <strong>failing Core Web Vitals</strong> on
              both. On phones a tap took 227 ms to answer (INP; good is under 200 ms), and on
              desktop the page jumped while it loaded (CLS 0.19; good is under 0.1). Its HTML was
              never cached, catalogue listings took up to 5.2 s to start answering, and a first
              visit to a catalogue or product page loaded its HTML twice, behind a check that cost
              2–5 s.
            </p>
          </Prose>
          <BeforeAfter pairs={SALON_COMPARE} />

          <h3 className="mt-10 mb-3 text-16 font-medium text-fg">Where shoppers feel it</h3>
          <ComparisonTable
            columns={[
              "Click until the result is on screen",
              "Horoshop",
              "New storefront",
              "Change",
            ]}
            rows={[
              ["First visit to a category", "5.3 s", "0.8 s", "7× faster"],
              ["First visit to a product", "2.9 s", "0.5 s", "6× faster"],
              ["Filter “in stock”, desktop", "2.71 s", "0.29 s", "9× faster"],
              ["Search suggestions, desktop", "3.79 s", "0.91 s", "4× faster"],
              ["Cart quantity +1, desktop", "2.11 s", "0.08 s", "27× faster"],
              ["“Buy” input delay, phone", "296 ms", "144 ms", "halved"],
              ["Open checkout, desktop", "1.5 s", "2.5 s", "slower"],
            ]}
          />

          <h3 className="mt-8 mb-3 text-16 font-medium text-fg">Desktop, cold load</h3>
          <ComparisonTable
            columns={["Median, same 186 pages", "Horoshop", "New storefront", "Change"]}
            rows={[
              ["Server response (TTFB)", "0.81 s", "0.45 s", "−44%"],
              ["Largest paint (LCP)", "1.05 s", "0.76 s", "−28%"],
              ["Fully loaded", "1.76 s", "1.00 s", "−43%"],
              ["First-party weight", "1.2 MB", "1.0 MB", "−17%"],
              ["Layout shift (CLS)", "0.19", "0.00", "gone"],
              ["Category listings, TTFB", "1.39 s", "0.61 s", "−56%"],
              ["Slowest page, TTFB", "5.2 s", "3.5 s", "−32%"],
            ]}
          />
          <h3 className="mt-8 mb-3 text-16 font-medium text-fg">Phone, cold load</h3>
          <ComparisonTable
            columns={["Median, same 186 pages", "Horoshop", "New storefront", "Change"]}
            rows={[
              ["Server response (TTFB)", "0.70 s", "0.46 s", "−34%"],
              ["Largest paint (LCP)", "1.04 s", "0.72 s", "−31%"],
              ["Fully loaded", "1.57 s", "1.01 s", "−36%"],
              ["First-party weight", "715 KB", "950 KB", "+33%"],
              ["First-party requests", "48", "148", "3×"],
              ["Category listings, TTFB", "1.38 s", "0.46 s", "−67%"],
              ["Slowest page, TTFB", "4.3 s", "6.2 s", "+46%"],
            ]}
          />
          <h3 className="mt-8 mb-3 text-16 font-medium text-fg">Lighthouse</h3>
          <ComparisonTable
            columns={["Performance score", "Horoshop", "New storefront", "Change"]}
            rows={[
              ["Category “Chandeliers”, phone", "57", "81", "+24"],
              ["Catalogue, phone", "62", "98", "+36"],
              ["Product, phone", "62", "73", "+11"],
              ["Home, phone", "95", "76", "−19"],
              ["Category “Chandeliers”, desktop", "66", "72", "+6"],
              ["Product, desktop", "91", "75", "−16"],
              ["Accessibility, every page", "89–96", "99–100", "better"],
              ["SEO, every page", "92", "100", "better"],
            ]}
          />
          <Prose className="mt-6">
            <p>
              Both stores were measured with the same scripts on one Mac in Europe, a day apart,
              each page in a fresh browser with no cache and no cookies. Interactions used the same
              two products on both sites, three times each. During the cold loads and interactions
              the new store’s analytics were blocked, to keep launch-day statistics clean, so the
              tables compare first-party bytes; the old store also loaded 0.8 MB of trackers on
              every page. Lighthouse ran with trackers on for both.
            </p>
            <p>
              Not everything got better. The old store served phones a separate, stripped-down
              template, so a phone now downloads a third more and makes three times as many
              requests, and still finishes sooner because the server answers faster. Start-up
              JavaScript is the real cost: on desktop product pages and listings Lighthouse’s
              blocking time went from 0 to 430–660 ms, mostly hydration of the listing panels, the
              product gallery and the router, which is why some desktop scores fell. Checkout also
              opens slower, because it makes several server calls in a row. Google’s real-user data
              for the new store arrives after its 28-day window, around mid-December.
            </p>
          </Prose>
        </Section>

        <SectionGroup label="Engineering">
          <Section id="how-it-was-built">
            <SectionLabel>How it was built</SectionLabel>
            <Prose>
              <p>
                The platform is one monorepo: the storefront, the API, the back office and the
                landing page share their contracts, design tokens and one CI pipeline. Its history
                starts on 25 March 2026, and in the months since it has grown to around{" "}
                <strong>11,900 commits</strong>, 274 database migrations and over a hundred written
                design decisions.
              </p>
              <p>
                The storefront is a <TechLink id="tanstack-start" /> app on <TechLink id="react" />{" "}
                and <TechLink id="tailwind" />. It talks to a <TechLink id="nestjs" /> API with{" "}
                <TechLink id="drizzle" /> on <TechLink id="postgresql" />, queues on{" "}
                <TechLink id="bullmq" /> and <TechLink id="redis" />, and{" "}
                <TechLink id="better-auth" /> for accounts. Search runs on Meilisearch. Product
                photos are cut to AVIF and WebP on demand, so a page downloads the width it needs
                and not the original.
              </p>
              <p>
                Releases are <TechLink id="docker" /> images built in <TechLink id="github" />{" "}
                Actions, with <TechLink id="sentry" /> watching both ends.
              </p>
            </Prose>
          </Section>

          <Section id="hard-parts">
            <SectionLabel>The hard parts</SectionLabel>
            <Prose>
              <p>
                <strong>A catalogue nobody typed in.</strong> About 23,000 products arrive from many
                sources, each with its own names, attributes and photos. Most of the work is turning
                that into one catalogue before a filter or a search result can mean anything.
              </p>
              <p>
                <strong>Filters that stay honest.</strong> Counts have to follow what the shopper
                has picked but not yet applied, across attributes of very different shapes. It’s the
                kind of feature that looks finished long before it is.
              </p>
              <p>
                <strong>Pricing in layers.</strong> Several kinds of discount can apply to one
                order. They have to combine in a predictable way, and the page has to show the
                shopper why the price is what it is.
              </p>
              <p>
                <strong>Five repositories into one.</strong> Merging the storefront, API, back
                office and shared packages kept every commit’s history, and left one set of
                dependencies and one pipeline where there had been five.
              </p>
            </Prose>
          </Section>

          <Section id="back-office">
            <SectionLabel>The back office</SectionLabel>
            <Prose>
              <p>
                Behind the storefront a staff CRM runs the shop. It belongs to the client, so it has
                no screenshots here and no internals. What I can say is its size: it covers about a
                dozen areas — catalogue curation, orders and fulfilment, stock and suppliers,
                customers and their conversations, marketing, finance documents, reports and staff
                access — on close to <strong>90 backend modules</strong> that it shares with the
                storefront.
              </p>
            </Prose>
            <LockedNote title="Closed system">
              The hard parts were keeping one catalogue consistent from many sources, imports that
              run for a long time and still let a person review them, and a permission model fine
              enough for a small team.
            </LockedNote>
          </Section>
        </SectionGroup>

        <Section id="design">
          <SectionLabel>Design</SectionLabel>
          <DesignNote
            callout="This page wears SalonSvitlo’s own colours."
            swatches={[
              { name: "Mustard", hex: "#e9c60b" },
              { name: "Pale mustard", hex: "#f8ecaa" },
              { name: "Warm grey", hex: "#ebeae8" },
              { name: "Graphite", hex: "#2b2825" },
            ]}
          >
            <p>
              The gradient behind the title is the storefront’s mustard, the colour of its logo and
              its buy button, glowing over the page’s warm grey. In the dark theme it deepens and
              the grey gives way to the graphite of the storefront’s header.
            </p>
            <p>
              Links and the difficulty meter use a darker mustard so that they stay readable on
              white, the same shade the storefront keeps for text on its light surfaces.
            </p>
          </DesignNote>
        </Section>

        <NextProjectLink name="ExdDownloadApp" href="/projects/exd-download-app" />
      </PageShell>
    </>
  );
}
