// Generates the static Visurus site into ../site. Run: node src/build.mjs
// Shared header/footer/SEO live here so every page stays consistent. Output is plain HTML; no build step on Vercel.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const DOMAIN = 'https://visurus.space';
const CALENDLY = 'https://calendly.com/aymankal';
const EMAIL = 'ayman@vanguardservicesvc.com';
const FORM = 'https://formsubmit.co/0cb615192f1e472518f5b246fa9450be';
const LINKEDIN = 'https://www.linkedin.com/in/aymanwkhalil';
const YEAR = 2026;

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="14" fill="#c8f25a"/><path d="M14 18h9.5L32 41.5 40.5 18H50L36.6 50h-9.2z" fill="#0a1c36"/><circle cx="32" cy="14" r="4" fill="#0a1c36"/></svg>`;

const NAV = [
  ['/accelerator', 'Accelerator'],
  ['/network', 'Network'],
  ['/fund', 'Fund'],
  ['/investors', 'Investors'],
  ['/partners', 'Partners'],
  ['/about', 'About'],
];

const DISCLAIMER = 'Nothing on this website constitutes an offer to sell or a solicitation of an offer to buy any security. Any offering will be made only to eligible investors through definitive documentation.';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ORG = {
  '@type': 'Organization',
  '@id': `${DOMAIN}/#org`,
  name: 'Visurus',
  alternateName: 'Vanguard Ventures',
  url: `${DOMAIN}/`,
  logo: `${DOMAIN}/assets/apple-touch-icon.png`,
  description: 'Operator-led venture platform: a curated founder network, an eight-week go-to-market accelerator, and a micro-fund in formation.',
  foundingDate: '2026',
  founder: { '@type': 'Person', name: 'Ayman W. Khalil', sameAs: LINKEDIN },
  parentOrganization: { '@type': 'Organization', name: 'Vanguard Services S.A.L.', url: 'https://vanguard-services.co/' },
  address: { '@type': 'PostalAddress', addressLocality: 'Beirut', addressCountry: 'LB' },
  email: EMAIL,
  sameAs: [LINKEDIN, 'https://www.lvlup.vc/portfolio-company-database/visurus'],
};

function page({ path, title, description, body, extraLd = [], noindex = false, crumb }) {
  const url = path === '/' ? `${DOMAIN}/` : `${DOMAIN}${path}`;
  const graph = [ORG, ...extraLd];
  if (crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    });
  }
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#0a1c36">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<meta property="og:site_name" content="Visurus">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${DOMAIN}/assets/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${DOMAIN}/assets/og-image.jpg">
<link rel="stylesheet" href="/style.css">
<script defer src="/script.js"></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap nav-wrap">
    <a class="brand" href="/" aria-label="Visurus home">${MARK}<span>VISURUS</span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Main">${nav}<a class="button accent" href="/apply"${path === '/apply' ? ' aria-current="page"' : ''}>Apply</a></nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer>
  <div class="wrap">
    <div class="footer-top">
      <div>
        <a class="brand" href="/" aria-label="Visurus home">${MARK}<span>VISURUS</span></a>
        <p style="margin-top:16px">Operator-led venture platform. We prove go-to-market traction before we invest.</p>
        <p>Formerly Vanguard Ventures. Backed by Vanguard Services S.A.L.</p>
      </div>
      <div class="footer-links">
        <a href="/accelerator">Accelerator</a><a href="/network">Founder network</a><a href="/fund">Fund</a><a href="/investors">For investors</a>
      </div>
      <div class="footer-links">
        <a href="/partners">Partners &amp; programs</a><a href="/about">About &amp; team</a><a href="/apply">Apply</a><a href="/contact">Contact</a><a href="${LINKEDIN}" rel="noopener">LinkedIn</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${YEAR} Visurus</span><span>Beirut · MENA · North America</span><a href="/privacy">Privacy</a>
    </div>
    <p class="disclaimer">${DISCLAIMER}</p>
  </div>
</footer>
</body>
</html>
`;
}

const ctaBand = (h, p, primary = ['/apply', 'Apply to the accelerator']) => `
<section class="section dark">
  <div class="wrap">
    <h2>${h}</h2>
    <p class="lead">${p}</p>
    <div class="actions"><a class="button accent" href="${primary[0]}">${primary[1]}</a><a class="button ghost" href="${CALENDLY}">Book a call</a></div>
  </div>
</section>`;

const caseStudy = `
<section class="section">
  <div class="wrap case reveal">
    <div class="big">26+<small>qualified meetings in month one, against a target of 14</small></div>
    <div>
      <p class="eyebrow">Vanguard Services S.A.L. client work</p>
      <h2>The engine behind Visurus</h2>
      <p>An HR software company needed meetings with senior decision-makers. Vanguard Services worked alongside its sales team to select target accounts and tailor outreach to each prospect’s business priorities. The team delivered 26+ qualified meetings in the first month against a target of 14.</p>
      <p>That same sales operation runs the Visurus accelerator. Founders don’t get advice about outbound. They get a working outbound motion and the numbers it produces.</p>
    </div>
  </div>
</section>`;

const pages = [];

/* ---------- Home ---------- */
const homeFaq = [
  ['Who is Visurus for?', 'Pre-seed and seed B2B founders in AI, SaaS, FinTech, and technology-enabled services, building for customers in MENA or North America. We also work with VC firms and family offices that want accelerator-tested deal flow.'],
  ['How is Visurus different from a typical accelerator?', 'Visurus is run by operators. The accelerator is built on Vanguard Services S.A.L.’s sales and customer support teams, so founders leave with a live pipeline and real conversion data instead of a deck full of assumptions.'],
  ['Does acceptance mean Visurus will invest?', 'No. Acceptance into the network or the accelerator doesn’t imply an investment commitment. Any investment is considered separately, on its own terms.'],
  ['What should I share in my first application?', 'A short company description, your website or deck link, your stage and target market, current traction, and the support you need. Keep the first submission non-confidential.'],
  ['What happened to Vanguard Ventures?', 'Vanguard Ventures is now Visurus. The team, partners, and relationship with Vanguard Services S.A.L. are unchanged.'],
];
pages.push({
  file: 'index.html', path: '/',
  title: 'Visurus | Operator-led venture platform',
  description: 'Visurus backs pre-seed and seed B2B founders after proving traction in an eight-week go-to-market accelerator run by real sales operators.',
  extraLd: [{ '@type': 'FAQPage', mainEntity: homeFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">Operator-led venture platform · Beirut</p>
    <h1>We prove traction before we invest.</h1>
    <p class="lead">Visurus combines a curated founder network, an eight-week go-to-market accelerator, and a micro-fund in formation. We judge founders on real sales performance, not pitch performance.</p>
    <div class="actions"><a class="button accent" href="/apply">Apply to the accelerator</a><a class="button ghost" href="/investors">For investors</a></div>
    <div class="stats">
      <div><strong>8 weeks</strong><span>Go-to-market sprint, run by working sales teams</span></div>
      <div><strong>2,500+</strong><span>VC firms, family offices, and investors in our network</span></div>
      <div><strong>50+</strong><span>Partner organizations</span></div>
    </div>
    <p class="formerly">Formerly Vanguard Ventures.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">How it works</p>
      <h2>From first conversation to investment decision</h2>
      <p class="lead">Each stage produces evidence. Capital follows the evidence.</p>
    </div>
    <ol class="steps grid grid-3 light">
      <li class="card reveal"><h3>Join the network</h3><p>Apply and get reviewed on team, problem, stage, and market. Accepted founders join a curated network of operators, investors, and peers.</p></li>
      <li class="card reveal"><h3>Run the 8-week GTM sprint</h3><p>Build your ideal customer profile, launch outbound with Vanguard Services’ sales teams, and track meetings, pipeline, and conversion week by week.</p></li>
      <li class="card reveal"><h3>Qualify for investment</h3><p>Founders with proven traction move to investment review and introductions to the investors in our network whose thesis fits.</p></li>
    </ol>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap reveal">
    <div class="section-head"><p class="eyebrow">Who we back</p><h2>What we look for</h2><p>Early-stage teams solving a clear customer problem, with evidence of demand and a credible plan to grow.</p></div>
    <dl class="facts">
      <div><dt>Stage</dt><dd>Pre-seed and seed</dd></div>
      <div><dt>Sectors</dt><dd>B2B AI, SaaS, FinTech, and technology-enabled services</dd></div>
      <div><dt>Markets</dt><dd>MENA and North America, with a cross-border view</dd></div>
    </dl>
  </div>
</section>

${caseStudy}

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Inside Vanguard Services</p><h2>Meet the operating engine</h2><p>A two-minute overview of Vanguard Services S.A.L.’s outsourcing, sales, and market expansion work.</p></div>
    <video class="video" controls playsinline preload="none" width="1024" height="576" poster="/assets/video/vanguard-services-overview.webp"><source src="/assets/video/vanguard-services-overview.mp4" type="video/mp4"><a href="/assets/video/vanguard-services-overview.mp4">Download the Vanguard Services overview video</a></video>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    <div class="section-head"><p class="eyebrow">The platform</p><h2>Three parts, one standard of evidence</h2></div>
    <div class="grid grid-3">
      <article class="card reveal"><h3>Founder network</h3><p>A curated community of B2B founders, operators, and investors across MENA and North America.</p><a href="/network">Explore the network</a></article>
      <article class="card reveal"><h3>GTM accelerator</h3><p>Eight weeks that turn a product into a repeatable sales motion: pitch, pilots, pipeline, and investor readiness.</p><a href="/accelerator">See the program</a></article>
      <article class="card reveal"><h3>Micro-fund <span class="tag" style="margin:0 0 0 6px;color:#c8f25a">In formation</span></h3><p>A proposed vehicle to back founders who prove traction in the accelerator.</p><a href="/fund">Learn more</a></article>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Ecosystem</p><h2>Relationships across venture</h2></div>
    <div class="grid grid-3">
      <article class="card reveal"><h3>LvlUp Ventures</h3><p>Visurus is a program company of LvlUp Labs and a member of the LvlUp Innovation Alliance. Ayman W. Khalil is a Venture Capitalist in Residence at LvlUp Ventures.</p></article>
      <article class="card reveal"><h3>Boardy</h3><p>Ayman W. Khalil serves as a Deal Partner and Advisory Board Member at Boardy.</p></article>
      <article class="card reveal"><h3>Frontier Alliance</h3><p>An independent network for founders, investors, and operators, founded by Ayman W. Khalil.</p></article>
    </div>
    <p style="margin-top:24px"><a href="/partners">View all partners and programs</a></p>
  </div>
</section>

<section class="section faq" style="padding-top:0">
  <div class="wrap">
    <h2>Frequently asked questions</h2>
    ${homeFaq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n    ')}
  </div>
</section>
${ctaBand('Tell us what you’re building.', 'Applications are reviewed on a rolling basis. Keep your first submission non-confidential.')}`,
});

/* ---------- Accelerator ---------- */
const weeks = [
  ['Week 1', 'Customer and offer', 'Define your ideal customer profile, buyer personas, and the problem you solve for them, then sharpen the offer.'],
  ['Week 2', 'Messaging and lists', 'Write positioning and outreach messaging. Build target account and contact lists against your customer profile.'],
  ['Week 3', 'Outbound launch', 'Launch outbound with Vanguard Services’ SDR team across email, LinkedIn, and calls. Set baseline metrics.'],
  ['Week 4', 'Pipeline review', 'Review replies, meetings, and objections. Adjust targeting and messaging from live data.'],
  ['Week 5', 'Customer pilots', 'Define pilot success criteria with early customers and run them in the target workflow.'],
  ['Week 6', 'Demo and close', 'Coaching on discovery calls, demos, and closing. Turn pilots into paid commitments where the evidence supports it.'],
  ['Week 7', 'Metrics and story', 'Consolidate traction into a clear, defensible story. Revise the pitch deck around real customer evidence.'],
  ['Week 8', 'Investor readiness', 'Final review. Founders with proven traction move to investment review and investor introductions where there is a fit.'],
];
pages.push({
  file: 'accelerator.html', path: '/accelerator', crumb: 'Accelerator',
  title: '8-week GTM accelerator | Visurus',
  description: 'An eight-week go-to-market accelerator for pre-seed and seed B2B founders, run with Vanguard Services’ working sales teams.',
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">Pre-seed and seed B2B founders</p>
    <h1>The eight-week go-to-market accelerator</h1>
    <p class="lead">Prepare your pitch, ship a first usable product, and test it with real customers. Leave with a live pipeline and the numbers to back your raise.</p>
    <div class="actions"><a class="button accent" href="/apply">Apply now</a><a class="button ghost" href="${CALENDLY}">Book a call</a></div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Program</p><h2>Week by week</h2><p class="lead">Each week ends with a measurable output. We review progress against it together.</p></div>
    <ol class="weeks">
      ${weeks.map(([w, h, p]) => `<li class="reveal"><b>${w}</b><h3>${h}</h3><p>${p}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Modules</p><h2>What you get</h2></div>
    <div class="grid grid-3">
      <article class="card reveal"><h3>Pitch deck readiness</h3><p>Sharpen the story around the buyer, problem, product, traction, and fundraising ask. Identify claims that need stronger evidence.</p><p class="deliverable"><strong>Deliverable:</strong> an annotated deck and a prioritized revision plan.</p></article>
      <article class="card reveal"><h3>MVP creation</h3><p>Define the customer workflow and build a first usable version around the assumptions you need to test.</p><p class="deliverable"><strong>Deliverable:</strong> a working MVP with defined scope, acceptance criteria, and a handoff summary.</p></article>
      <article class="card reveal"><h3>Customer piloting</h3><p>Define the pilot customer profile and success criteria. Gather feedback and review how the product performs in the target workflow.</p><p class="deliverable"><strong>Deliverable:</strong> a pilot plan and results summary with decisions for the next iteration.</p></article>
      <article class="card reveal"><h3>Outbound engine</h3><p>Target account selection, messaging, and outbound run by Vanguard Services’ SDR team, the same operation that delivered 26+ qualified meetings in a client’s first month.</p><p class="deliverable"><strong>Deliverable:</strong> a live pipeline with weekly meeting and conversion data.</p></article>
      <article class="card reveal"><h3>Revenue operations</h3><p>CRM structure, lead management, and reporting so your pipeline stays visible after the program ends.</p><p class="deliverable"><strong>Deliverable:</strong> a working CRM setup and a weekly metrics view.</p></article>
      <article class="card reveal"><h3>Investor readiness</h3><p>Founders with proven traction move to investment review and introductions to investors in our 2,500+ network whose thesis fits.</p><p class="deliverable"><strong>Deliverable:</strong> an investor-ready traction narrative.</p></article>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="wrap grid grid-2">
    <div class="card reveal">
      <h2 style="font-size:1.6rem">Who should apply</h2>
      <ul>
        <li>Pre-seed or seed B2B company with a product or working prototype</li>
        <li>AI, SaaS, FinTech, or technology-enabled services</li>
        <li>Selling into MENA or North America</li>
        <li>A founder able to commit time to weekly sales reviews</li>
      </ul>
    </div>
    <div class="card reveal">
      <h2 style="font-size:1.6rem">Terms</h2>
      <p>Cohort dates, program fees, and terms are shared during the review call.</p>
      <p class="notice">Acceptance into the accelerator doesn’t imply an investment commitment. Any investment is considered separately, on its own terms.</p>
    </div>
  </div>
</section>
${ctaBand('Ready to prove it?', 'Tell us your stage, target customer, what you’ve built, and your next milestone.')}`,
});

/* ---------- Network ---------- */
pages.push({
  file: 'network.html', path: '/network', crumb: 'Founder network',
  title: 'Founder network | Visurus',
  description: 'A curated network of pre-seed and seed B2B founders, operators, and investors across MENA and North America.',
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">Founder network</p>
    <h1>A curated network of B2B builders</h1>
    <p class="lead">Founders, operators, and investors across MENA and North America. Membership is reviewed, and it is the entry point to the Visurus accelerator.</p>
    <div class="actions"><a class="button accent" href="/apply">Apply to join</a></div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><h2>What members get</h2></div>
    <div class="grid grid-3">
      <article class="card reveal"><h3>Operator access</h3><p>Direct access to the Vanguard Services team that runs sales development, outsourced sales, and customer support for international clients.</p></article>
      <article class="card reveal"><h3>Investor reach</h3><p>A route to more than 2,500 VC firms, family offices, and other investors in our network, with introductions made only when stage and thesis fit.</p></article>
      <article class="card reveal"><h3>Partner programs</h3><p>Access to partner programs including HubSpot for Startups and Microsoft for Startups, subject to each provider’s eligibility criteria.</p></article>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap grid grid-2">
    <div class="reveal"><h2>Who gets in</h2><p>Pre-seed and seed B2B teams solving a clear customer problem, with early evidence of demand and a credible plan to grow. We review team, problem, stage, and what you need now.</p></div>
    <div class="reveal"><h2>How it connects</h2><p>Network members can apply to the eight-week accelerator. Founders who prove traction there qualify for investment review.</p><p><a href="/accelerator">See the accelerator</a></p></div>
  </div>
</section>
${ctaBand('Join the network.', 'Applications are reviewed on a rolling basis.', ['/apply', 'Apply now'])}`,
});

/* ---------- Fund ---------- */
pages.push({
  file: 'fund.html', path: '/fund', crumb: 'Fund',
  title: 'Micro-fund in formation | Visurus',
  description: 'Visurus is forming a micro-fund to back founders who prove go-to-market traction in its accelerator. Register interest.',
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">In formation</p>
    <h1>The Visurus micro-fund</h1>
    <p class="lead">A proposed vehicle to back founders who prove traction in the Visurus accelerator. The fund is not open and is not accepting commitments.</p>
    <div class="actions"><a class="button accent" href="/contact?interest=Investor">Register interest</a></div>
  </div>
</section>
<section class="section">
  <div class="wrap grid grid-2">
    <div class="reveal">
      <h2>The thesis</h2>
      <p>Most early-stage risk is commercial: will customers buy, and can the team sell? Visurus tests that before deploying capital. Founders run a live go-to-market sprint with Vanguard Services’ sales teams, and the investment case is built on the results.</p>
      <p>Over time, we aim to grow through larger funds, strategic co-investments, and expanded portfolio support.</p>
    </div>
    <div class="reveal">
      <h2>Focus</h2>
      <dl class="facts" style="grid-template-columns:1fr">
        <div style="border-right:0;border-bottom:1px solid var(--line)"><dt>Stage</dt><dd>Pre-seed and seed</dd></div>
        <div style="border-right:0;border-bottom:1px solid var(--line)"><dt>Sectors</dt><dd>B2B AI, SaaS, FinTech</dd></div>
        <div><dt>Markets</dt><dd>MENA and North America</dd></div>
      </dl>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap"><p class="notice reveal">${DISCLAIMER} Registering interest creates no obligation for you or for Visurus.</p></div>
</section>
${ctaBand('Stay informed.', 'Register interest and we’ll share updates as the fund takes shape.', ['/contact?interest=Investor', 'Register interest'])}`,
});

/* ---------- Investors ---------- */
pages.push({
  file: 'investors.html', path: '/investors', crumb: 'For investors',
  title: 'For investors | Visurus',
  description: 'Deal sourcing, commercial diligence, and portfolio growth support for VC firms and family offices, backed by accelerator-tested traction data.',
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">VC firms and family offices</p>
    <h1>Deal flow with the sales data attached</h1>
    <p class="lead">Source and screen early-stage B2B opportunities, assess commercial risk, and help portfolio companies reach customers.</p>
    <div class="actions"><a class="button accent" href="${CALENDLY}">Book a call</a><a class="button ghost" href="/contact?interest=Investor">Discuss an engagement</a></div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Scope and deliverables</p><h2>How we work with investors</h2></div>
    <div class="grid grid-3">
      <article class="card reveal"><h3>Deal sourcing and screening</h3><p>Define the sectors, geography, stage, and signals that fit your thesis, and screen opportunities against those criteria.</p><p class="deliverable"><strong>Deliverable:</strong> a shortlist with fit notes, traction signals, and open questions.</p></article>
      <article class="card reveal"><h3>Commercial diligence</h3><p>Review buyer demand, alternatives, and the startup’s go-to-market assumptions. Flag evidence gaps for further review.</p><p class="deliverable"><strong>Deliverable:</strong> a diligence brief with findings, risks, and questions for the founders.</p></article>
      <article class="card reveal"><h3>Portfolio growth support</h3><p>Work with portfolio teams on target accounts, pipeline development, revenue operations, or MENA market entry.</p><p class="deliverable"><strong>Deliverable:</strong> a go-to-market plan with priorities, owners, milestones, and measures.</p></article>
    </div>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Why it de-risks early-stage deals</p><h2>Accelerator-tested companies</h2><p class="lead">Founders who complete the Visurus accelerator come with eight weeks of live outbound data: meetings booked, objections logged, pilots run, and pipeline built. You review evidence, not projections.</p></div>
    <div class="grid grid-2">
      <article class="card reveal"><span class="tag">Sample excerpt · fictional</span><h3>Screened deal shortlist</h3><p><strong>Thesis fit:</strong> pre-seed B2B software serving regional distributors.<br><strong>Open question:</strong> can the team show repeat usage after onboarding?<br><strong>Next step:</strong> review usage by account and how the team defines an active customer.</p></article>
      <article class="card reveal"><span class="tag">Sample excerpt · fictional</span><h3>Commercial diligence brief</h3><p><strong>Buyer and use case:</strong> operations leads reconciling supplier orders.<br><strong>Risk:</strong> the workflow depends on exports from several systems.<br><strong>Follow-up:</strong> observe a live workflow and verify which systems each pilot customer uses.</p></article>
    </div>
  </div>
</section>
${caseStudy}
<section class="section" style="padding-top:0" id="contact">
  <div class="wrap"><p class="notice reveal">Advisory and portfolio work have a separate scope from investor introductions and investment decisions. An introduction doesn’t imply an investment commitment. Keep initial inquiries non-confidential; discuss confidentiality terms and potential conflicts before sharing sensitive material.</p></div>
</section>
${ctaBand('Start a conversation.', 'Share your thesis, stage, geography, or a portfolio company’s commercial priorities.', ['/contact?interest=Investor', 'Discuss an engagement'])}`,
});

/* ---------- Partners ---------- */
const LOGOS = {"HubSpot for Startups": "hubspot-startups", "Microsoft for Startups": "microsoft-startups", "Adobe": "adobe", "Deel": "deel", "Zapier": "zapier", "LvlUp Labs": "lvlup-labs", "LvlUp Innovation Alliance": "lvlup-innovation-alliance", "Global Capital Partners": "global-capital-partners", "Alumni Ventures": "alumni-ventures", "Virtual VC Conf 2027": "vc-conf", "Boardy": "boardy", "Kjøller": "kjoller"};
const partners = [
  ['Startups partner', 'HubSpot for Startups', 'Visurus founders can explore the HubSpot for Startups program alongside the CRM structure, lead management, and revenue workflows their business needs.', 'https://www.hubspot.com/startups/partners', 'Explore HubSpot for Startups'],
  ['Program participant', 'Microsoft for Startups', 'Vanguard participates in Microsoft for Startups, with access to Azure resources and tools for building and testing AI-enabled workflows.', 'https://www.microsoft.com/en-us/startups', 'Explore Microsoft for Startups'],
  ['Services track', 'OpenAI Partner Network', 'Vanguard Services S.A.L. is registered in the Services track. Co-Sell &amp; Deploy requires technical approval.', null, null],
  ['Sales partner', 'Adobe', 'Vanguard’s Adobe sales partnership adds a route to conversations around creative and business software.', 'https://www.adobe.com/', 'Explore Adobe'],
  ['Gold partner', 'Deel', 'Connects international hiring and workforce conversations to a global HR and payroll platform, complementing work with distributed commercial teams.', 'https://www.deel.com/partners/', 'Explore Deel'],
  ['Silver solutions partner', 'Zapier', 'Work on the connections between business applications: lead routing, follow-up, record updates, and cleaner handoffs.', 'https://zapier.com/', 'Explore Zapier'],
  ['Service provider', 'Databox', 'Vanguard Services S.A.L. is listed in the Databox Solution Partners Directory, helping B2B teams build repeatable processes with clear reporting.', 'https://databox.com/partners/partner/vanguard-services-sal', 'View the Databox listing'],
  ['Backed by', 'LvlUp Labs', 'Visurus is a program company of LvlUp Labs, the startup development and acceleration program of LvlUp Ventures.', 'https://www.lvlup.vc/portfolio-company-database/visurus', 'View the LvlUp listing'],
  ['Alliance member', 'LvlUp Innovation Alliance', 'Membership connects us with a wider network of investors, corporations, institutions, and innovation leaders.', 'https://www.lvlup.vc/innovation-alliance', 'Explore the Innovation Alliance'],
  ['AI support', 'Agentic Sense', 'We work with Agentic Sense to support startups with agentic AI setups.', '/contact?interest=Founder', 'Discuss startup support'],
  ['Venture network', 'Global Capital Partners', 'Corporate finance, capital formation, and investment services for businesses and investors.', 'https://www.globalcapitalpartners.com/', 'Explore Global Capital Partners'],
  ['Syndicate member', 'Alumni Ventures', 'Visurus is a member of the Alumni Ventures Syndicate, which gives members access to individual venture investment opportunities.', 'https://www.av.vc/syndicates', 'Explore Alumni Ventures Syndicates'],
  ['Venture event', 'Virtual VC Conf 2027', 'Ayman W. Khalil is listed as a startup investor at Virtual VC Conf, an online event for investors, family offices, LPs, and founders, January 27–29, 2027.', 'https://vcconf.com/?2330', 'View the event'],
  ['Venture network', 'Boardy', 'Ayman W. Khalil serves as a Deal Partner and Advisory Board Member at Boardy.', 'https://www.boardy.ai/', 'Explore Boardy'],
  ['Deal flow partner', 'Kjøller', 'We work with Kjøller on venture deal flow.', 'https://kjoller.com/', 'Explore Kjøller'],
  ['Founder community', 'Frontier Alliance', 'An independent network for founders, investors, and operators, founded by Ayman W. Khalil.', null, null],
];
pages.push({
  file: 'partners.html', path: '/partners', crumb: 'Partners & programs',
  title: 'Partners & programs | Visurus',
  description: 'The partner programs and venture relationships across the Visurus network, from HubSpot and Microsoft for Startups to LvlUp Ventures.',
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">Partners &amp; programs</p>
    <h1>The network behind Visurus</h1>
    <p class="lead">We’re connected to more than 2,500 VC firms, family offices, and other investors, and we partner with more than 50 organizations. Selected partners and programs are below.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="grid grid-3">
      ${partners.map(([tag, name, text, href, label]) => `<article class="card partner reveal">${LOGOS[name] ? `<div class="logo-box"><img src="/assets/partners/${LOGOS[name]}.webp" alt="" loading="lazy" decoding="async"></div>` : ''}<span class="tag">${tag}</span><h3>${name}</h3><p>${text}</p>${href ? `<a href="${href}"${href.startsWith('http') ? ' rel="noopener"' : ''}>${label}</a>` : ''}</article>`).join('\n      ')}
    </div>
    <p class="form-note" style="margin-top:28px">Program benefits and software offers depend on each provider’s eligibility criteria and terms. Each relationship is described by its specific role.</p>
  </div>
</section>
${ctaBand('Partner with Visurus.', 'Corporates, programs, and investors: tell us what you’d like to build together.', ['/contact?interest=Partner', 'Get in touch'])}`,
});

/* ---------- About ---------- */
const team = [
  ['ayman-khalil', 'Ayman W. Khalil', 'Founder, Visurus', 'Co-Founder & General Director, Vanguard Services S.A.L.', 'Ayman co-founded Vanguard Services S.A.L. and serves as its General Director. His background is in B2B sales, from outbound prospecting and closing to leading sales teams. At Visurus he leads deal sourcing, founder evaluation, and investor relationships across MENA and international markets. He is a Venture Capitalist in Residence at LvlUp Ventures and a Deal Partner and Advisory Board Member at Boardy.', LINKEDIN],
  ['sara-al-atrash', 'Sarah Al Atrash', 'Venture Associate', 'Head of Business Development, Vanguard Services S.A.L.', 'Sarah leads business development at Vanguard Services, building client relationships and growing the company’s presence in the United States and Europe. At Visurus she supports founder relationships and venture initiatives, bringing a business development lens to target customers, sales priorities, and routes to market.', null],
  ['rassem-el-zaouk', 'Dr. Rassem Zok', 'Co-Founder & Board Member, Vanguard Services', '', 'Rassem brings more than three decades in capital markets, investment banking, and asset management. He led Standard Bank Group’s Middle East and North Africa business and held senior investment banking roles at Merrill Lynch and J.P. Morgan. He studied economics at the London School of Economics and earned a PhD in economics at Sciences Po Paris.', null],
  ['wissam-el-solh-refined', 'Dr. Wissam El Solh', 'Co-Founder & Executive Chairman, Vanguard Services', '', 'An entrepreneur and investor across technology, energy, finance, and hospitality in the Middle East, Wissam began his career as a World Bank consultant. He holds a PhD in economics from Sciences Po Paris and an MBA from George Washington University.', null],
  ['ismat-mjalled', 'Ismat Mjalled', 'Co-Founder & COO, Vanguard Services', '', 'Ismat oversees day-to-day service delivery at Vanguard Services. He has more than five years leading call center operations serving U.S. markets and has managed teams of more than 30 agents.', null],
];
pages.push({
  file: 'about.html', path: '/about', crumb: 'About',
  title: 'About & team | Visurus',
  description: 'Visurus is the operator-led venture platform of Vanguard Services S.A.L., formerly Vanguard Ventures. Meet the team.',
  body: `
<section class="hero dark">
  <div class="wrap">
    <p class="eyebrow">About</p>
    <h1>Built by operators, not observers</h1>
    <p class="lead">Visurus is the venture platform of Vanguard Services S.A.L., the Beirut-based company that runs sales development, outsourced sales, and customer support teams for international clients. We built Visurus on one idea: the best way to evaluate an early-stage B2B company is to sell its product.</p>
    <p class="formerly">Formerly Vanguard Ventures. Same team, same partners, sharper model.</p>
  </div>
</section>
<section class="section">
  <div class="wrap grid grid-2">
    <article class="card reveal"><span class="tag">Parent company</span><h3>Vanguard Services S.A.L.</h3><p>The outsourcing business provides sales development, outsourced sales, and customer support teams for international clients. Its sales operation powers the Visurus accelerator.</p><a href="https://vanguard-services.co/" rel="noopener">Visit Vanguard Services</a></article>
    <article class="card reveal"><span class="tag">Venture platform</span><h3>Visurus</h3><p>Sources and evaluates early-stage companies, runs the eight-week go-to-market accelerator, and makes investor introductions when there’s a fit. A micro-fund is in formation.</p><a href="/accelerator">See the accelerator</a></article>
  </div>
</section>
<section class="section" style="padding-top:0">
  <div class="wrap">
    <div class="section-head reveal"><p class="eyebrow">Team</p><h2>The people behind Visurus</h2></div>
    <div class="grid grid-2">
      ${team.map(([img, name, role, role2, bio, li]) => `<article class="card person reveal"><img class="avatar" src="/assets/team/${img}.webp" alt="${name}" width="88" height="88" loading="lazy" decoding="async"><div><h3>${name}</h3><p class="role">${role}</p>${role2 ? `<p class="role2">${role2}</p>` : '<p class="role2"></p>'}<p>${bio}</p>${li ? `<a href="${li}" rel="noopener">LinkedIn profile</a>` : ''}</div></article>`).join('\n      ')}
    </div>
  </div>
</section>
${ctaBand('Get in touch with the team.', 'About your startup, a portfolio company, or a venture partnership.', ['/contact', 'Contact us'])}`,
});

/* ---------- Apply ---------- */
pages.push({
  file: 'apply.html', path: '/apply', crumb: 'Apply',
  title: 'Apply to the accelerator | Visurus',
  description: 'Apply to the Visurus founder network and eight-week go-to-market accelerator for pre-seed and seed B2B founders.',
  body: `
<section class="section">
  <div class="wrap form-layout">
    <div>
      <p class="eyebrow">Founder application</p>
      <h1 style="font-size:clamp(2.2rem,4.6vw,3.4rem)">Apply to Visurus</h1>
      <p class="lead">Tell us what you’re building. We review applications on a rolling basis and reply within five business days.</p>
      <p class="notice">Share public or non-confidential information only. Acceptance into the network or accelerator doesn’t imply an investment commitment.</p>
      <div class="direct"><span class="eyebrow" style="margin:0">Prefer to talk first?</span><a href="${CALENDLY}">Book a call</a></div>
    </div>
    <form class="panel" action="${FORM}" method="POST" data-ajax>
      <input type="hidden" name="_subject" value="Visurus: new founder application">
      <input type="hidden" name="form" value="Founder application">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_next" value="${DOMAIN}/thanks">
      <input type="text" name="_honey" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="row">
        <div><label for="a-name">Full name</label><input id="a-name" name="name" autocomplete="name" required maxlength="120"></div>
        <div><label for="a-email">Work email</label><input id="a-email" name="email" type="email" autocomplete="email" required maxlength="180"></div>
      </div>
      <div class="row">
        <div><label for="a-company">Company</label><input id="a-company" name="company" autocomplete="organization" required maxlength="180"></div>
        <div><label for="a-site">Website</label><input id="a-site" name="website" type="url" placeholder="https://" required maxlength="240"></div>
      </div>
      <label for="a-li">LinkedIn profile <span class="opt">(optional)</span></label><input id="a-li" name="linkedin" type="url" placeholder="https://www.linkedin.com/in/" maxlength="240">
      <div class="row">
        <div><label for="a-stage">Stage</label><select id="a-stage" name="stage" required><option value="">Select</option><option>Idea or prototype</option><option>Pre-seed</option><option>Seed</option><option>Other</option></select></div>
        <div><label for="a-sector">Sector</label><select id="a-sector" name="sector" required><option value="">Select</option><option>B2B AI</option><option>SaaS</option><option>FinTech</option><option>Tech-enabled services</option><option>Other</option></select></div>
      </div>
      <div class="row">
        <div><label for="a-hq">HQ country</label><input id="a-hq" name="hq_country" autocomplete="country-name" required maxlength="80"></div>
        <div><label for="a-rev">Monthly revenue</label><select id="a-rev" name="monthly_revenue" required><option value="">Select</option><option>Pre-revenue</option><option>Under $5k</option><option>$5k–$25k</option><option>$25k–$100k</option><option>Over $100k</option></select></div>
      </div>
      <label for="a-gtm">How do you get customers today?</label><input id="a-gtm" name="gtm_motion" required maxlength="240" placeholder="Founder-led sales, outbound, inbound, partners, still validating…">
      <label for="a-need">What do you need from Visurus?</label><textarea id="a-need" name="needs" rows="4" required maxlength="1000" placeholder="Target customer, current traction, and the milestone you want to reach."></textarea>
      <label for="a-deck">Deck link <span class="opt">(optional, public link only)</span></label><input id="a-deck" name="deck" type="url" placeholder="https://" maxlength="240">
      <label class="check"><input type="checkbox" name="consent" value="yes" required> I agree that Visurus may use these details to assess my application and contact me, as described in the <a href="/privacy">privacy notice</a>.</label>
      <button class="button" type="submit">Submit application</button>
      <p class="form-note" role="status">Submissions are delivered through FormSubmit. You may be asked to complete a spam check.</p>
    </form>
  </div>
</section>`,
});

/* ---------- Contact ---------- */
pages.push({
  file: 'contact.html', path: '/contact', crumb: 'Contact',
  title: 'Contact | Visurus',
  description: 'Contact Visurus about the accelerator, investor engagements, the micro-fund, or a partnership.',
  body: `
<section class="section">
  <div class="wrap form-layout">
    <div>
      <p class="eyebrow">Start a conversation</p>
      <h1 style="font-size:clamp(2.2rem,4.6vw,3.4rem)">Contact Visurus</h1>
      <p class="lead">Introduce your startup, discuss portfolio support, register interest in the fund, or explore a partnership.</p>
      <div class="direct">
        <span class="eyebrow" style="margin:0">Direct contact</span>
        <a href="mailto:${EMAIL}?subject=Visurus%20enquiry">${EMAIL}</a>
        <a href="tel:+96178737682">+961 78 737 682</a>
        <span>Beirut, Lebanon</span>
      </div>
      <div class="actions"><a class="button" href="${CALENDLY}">Book a call</a></div>
    </div>
    <form class="panel" action="${FORM}" method="POST" data-ajax id="contact-form">
      <input type="hidden" name="_subject" value="Visurus: new enquiry">
      <input type="hidden" name="form" value="Contact">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_next" value="${DOMAIN}/thanks">
      <input type="text" name="_honey" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
      <h2 style="font-size:1.5rem">Tell us about your enquiry</h2>
      <div class="row">
        <div><label for="c-name">Name</label><input id="c-name" name="name" autocomplete="name" required maxlength="120"></div>
        <div><label for="c-email">Work email</label><input id="c-email" name="email" type="email" autocomplete="email" required maxlength="180"></div>
      </div>
      <label for="c-company">Company or fund <span class="opt">(optional)</span></label><input id="c-company" name="company" autocomplete="organization" maxlength="180">
      <label for="audience">I am a…</label>
      <select id="audience" name="interest"><option value="Founder">Founder</option><option value="Investor">Investor (including fund interest)</option><option value="Partner">Partner or corporate</option><option value="Other">Other</option></select>
      <label for="c-msg">Message</label><textarea id="c-msg" name="message" rows="5" required maxlength="1500"></textarea>
      <label class="check"><input type="checkbox" name="consent" value="yes" required> I agree that Visurus may use these details to respond, as described in the <a href="/privacy">privacy notice</a>.</label>
      <button class="button" type="submit">Send message</button>
      <p class="form-note" role="status">Share public or non-confidential information only. Submissions are delivered through FormSubmit.</p>
    </form>
  </div>
</section>`,
});

/* ---------- Thanks (no-JS form landing) ---------- */
pages.push({
  file: 'thanks.html', path: '/thanks', noindex: true,
  title: 'Thank you | Visurus',
  description: 'Your submission to Visurus was received.',
  body: `<section class="section"><div class="wrap prose"><h1>Thank you.</h1><p class="lead">We received your submission and will reply within five business days.</p><p><a href="/">Back to the homepage</a></p></div></section>`,
});

/* ---------- Privacy ---------- */
pages.push({
  file: 'privacy.html', path: '/privacy', crumb: 'Privacy',
  title: 'Privacy notice | Visurus',
  description: 'How Visurus handles applications, enquiries, and the external services used on this website.',
  body: `
<section class="section">
  <div class="wrap prose">
    <p class="eyebrow">Privacy</p>
    <h1 style="font-size:clamp(2.2rem,4.6vw,3.2rem)">Privacy notice</h1>
    <p>Last updated: 1 December ${YEAR}</p>
    <h2>Who we are</h2>
    <p>Visurus (formerly Vanguard Ventures) is the venture platform of Vanguard Services S.A.L., Beirut, Lebanon.</p>
    <h2>Applications and enquiries</h2>
    <p>When you submit a form, FormSubmit processes the fields and forwards them to ${EMAIL}. FormSubmit may use reCAPTCHA to check for spam. See the <a href="https://formsubmit.co/privacy.pdf" rel="noopener">FormSubmit privacy policy</a>.</p>
    <h2>What we use your information for</h2>
    <p>Your submission may include contact details, links, and information about your company, investment focus, or the support you need. We use it to assess applications, respond to you, and discuss relevant work. We don’t sell it.</p>
    <h2>Confidential material</h2>
    <p>Keep first submissions non-confidential. Contact us to agree appropriate sharing arrangements before sending sensitive documents or private links.</p>
    <h2>External services</h2>
    <p>Vercel hosts and delivers this site and may process technical information for security and delivery. Calendly handles bookings when you follow a booking link. FormSubmit processes form submissions. These services apply their own privacy practices. This site uses no advertising or analytics cookies.</p>
    <h2>Your choices</h2>
    <p>To access, correct, or delete information you’ve shared with us, email <a href="mailto:${EMAIL}?subject=Privacy%20request">${EMAIL}</a>.</p>
  </div>
</section>`,
});

/* ---------- 404 ---------- */
pages.push({
  file: '404.html', path: '/404', noindex: true,
  title: 'Page not found | Visurus',
  description: 'This page doesn’t exist on visurus.space.',
  body: `<section class="section"><div class="wrap prose"><p class="eyebrow">404</p><h1>Page not found</h1><p class="lead">The page you’re looking for doesn’t exist or has moved. Vanguard Ventures is now Visurus.</p><div class="actions"><a class="button" href="/">Go to the homepage</a><a class="button ghost" href="/contact">Contact us</a></div></div></section>`,
});

/* ---------- Write pages ---------- */
mkdirSync(OUT, { recursive: true });
for (const p of pages) writeFileSync(join(OUT, p.file), page(p));

const indexable = pages.filter((p) => !p.noindex);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${p.path === '/' ? `${DOMAIN}/` : DOMAIN + p.path}</loc><lastmod>2026-12-01</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}/sitemap.xml\n`);
writeFileSync(join(OUT, 'llms.txt'), `# Visurus

> Operator-led venture platform based in Beirut, Lebanon. Formerly Vanguard Ventures. Visurus combines a curated founder network, an eight-week go-to-market (GTM) accelerator, and a micro-fund in formation. It evaluates pre-seed and seed B2B founders through real-world sales performance before deploying capital, using the sales operation of its parent company, Vanguard Services S.A.L.

Focus: pre-seed and seed; B2B AI, SaaS, FinTech, technology-enabled services; MENA and North America.
Founder: Ayman W. Khalil. Program company of LvlUp Labs (LvlUp Ventures).
Contact: ${EMAIL}

## Pages
${indexable.map((p) => `- [${p.title}](${p.path === '/' ? `${DOMAIN}/` : DOMAIN + p.path}): ${p.description}`).join('\n')}
`);
console.log(`Built ${pages.length} pages, ${indexable.length} in sitemap.`);
