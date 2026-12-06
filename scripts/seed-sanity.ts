/**
 * One-off migration: copies the site's current hard-coded content, images and
 * catalogue PDFs into Sanity.
 *
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token
 *   npx sanity exec scripts/seed-sanity.ts --with-user-token -- --replace
 *
 * Every document has a fixed _id, so the script is safe to re-run. By default it
 * only creates documents that don't exist yet, leaving edits made in the
 * Studio alone. Pass --replace to overwrite them with the content below.
 * Sanity de-duplicates uploaded files, so re-running doesn't create copies.
 *
 * The images and PDFs it uploads were deleted from /public once they were in
 * Sanity. To run it again (e.g. into a fresh dataset), first restore them:
 *
 *   git checkout cae979d -- public/assets public/logos/trusted-partners public/pdfs
 */
import { createReadStream } from "node:fs";
import { access } from "node:fs/promises";
import path from "node:path";
import type { IdentifiedSanityDocumentStub } from "@sanity/client";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2026-12-01" });
const replace = process.argv.includes("--replace");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const assetCache = new Map<string, Promise<string>>();

async function withRetry<T>(label: string, fn: () => Promise<T>, tries = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= tries) throw error;
      console.warn(`  retrying ${label} (${attempt}/${tries - 1})…`);
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

/** Uploads a file from /public once and returns its asset _id. */
function upload(kind: "image" | "file", publicPath: string) {
  const cached = assetCache.get(publicPath);
  if (cached) return cached;

  const promise = (async () => {
    const filePath = path.join(PUBLIC_DIR, publicPath);
    await access(filePath);
    const asset = await withRetry(publicPath, () =>
      client.assets.upload(kind, createReadStream(filePath), {
        filename: path.basename(filePath),
        ...(kind === "file" ? { contentType: "application/pdf" } : {}),
      }),
    );
    console.log(`  uploaded ${publicPath}`);
    return asset._id;
  })();

  assetCache.set(publicPath, promise);
  return promise;
}

async function image(publicPath: string, alt: string) {
  return {
    _type: "imageWithAlt",
    alt,
    asset: { _type: "reference", _ref: await upload("image", publicPath) },
  };
}

async function plainImage(publicPath: string) {
  return {
    _type: "image",
    asset: { _type: "reference", _ref: await upload("image", publicPath) },
  };
}

async function pdf(publicPath: string) {
  return {
    _type: "file",
    asset: { _type: "reference", _ref: await upload("file", publicPath) },
  };
}

const keyed = <T extends object>(items: T[], prefix: string) =>
  items.map((item, i) => ({ _key: `${prefix}${i}`, ...item }));

type Span = string | { bold: string };

/** Portable Text paragraphs. Pass an array of spans for inline bold. */
function richText(...paragraphs: (string | Span[])[]) {
  return paragraphs.map((paragraph, i) => {
    const spans = typeof paragraph === "string" ? [paragraph] : paragraph;
    return {
      _type: "block",
      _key: `p${i}`,
      style: "normal",
      markDefs: [],
      children: spans.map((span, j) => ({
        _type: "span",
        _key: `p${i}s${j}`,
        text: typeof span === "string" ? span : span.bold,
        marks: typeof span === "string" ? [] : ["strong"],
      })),
    };
  });
}

const seo = (title: string, description: string) => ({
  _type: "seo",
  title,
  description,
});

const link = (label: string, href: string) => ({ _type: "link", label, href });

const cta = (heading: string, body: string, button: ReturnType<typeof link>) => ({
  _type: "ctaBand",
  heading,
  body,
  button,
});

const projectId = (slug: string) => `project-${slug}`;

const projectLinks = (items: [slug: string, label?: string][], prefix: string) =>
  items.map(([slug, label], i) => ({
    _type: "projectLink",
    _key: `${prefix}${i}`,
    project: { _type: "reference", _ref: projectId(slug) },
    ...(label ? { label } : {}),
  }));

// ---------------------------------------------------------------------------
// Shared copy
// ---------------------------------------------------------------------------

const WORK_WITH_US_BODY =
  "Cytech World Communication provides the experience, quality, and reliable support needed to bring your event to life. Power your next event with seamless execution and premium event solutions.";

const EXPLORE_PORTFOLIO_BODY =
  "Our portfolio shows the scale, detail, and consistency behind the productions we power. Explore our past projects and see how Cytech World Communication brings major event experiences to life.";

const CAROUSEL = "assets/carousel-images";
const PORTFOLIO = "assets/portfolio-images";
const PARTNERS = "logos/trusted-partners";

// ---------------------------------------------------------------------------
// Documents
// ---------------------------------------------------------------------------

async function projects() {
  const p = async (
    slug: string,
    title: string,
    extra: {
      location?: string;
      image?: [string, string];
      heroImage?: [string, string];
      description?: string;
    } = {},
  ) => ({
    _id: projectId(slug),
    _type: "project",
    title,
    slug: { _type: "slug", current: slug },
    ...(extra.location ? { location: extra.location } : {}),
    ...(extra.image ? { image: await image(...extra.image) } : {}),
    ...(extra.heroImage ? { heroImage: await image(...extra.heroImage) } : {}),
    ...(extra.description ? { description: extra.description } : {}),
  });

  return Promise.all([
    p("the-experience", "The Experience 2008/Till Date", {
      location: "Lagos, Nigeria",
      image: [`${CAROUSEL}/the experience_ copy.png`, "The Experience 2008/Till Date"],
      description:
        "Cytech has delivered full main-stage production — sound, stage and structure, lighting, and screens — for The Experience, Africa's largest gospel concert, since 2008. For the 20th edition, held at Tafawa Balewa Square, Lagos, on December 5, 2025, the build ran from 7 PM straight through to dawn for a crowd of at least 200,000 holding up through a full night of continuous performances across a lineup of Nigerian and international worship artists. Seventeen years running production for one of the continent's largest annual gatherings speaks to the trust and consistency we bring to marathon, large-format live events",
    }),
    p("davido-5ive-tour", "Davido five Tour", {
      location: "ENUGU, AKWA-IBOM, YOLA, ABUJA AND IBADAN",
      image: [`${PORTFOLIO}/davido_portfolio.png`, "Davido Five Tour"],
      heroImage: [`${CAROUSEL}/davido@0.5x.png`, "Davido Five Tour"],
      description:
        "Cytech delivered full-scale production across five stops on the Nigerian leg of Davido's 5ive Alive Tour in 2025 — complete sound, stage, lighting, and screen builds in Enugu, Akwa Ibom, Abuja, and Ibadan, with console support extending to Yola. Spanning stadium venues from Michael Okpara Square to Eagle Square, the team managed rapid multi-city turnarounds while holding production quality steady at every stop. It's a clear showcase of Cytech's capacity to run large-format touring production across multiple markets without compromising on scale or precision.",
    }),
    p("navy-70th-anniversary", "NAVY 70TH ANNIVERSARY", {
      image: [`${PORTFOLIO}/navy_70th.png`, "NAVY 70TH ANNIVERSARY"],
      description:
        "The team delivered full-stack production — sound, stage and structure, lighting, and screens — for the International Fleet Review at Eko Atlantic Waterfront, the centrepiece event of the Nigerian Navy's 70th anniversary celebrations in 2026. Staged for a mixed indoor-outdoor audience that included President Bola Tinubu, naval chiefs, and international delegations alongside a fleet parade of vessels from Nigeria and partner nations, the event demanded state-occasion precision on a compressed build timeline. Cytech delivered the complete production stack on schedule, reinforcing the company's readiness to execute at the highest levels of national ceremony.",
    }),
    p("vodun-days-cotonou-2025", "Vodun Days 2025", {
      location: "COTONOU, BENIN",
      image: [`${CAROUSEL}/vodun days benin.png`, "Vodun Days Benin"],
      description:
        "The team delivered the sound, stage, and lighting build for the beachfront concert stage at Vodun Days 2025 in Ouidah, Benin — the festival's flagship evening showcase for headline acts performing before Beninese and international audiences. The project meant full crossborder logistics, moving equipment and crew from Nigeria to execute an open-air coastal build to international festival standards. It stands as proof of Cytech's capacity to deliver world-class production beyond Nigeria's borders.",
    }),
    p("rema-heis-tour-lagos", "REMA HEIS TOUR 2024", {
      location: "Lagos, Nigeria",
      image: [`${CAROUSEL}/rema_.png`, "Rema"],
      description:
        "Cytech delivered the sound and stage build for Rema's HEIS show at Tafawa Balewa Square, Lagos — one of the most anticipated dates on the Afro-rave star's homecoming run. Playing to a sold-out, capacity crowd, the production called for a stage engineered to match Rema's high-energy live show and a sound rig built to hold up at full volume across the square. The result was a tight, high-impact build that matched the scale of one of Lagos's most in-demand concert dates.",
    }),
    p("chaos-in-the-ring", "Chaos in the Ring", {
      image: [`${PORTFOLIO}/chaos_in_the_ring.png`, "Chaos in the Ring"],
      description:
        "Cytech delivered the ring-side sound and PA system for 'Chaos in the Ring,' Nigeria's first globally televised professional boxing event, staged at Mobolaji Johnson Arena, Lagos, on October 1, 2025 — Nigeria's 65th Independence Day. Broadcast live worldwide on DAZN, the night drew a VIP-heavy crowd including the Lagos State Governor and federal ministers, with performances from Naira Marley and D'banj between bouts. Delivering clear, broadcast-grade audio for a night watched across continents, Our build helped anchor one of the biggest sporting occasions in Nigeria's recent history.",
    }),
    p("unusual-praise", "The Unusual Praise", {
      image: [`${PORTFOLIO}/unusal_praise.png`, "The Unusual Praise"],
      description:
        "For multiple years running, the team has delivered full production — sound, stage and structure, lighting, and screens — for Unusual Praise in Lagos, most recently at the 2025 edition held at Tafawa Balewa Square on December 12. Africa's largest Catholic praise and worship gathering, the all-night event ran from 5 PM through to daybreak, closing with Holy Mass before thousands of worshippers. That recurring partnership reflects the trust built by delivering complete, reliable production for one of Lagos's biggest annual faith gatherings.",
    }),
    p("nsppd-2025", "NSPPD 2025", {
      image: [`${PORTFOLIO}/nsppd.png`, "NSPPD"],
      description:
        "The team delivered sound, stage, and lighting production for the NSPPD Nigeria Prayer Conference in Lagos, one of the largest single-night prayer gatherings the city has seen - famously described online as the night 'Lagos shut down.' Held at Tafawa Balewa Square under Pastor Jerry Eze's Streams of Joy International, the event paired an overflowing openair crowd with live worship ministrations from leading gospel artists. Holding up to that scale of turnout on a single-night build reinforced the team's readiness for Lagos's biggest faithbased gatherings.",
    }),
    p("afrima-awards", "AFRIMA Awards/Village", {
      location: "Lagos, Nigeria",
      image: [
        `${CAROUSEL}/AFRIMA-MUSIC-VILLAGE-CONCERT-23-2048x1365 2.png`,
        "AFRIMA Music Village Concert",
      ],
      description:
        "The team delivered full production — sound, stage and structure, lighting, and screens — for the AFRIMA Music Award and Village Concert, the open-air centrepiece of the 9th All Africa Music Awards week, held in Lagos on January 9, 2026. Organised in partnership with the African Union Commission, the concert brought together fans and performers from across the continent ahead of the main awards night, which broadcasts to over 80 countries. Running a complete four-category build for a pan-African, multi-day production reinforced the team's capacity to deliver at continental scale.",
    }),
    p("tape-2026", "TAPE 2026", {
      location: "Lagos, Nigeria",
      image: [`${CAROUSEL}/TAPE 2026.png`, "TAPE 2026"],
    }),
    p("future-fest-wizkid", "Future Fest: Wizkid", {
      location: "Lagos, Nigeria",
      image: [`${CAROUSEL}/WIZKID 2026.png`, "Wizkid 2026"],
    }),
    p("detty-dec-fest", "Detty December 2025", {
      location: "Lagos, Nigeria",
      image: [`${CAROUSEL}/detty december fest.png`, "Detty December Fest"],
    }),
    p("gtco-food-and-drink-festival", "GTCO Food and Drink Festival"),
    p("lagos-countdown", "Lagos Countdown"),
    p("nigerian-idol", "Nigerian Idol"),
    p("livespot-x-festival-2019-cardi-b", "Livespot X Festival 2019 : CARDI B"),
  ]);
}

async function catalogues() {
  const c = async (
    id: string,
    order: number,
    title: string,
    source: string,
    attachmentName: string,
  ) => ({
    _id: `catalogue-${id}`,
    _type: "catalogue",
    title,
    file: await pdf(`pdfs/${source}`),
    attachmentName,
    order,
  });

  return Promise.all([
    c("sound", 1, "Sound Systems", "CYTECH_SOUND_2026_INVENTORY 2.pdf", "Cytech-Sound-Systems-Catalogue.pdf"),
    c("lighting", 2, "Lighting Equipment & Fixtures", "CYTECH_LIGHT_2026_INVENTORY.pdf", "Cytech-Lighting-Catalogue.pdf"),
    c("structures", 3, "Staging & Structures", "CYTECH_STRUCTURES_2026_INVENTORY.pdf", "Cytech-Structures-Catalogue.pdf"),
    c("stage-scaffolding", 4, "Stage & Scaffolding Equipments", "CYTECH_STAGE_SCAFFOLDING_2026_INVENTORY.pdf", "Cytech-Stage-Scaffolding-Catalogue.pdf"),
  ]);
}

function siteSettings() {
  return {
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "Cytech World Communication",
    defaultSeo: seo(
      "Cytech World Communication | Premium Event Production",
      "Cytech World Communication provides premium event production, equipment rental, distribution, and installation for concerts, festivals, and corporate events across Nigeria since 2003.",
    ),
    keywords: [
      "event production Lagos",
      "event equipment rental Nigeria",
      "stage lighting Lagos",
      "sound systems rental Nigeria",
      "concert production company",
      "Cytech World Communication",
    ],
    foundingYear: "2003",
    phone: "+2348023424402",
    email: "cytechsound@yahoo.com",
    address: {
      display: "23 Col. Asieluwe St, Ifako-Ijaiye, Lagos 101232, Lagos",
      streetAddress: "23 Col. Asieluwe St, Ifako-Ijaiye",
      locality: "Lagos",
      postalCode: "101232",
      countryCode: "NG",
    },
    socialLinks: keyed(
      [
        // The footer's link (updated most recently), without its share-tracking parameters.
        { _type: "socialLink", platform: "instagram", url: "https://www.instagram.com/cytech.world" },
        { _type: "socialLink", platform: "youtube", url: "https://www.youtube.com/c/CytechWorldCommunication" },
      ],
      "social",
    ),
    copyrightHolder: "cytech world communication",
  };
}

async function homePage() {
  const partner = async (file: string, name: string) => ({
    _type: "partner",
    name,
    logo: await plainImage(`${PARTNERS}/${file}`),
  });

  const equipmentItem = (heading: string, description: string) => ({
    _type: "equipmentItem",
    heading,
    description,
  });

  return {
    _id: "homePage",
    _type: "homePage",
    seo: seo(
      "Premium Event Production & Equipment in Lagos, Nigeria",
      "Cytech World Communication creates premium event experiences through world-class production, equipment rental, and reliable technical support. Serving Lagos and Nigeria since 2003.",
    ),
    heroSlides: projectLinks(
      [
        ["the-experience", "The Experience 2008-2026"],
        ["davido-5ive-tour", "Davido 5ive Tour"],
        ["vodun-days-cotonou-2025"],
        ["afrima-awards", "AFRIMA"],
        ["tape-2026"],
        ["future-fest-wizkid"],
        ["rema-heis-tour-lagos"],
        ["detty-dec-fest"],
      ],
      "hero",
    ),
    intro: {
      heading: "Premium Event Solutions",
      // The live button points at /about, which doesn't exist.
      button: link("About us", "/about-us"),
      body: richText(
        "Cytech World Communication creates premium event experiences through world-class production and reliable technical support.",
        "Since 2003, we have built a strong presence in the industry, delivering high-quality event solutions backed by years of hands-on experience in live events.",
      ),
    },
    scaleCard: {
      heading: "Built for Every Scale of Event",
      body: "Cytech World Communication is built to power events with the right expertise, equipment, and execution. From concept to showtime, we create event experiences that feel seamless and professionally delivered!",
      button: link("Portfolio", "/portfolio"),
      gallery: keyed(
        await Promise.all([
          image("assets/cytech.world.jpg", "Event Image"),
          image("assets/cytech.world2.jpeg", "Event Image"),
          image("assets/cytech.world3.jpg", "Event Image"),
          image("assets/cytech.world4.png", "Event Image"),
        ]),
        "gallery",
      ),
    },
    partners: {
      heading: "Trusted Global Partners",
      body: "Behind every great production is the standard of the equipment used. We work with globally recognized brands such as Outline, Claypaky, FOS Technologies, Smoke Factory, MA Lighting grandMA, and others to bring precision, power, and professional-grade performance to every stage we handle.",
      logos: keyed(
        await Promise.all([
          partner("MA_.png", "MA Lighting grandMA"),
          partner("afrorevive.png", "Afrorevive"),
          partner("claypacky logo.png", "Claypaky"),
          partner("fos logo.png", "FOS Technologies"),
          partner("outline logo.png", "Outline"),
          partner("smoke factory_.png", "Smoke Factory"),
          partner("BOLINO.png", "Bolino"),
          partner("LITECLOGO.png", "Litec"),
          partner("BALTIC.png", "Baltic"),
        ]),
        "partner",
      ),
    },
    distribution: {
      heading: "Equipment Distribution & Installation",
      body: "As distributors of professional event equipment, we help clients source, purchase, and install systems from our trusted global partners. Whether you are building a venue, upgrading a church, or setting up a production space, Cytech can guide the process from order to installation.",
      button: link("Services", "/services"),
    },
    equipment: {
      heading: "Premium Equipments",
      body: "Cytech World Communication provides the technical systems, equipment, and production support required to deliver events with structure and control.",
      items: keyed(
        [
          equipmentItem("Backline Equipment", "We provide the essential performance gear needed for artists and musicians, with setups prepared to match the technical requirements of each production."),
          equipmentItem("Line Array Speakers", "Our line array systems are configured to deliver consistent audio coverage, ensuring the sound remains balanced and suitable for production."),
          equipmentItem("Stage Lighting Systems", "Our lighting systems are planned and operated to support visibility, mood, and stage direction throughout the event."),
          equipmentItem("Stage & Truss Structures", "We design and set up strong and professional stage structures built to support every production."),
          equipmentItem("Digital Mixing Consoles", "Our digital consoles give the production team full control over audio levels, routing, and live sound management from setup to showtime."),
          equipmentItem("Stage Effects Equipment", "We provide controlled stage effects that add atmosphere and impact while keeping the production safe, coordinated, and well-timed."),
        ],
        "equipment",
      ),
    },
    cta: cta("Work With us", WORK_WITH_US_BODY, link("Contact us", "/contact-us")),
  };
}

async function aboutPage() {
  return {
    _id: "aboutPage",
    _type: "aboutPage",
    seo: seo(
      "About Us",
      "Founded in 2003, Cytech World Communication has grown into one of the most trusted names in event production, powering major concerts, festivals, and productions across Nigeria.",
    ),
    heading: "The Engine Behind Every Stage",
    intro: richText(
      "Founded in 2003 by Cyril Atie Utomoibor, Cytech World Communication has grown into one of the most trusted names in event production. With decades of hands-on experience, we have built our reputation by supporting productions that demand reliability, technical knowledge, and a team that understands the pressure behind every stage.",
      "Our work is powered by high-grade production equipment sourced from trusted global manufacturers and operated by an experienced technical crew. From screens and lighting to sound, staging, effects, and full production support, every setup is handled with the level of quality required to deliver a smooth and well-built event experience.",
      "Over the years, Cytech has become the name behind many of the events people remember. Our work has powered major productions including:",
    ),
    featuredProjects: projectLinks(
      [
        ["the-experience", "The Experience 2008 till date"],
        ["tape-2026"],
        ["navy-70th-anniversary", "Navy 70th Anniversary"],
        ["davido-5ive-tour", "DAVIDO 5IVE TOUR"],
        ["afrima-awards", "AFRIMA Awards"],
        ["gtco-food-and-drink-festival"],
        ["unusual-praise", "Unusual Praise"],
        ["vodun-days-cotonou-2025", "Vodun Days Cotonou 2025"],
        ["rema-heis-tour-lagos", "REMA HEIS TOUR LAGOS"],
        ["lagos-countdown"],
        ["future-fest-wizkid", "Future Fest : Wizkid"],
        ["detty-dec-fest", "Detty Dec Fest"],
        ["nigerian-idol"],
        ["livespot-x-festival-2019-cardi-b"],
      ],
      "featured",
    ),
    closingText:
      "And several major government, cultural, faith-based, and entertainment productions, our work continues to stand where the biggest moments happen.",
    brandEcosystem: {
      heading: "Our Brand Ecosystem",
      body: richText(
        "We continue to expand beyond event production through brands built to serve the future of entertainment.",
        [
          "Introducing, ",
          { bold: "Afrorevive" },
          " operates as a subsidiary of Cytech, focused on concert screen rentals and event ticketing, creator tools, vendor access, and digital event management.",
        ],
      ),
      logo: await image(`${PARTNERS}/afrorevive.png`, "Afrorevive"),
    },
    cta: cta("Explore our Portfolio", EXPLORE_PORTFOLIO_BODY, link("Portfolio", "/portfolio")),
  };
}

function servicesPage() {
  return {
    _id: "servicesPage",
    _type: "servicesPage",
    seo: seo(
      "Services",
      "From equipment distribution and installation to full production execution and live event operation — explore the technical systems and support Cytech World Communication brings to every event.",
    ),
    heading: "premium production",
    intro:
      "Cytech World Communication provides the technical systems, equipment, and production support required to deliver events with structure and control. Our work covers the planning, setup, operation, and delivery of live productions, ensuring every project is built around the right technical approach.",
    distribution: {
      heading: "Equipment Distribution & Installation",
      body: richText(
        "As distributors of professional event equipment, we help clients source, purchase, and install systems from our trusted global partners. Whether you are building a venue, upgrading a church, or setting up a production space, Cytech can guide the entire process from order to installation.",
        "Our team handles installation, system integration, testing, and technical setup to ensure every component performs reliably and efficiently. From event centres and clubs to churches, studios, and corporate spaces, we deliver solutions built for your environment.",
      ),
      // The live button uses the relative link "contact-us".
      button: link("Contact Us", "/contact-us"),
    },
    offerings: {
      heading: "What We Offer",
      items: [
        "Technical Production Support",
        "Equipment Rental",
        "Equipment Distribution & Installation",
        "Full Production Execution",
        "Production Planning",
        "Live Event Operation",
        "Training & Technical Development",
      ],
    },
    catalogue: {
      heading: "warehouse catalogue",
      body: "Fill in your details to access our full equipment catalogue. This helps us understand what you are looking for and recommend the right production support where needed.",
    },
    cta: cta("Work With Us", WORK_WITH_US_BODY, link("Contact Us", "/contact-us")),
  };
}

async function portfolioPage() {
  return {
    _id: "portfolioPage",
    _type: "portfolioPage",
    seo: seo(
      "Portfolio",
      "Explore selected productions powered by Cytech World Communication, from major stages to high-scale event experiences. Each project reflects the equipment, team, and technical execution behind our work.",
    ),
    hero: {
      heading: "Behind the stage",
      body: "Explore selected productions powered by Cytech World Communication, from major stages to high-scale event experiences. Each project reflects the equipment, team, and technical execution behind our work.",
      // Currently a CSS background with no alt text.
      image: await image("assets/cytech.world2.jpeg", "Live event stage production by Cytech World Communication"),
    },
    projects: [
      "davido-5ive-tour",
      "navy-70th-anniversary",
      "vodun-days-cotonou-2025",
      "rema-heis-tour-lagos",
      "chaos-in-the-ring",
      "the-experience",
      "unusual-praise",
      "nsppd-2025",
      "afrima-awards",
    ].map((slug, i) => ({
      _type: "reference",
      _key: `portfolio${i}`,
      _ref: projectId(slug),
    })),
    catalogueCta: {
      heading: "Explore Our Warehouse Catalogue",
      body: "Looking for specific production equipment? Access our full warehouse catalogue to view available sound, lighting, staging, screen, effects, and technical production equipment for your next event.",
      button: link("Access Catalogue", "/services"),
    },
    cta: cta("Work With Us", WORK_WITH_US_BODY, link("Contact Us", "/contact-us")),
  };
}

function contactPage() {
  return {
    _id: "contactPage",
    _type: "contactPage",
    seo: seo(
      "Contact Us",
      "Share your event details with Cytech World Communication and our team will review your requirements, recommend the right technical approach, and guide you through the next steps.",
    ),
    heading: "Work With Us",
    intro:
      "Every strong production starts with the right conversation. Share your event details with us, and our team will review your requirements, recommend the right technical approach, and guide you through the next steps.",
    form: {
      heading: "Let's Build Your Next Production",
      body: "Use the form below to send us your brief. Whether you already know what you need or you are still figuring it out, we will help shape the right setup for your production.",
    },
    cta: cta("Explore Our Portfolio", EXPLORE_PORTFOLIO_BODY, link("Portfolio", "/portfolio")),
  };
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

async function main() {
  const { projectId: pid, dataset } = client.config();
  console.log(`Seeding ${pid}/${dataset} (${replace ? "replace" : "create if missing"})`);

  console.log("Uploading assets and building documents…");
  const documents: IdentifiedSanityDocumentStub[] = [
    ...(await projects()),
    ...(await catalogues()),
    siteSettings(),
    await homePage(),
    await aboutPage(),
    servicesPage(),
    await portfolioPage(),
    contactPage(),
  ];

  const transaction = client.transaction();
  for (const doc of documents) {
    if (replace) transaction.createOrReplace(doc);
    else transaction.createIfNotExists(doc);
  }
  await withRetry("transaction", () => transaction.commit());

  console.log(`Done: ${documents.length} documents, ${assetCache.size} files.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
