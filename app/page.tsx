import Image from 'next/image';
import QuoteForm from './components/QuoteForm';
import FunnelTracker from './components/FunnelTracker';
import { HeroQuiz, PickTypeLink, StickyCta, UploadCta, ViewContentObserver } from './components/Interactive';
import { BUSINESS, PATCH_TYPES } from '@/lib/options';
import { withBase } from '@/lib/base';

// Claims on this page are only what American Custom Patch confirmed (Onboarding Portal and americancustompatch.com):
// free design, free mockup within 24 hours, free setup, unlimited design revisions, free shipping (USA and worldwide),
// orders from 10 pieces, making patches since 2019, 10,000+ customers, support 24/7, delivery in about 10 to 12 days.
// Not claimed: "no minimum" (their minimum is 10 pieces), a money back guarantee, "made in the USA".

const Arrow = () => (
  <span className="cta-arrow">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

const Star = ({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill={color} d="M12 2.5l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.5 6 20.8l1.3-6.7-5-4.6 6.8-.8z" /></svg>
);

const Stars = () => (
  <span className="acp-stars" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} color="#E2B85A" />)}
  </span>
);

const CtaRow = ({ id, label = 'Get my free quote' }: { id: string; label?: string }) => (
  <div className="cta-row">
    <a href="#quote" className="btn cta-main" data-cta={id}>{label}<Arrow /></a>
    <span>Free mockup in 24 hours. Takes about a minute.</span>
  </div>
);

// One line under each patch type in the hero survey.
const QUIZ_NOTES: Record<string, string> = {
  emb: 'Classic stitched texture',
  pvc: 'Rubber, waterproof, 3D',
  che: 'Soft varsity style',
  wov: 'Fine detail, thin lines',
  sub: 'Full color print',
  lea: 'Premium luxury finish',
  uns: 'We will recommend one',
};

const STATS = [
  ['2019', 'Making patches since'],
  ['10,000+', 'Happy customers'],
  ['24/7', 'Customer support'],
  ['10 pcs', 'Orders start at'],
];

const INCLUDED = [
  ['i-pencil', 'Free design', 'Send a logo, sketch or rough idea. Our designers make it production ready.'],
  ['i-clock', 'Free mockup in 24 hours', 'See a digital proof of your patch before you pay a cent.'],
  ['i-loop', 'Unlimited revisions', 'We adjust colors, size and detail until you love it.'],
  ['i-check', 'Free setup', 'No setup or digitizing fees added to your quote.'],
  ['i-truck', 'Free shipping', 'On every order, across the USA and worldwide.'],
  ['i-box', 'From just 10 pieces', 'Low minimums for small brands, with better pricing as you grow.'],
];

const PAINS: [string, string][] = [
  ['High minimum orders', 'Start with just 10 pieces, then scale up.'],
  ['Expensive small runs', 'Competitive pricing and bulk discounts as you grow.'],
  ['Flat, sloppy stitching', 'Sharp stitching, strong thread and vivid colors.'],
  ['No help with the design', 'Free design team that turns a sketch into a patch.'],
  ['Paying before you see it', 'Free mockup in 24 hours, unlimited revisions.'],
  ['Slow, silent suppliers', 'Real people on WhatsApp and email, 24/7.'],
];

// Patches made for customers. Each photo has a 640px version for phones.
const WORK = [
  { src: 'heathens-vest', label: 'Motorcycle club back patches', alt: 'Leather motorcycle vest with an embroidered Heathens back patch, top and bottom rockers' },
  { src: 'tattoo-studio', label: 'Studio merch', alt: 'Round black and white embroidered tattoo studio patches' },
  { src: 'mwr-magfed', label: 'Die cut patches', alt: 'Stack of die cut full color MWR Mag-Fed character patches' },
  { src: 'madden', label: 'Team crests', alt: 'Black and white embroidered Madden shield patch' },
  { src: 'free-agents', label: 'Club patches', alt: 'Two die cut black and white Free Agents Crew embroidered patches on a leather jacket' },
  { src: 'paw', label: 'Custom shapes', alt: 'Blue and green custom shaped paw logo patches' },
  { src: 'vccf', label: 'Gym and velcro', alt: 'Rectangular Visalia City CrossFit patches with a red merrowed border on a jacket' },
  { src: 'free-agents-bulk', label: 'Bulk orders', alt: 'Dozens of Free Agents Crew patches laid out on a leather jacket' },
  { src: 'madden-bulk', label: 'Ready to ship', alt: 'Stack of Madden shield patches ready to ship' },
].map((w) => ({ ...w, img: withBase(`/assets/work/${w.src}.webp`), small: withBase(`/assets/work/${w.src}-640.webp`) }));

// Same products, photos and wording as americancustompatch.com. `pick` is the quote form option it opens.
const PRODUCTS = [
  { img: 'embroidered', label: 'Embroidered Patches', pick: 'Embroidered', desc: 'For a textured and raised finish, try our custom embroidered patches.' },
  { img: 'iron-on', label: 'Iron-on Patches', pick: 'Embroidered', desc: 'Quick patch application on most fabrics with built-in activated adhesive, buy iron-on patches.' },
  { img: 'military', label: 'Military Patches', pick: 'Embroidered', desc: 'Represent units, ranks, achievements, unity and bravery through our custom military patches.' },
  { img: 'woven', label: 'Woven Patches', pick: 'Woven', desc: 'Highly detailed, lightweight and smooth surface defines our woven patches.' },
  { img: 'chenille', label: 'Chenille Patches', pick: 'Chenille', desc: 'Need a soft, textured and vintage look for varsity jackets? Buy our Chenille patches.' },
  { img: 'leather', label: 'Leather Patches', pick: 'Leather', desc: 'Talk about luxury, style and comfort and find the best leather patches across America.' },
  { img: 'pvc', label: 'PVC Patches', pick: 'PVC', desc: 'Resistant to water, dust and perfect for outdoor activities, try flexible PVC patches.' },
  { img: 'velcro', label: 'Velcro Patches', pick: 'Embroidered', desc: 'Place or remove patches anytime with a strong hook and loop mechanism. Try our Velcro patches.' },
  { img: 'sublimated', label: 'Sublimated Patches', pick: 'Sublimation', desc: 'Multiple vibrant colors, eye-catching artworks, and sublimated patches work perfectly for complex details.' },
  { img: 'lapel-pins', label: 'Lapel Pins', pick: 'Not sure', desc: 'Custom lapel pin designs for teams, clubs and brands.' },
];

const STEPS = [
  { title: 'Share your idea', text: 'Upload your logo, artwork or a photo of a sketch. Pick the patch type, size and backing.' },
  { title: 'Approve your free mockup', text: 'Get a digital proof within 24 hours, with unlimited free revisions until it is right.' },
  { title: 'We make your patches', text: 'Production starts only after you approve. Any shape, any size, any backing.' },
  { title: 'Delivered to your door', text: 'Delivered in about 10 to 12 days after your order is placed, with free shipping.' },
];

const AUDIENCE = ['Clothing brands', 'Fashion startups', 'Sports teams', 'Motorcycle clubs', 'Military and veterans', 'Schools and organizations', 'Creators', 'Restaurants and small businesses'];

// Testimonials as published on americancustompatch.com.
const REVIEWS = [
  { name: 'James L.', place: 'Austin, TX', text: 'Our company ordered a bunch of custom embroidered patches from American Custom Patch, and so far loved the results. The quality of detailing and stitching is remarkable and on point. Highly recommended!' },
  { name: 'Ashley T.', place: 'Denver, CO', text: 'The process of ordering personalized patches for my fashion store was so smooth and stress-free. I only shared the basic design idea through my rough drawing on paper, but I was not expecting the patch designer to understand what I wanted.' },
  { name: 'Marcus D.', place: 'Los Angeles, CA', text: 'We ordered 50 custom PVC patches for our restaurant staff, and they loved the material and design finish. The colours looked so good, and we are going to come back soon to upgrade the patches, and I would give you guys 5-star ratings.' },
];

const FAQ: [string, string][] = [
  ['Is there a minimum order?', 'Orders start at just 10 pieces, so small brands and teams can order too. Bigger orders get a lower price per patch, and we offer bulk discounts.'],
  ['Can I see my patch before I pay?', 'Yes. You get a free digital mockup within 24 hours, and we make unlimited free revisions until you are happy. Production starts only after you approve.'],
  ['Do you charge for design or setup?', 'No. Design help and setup are free. Send a logo, artwork or even a rough sketch and our designers make it production ready.'],
  ['Is shipping free?', 'Yes. Shipping is free on every order, across the USA and worldwide.'],
  ['How long does it take?', 'You get your mockup within 24 hours. After that, orders are delivered in about 10 to 12 days after the order is placed.'],
  ['Which patch types do you make?', 'Embroidered, PVC, chenille, woven, leather and sublimated patches. Not sure which fits? Pick Not sure in the quote form and we will recommend one.'],
  ['Which backings can I choose?', 'Iron on for quick application, Velcro (hook and loop) for gear you swap, sew on for a permanent finish, and adhesive for temporary use.'],
  ['Which file types can I upload?', 'PNG, JPG, JPEG, PDF, AI, EPS and SVG. A clear photo of a sketch works too.'],
  ['How do I talk to you?', 'Send your request and we reply on WhatsApp with your quote code and details. You can also call or email us. Our support team is available 24/7.'],
];

export default function Page() {
  const quizTypes = PATCH_TYPES.map((t) => ({ label: t.label, img: t.img, note: QUIZ_NOTES[t.key] }));
  return (
    <div className="acp" style={{ minHeight: '100%' }}>
      <div className="acp-ribbon">
        <span>Free design</span>
        <Star size={12} color="#E2B85A" />
        <span>Free mockup in 24 hours</span>
        <Star size={12} color="#E2B85A" />
        <span className="hide-sm">Free shipping on every order</span>
        <Star size={12} color="#E2B85A" />
        <span>Orders from 10 pieces</span>
      </div>

      <header className="acp-top">
        <div className="acp-top-in">
          <a href="#top" className="acp-logo" aria-label={`${BUSINESS.name} home`}>
            <Image src={withBase('/assets/logo-wide.webp')} alt={BUSINESS.name} width={640} height={223} priority />
          </a>
          <div className="acp-top-right">
            {BUSINESS.phoneTel && (
              <a href={`tel:${BUSINESS.phoneTel}`} data-cta="header_phone" className="acp-phone hide-sm">
                <span className="i3 s28 i-phone" aria-hidden="true" />
                <span><small>Talk to us 24/7</small>{BUSINESS.phoneDisplay}</span>
              </a>
            )}
            <a href="#quote" className="btn btn-red" data-cta="header_quote">Get my&nbsp;<span className="xs-hide">free&nbsp;</span>quote</a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="acp-hero">
          <div className="acp-hero-stars" aria-hidden="true" />
          <div className="acp-hero-stripes" aria-hidden="true" />
          <div className="hero-grid wrap">
            <div className="acp-hero-copy">
              <span className="acp-kicker"><Stars /> Trusted by 10,000+ customers since 2019</span>
              <h1 className="hd">
                <span>Premium Custom Patches</span>
                <span className="gold">Designed Free For You</span>
                <span>Mockup In 24 Hours</span>
              </h1>
              <HeroQuiz types={quizTypes} id="hq-m" className="hq-mobile" />
              <p className="acp-lead">Send your logo, sketch or idea. Our designers turn it into an embroidered, PVC, chenille, woven, leather or sublimated patch and send your free mockup within 24 hours. Free setup and free shipping, from just 10 pieces.</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#quote" className="btn cta-main" data-cta="hero_quote">Get my free quote<Arrow /></a>
                <UploadCta />
              </div>
              <ul className="acp-checks">
                {['Free design and setup', 'Unlimited revisions', 'Free shipping, USA and worldwide'].map((t) => (
                  <li key={t}><span className="i3 s28 i-check" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            <div className="acp-quiz-frame hq-desktop">
              <span className="acp-quiz-tag hd">Start your quote</span>
              <HeroQuiz types={quizTypes} id="hq-d" />
            </div>
          </div>
        </section>

        <section className="acp-stats-wrap">
          <div className="acp-stats wrap">
            {STATS.map(([n, t]) => (
              <div key={t}>
                <strong className="hd">{n}</strong>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="acp-sec">
          <div className="wrap acp-ticket">
            <div className="acp-ticket-head">
              <span className="acp-eyebrow">The American Custom Patch offer</span>
              <h2 className="hd acp-h2">Every Order Includes</h2>
              <p>Everything you need to go from idea to finished patch, without the fees other suppliers add on.</p>
              <a href="#quote" className="btn cta-main" data-cta="offer_quote">Claim my free mockup<Arrow /></a>
            </div>
            <ul className="acp-ticket-list">
              {INCLUDED.map(([icon, title, text]) => (
                <li key={title}>
                  <span className={`i3 s44 ${icon}`} aria-hidden="true" />
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="acp-sec acp-work">
          <div className="wrap">
            <div className="acp-head">
              <span className="acp-eyebrow">Real orders, real customers</span>
              <h2 className="hd acp-h2">Patches We Have Made</h2>
              <p>From club back patches to team crests and bulk runs, every patch is stitched sharp and built to last.</p>
            </div>
            <div className="acp-work-grid">
              {WORK.map((w, i) => (
                <figure key={w.src}>
                  <img
                    src={w.img}
                    srcSet={`${w.small} 640w, ${w.img} 1200w`}
                    sizes={i === 0 ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'}
                    alt={w.alt}
                    width={1200}
                    height={i < 3 ? 900 : 800}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{w.label}</figcaption>
                </figure>
              ))}
            </div>
            <CtaRow id="work_quote" label="Make my patch" />
          </div>
        </section>

        <section className="acp-sec acp-compare-sec">
          <div className="wrap acp-compare">
            <div className="acp-head left">
              <span className="acp-eyebrow">Why customers switch to us</span>
              <h2 className="hd acp-h2">Patch Buying, Without The Headaches</h2>
              <p>Most patch suppliers make small orders expensive and keep you guessing. Here is how we do it differently.</p>
            </div>
            <div className="acp-compare-table" role="table" aria-label="Other suppliers compared with American Custom Patch">
              <div className="acp-compare-row head" role="row">
                <span role="columnheader">Other suppliers</span>
                <span role="columnheader">American Custom Patch</span>
              </div>
              {PAINS.map(([bad, good]) => (
                <div className="acp-compare-row" role="row" key={bad}>
                  <span role="cell" className="bad"><b aria-hidden="true">×</b>{bad}</span>
                  <span role="cell" className="good"><span className="i3 s28 i-check" aria-hidden="true" />{good}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="acp-sec">
          <div className="wrap">
            <div className="acp-head">
              <span className="acp-eyebrow">Choose your style</span>
              <h2 className="hd acp-h2">Pick Your Product</h2>
              <p>Not sure which style fits? Choose Not sure in the quote form and our team will recommend the best option.</p>
            </div>
            <div className="acp-pgrid">
              {PRODUCTS.map((p) => (
                <article className="acp-pcard" key={p.img}>
                  <div className="acp-pimg">
                    <img src={withBase(`/assets/products/${p.img}.webp`)} alt={p.label} width={480} height={480} loading="lazy" decoding="async" />
                  </div>
                  <strong className="hd">{p.label}</strong>
                  <span>{p.desc}</span>
                  <PickTypeLink type={p.pick} text="Get a quote" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="acp-sec acp-steps-sec">
          <div className="wrap">
            <div className="acp-head">
              <span className="acp-eyebrow">Simple from start to finish</span>
              <h2 className="hd acp-h2">How It Works</h2>
            </div>
            <ol className="acp-steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="acp-step-n hd" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <strong className="hd">{s.title}</strong>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
            <CtaRow id="how_quote" label="Start my free quote" />
          </div>
        </section>

        <section id="quote" className="quote acp-quote">
          <ViewContentObserver />
          <div className="wrap">
            <span className="acp-eyebrow light">Free quote and mockup</span>
            <h2 className="hd acp-h2" style={{ color: '#fff' }}>Get Your Free Quote</h2>
            <p className="acp-quote-sub">Seven quick steps. Takes about a minute. We reply on WhatsApp with your price and free mockup.</p>
            <QuoteForm />
          </div>
        </section>

        <section className="acp-sec">
          <div className="wrap">
            <div className="acp-head">
              <span className="acp-eyebrow">Trusted by thousands</span>
              <h2 className="hd acp-h2">What Our Customers Say</h2>
            </div>
            <div className="acp-reviews">
              {REVIEWS.map((r) => (
                <figure key={r.name}>
                  <Stars />
                  <blockquote>{r.text}</blockquote>
                  <figcaption><strong>{r.name}</strong><span>{r.place}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="acp-sec acp-who">
          <div className="wrap">
            <div className="acp-head">
              <span className="acp-eyebrow">Made for</span>
              <h2 className="hd acp-h2">Brands, Teams, Clubs And Creators</h2>
              <p>Patches for branding, uniforms, merch and personal projects, for first orders and repeat bulk runs alike.</p>
            </div>
            <ul className="acp-chips">
              {AUDIENCE.map((a) => <li key={a}><Star size={14} color="#C8102E" />{a}</li>)}
            </ul>
          </div>
        </section>

        <section className="acp-sec">
          <div className="wrap acp-contact">
            <div>
              <span className="acp-eyebrow light">Real people, 24/7</span>
              <h2 className="hd">Talk To Our Patch Team</h2>
              <p>Questions about size, backing or price? Message, call or email us and talk to someone who knows patches, from your first idea to delivery.</p>
            </div>
            <div className="acp-contact-links">
              {BUSINESS.phoneTel && <a href={`tel:${BUSINESS.phoneTel}`} data-cta="local_phone"><span className="i3 s44 i-phone" aria-hidden="true" />Call {BUSINESS.phoneDisplay}</a>}
              {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}><span className="i3 s44 i-mail" aria-hidden="true" />{BUSINESS.email}</a>}
              <a href="#quote" data-cta="local_quote"><span className="i3 s44 i-clock" aria-hidden="true" />Start your free quote</a>
            </div>
          </div>
        </section>

        <section className="acp-sec" style={{ paddingTop: 0 }}>
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            <div className="acp-head">
              <span className="acp-eyebrow">Good to know</span>
              <h2 className="hd acp-h2">Questions, Answered</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FAQ.map(([q, a]) => (
                <details className="faq" key={q}>
                  <summary>{q}<span className="plus" aria-hidden="true">+</span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="acp-sec" style={{ paddingTop: 0 }}>
          <div className="wrap acp-final">
            <div className="acp-final-stripes" aria-hidden="true" />
            <div className="acp-final-copy">
              <h2 className="hd">See Your Patch Before You Pay</h2>
              <p>Free design, free mockup in 24 hours, free setup and free shipping. Orders from just 10 pieces.</p>
            </div>
            <a href="#quote" className="btn cta-main" data-cta="final_quote">Get my free quote<Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="acp-footer">
        <div className="wrap acp-footer-in">
          <Image src={withBase('/assets/logo-wide.webp')} alt={`${BUSINESS.name} logo`} width={220} height={77} />
          <div className="acp-footer-links">
            {BUSINESS.phoneTel && <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>}
            {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>}
            <a href={BUSINESS.website} target="_blank" rel="noopener">{BUSINESS.websiteLabel}</a>
            <a href={withBase('/privacy')}>Privacy Policy</a>
            <a href={withBase('/terms')}>Terms</a>
          </div>
        </div>
        <p className="acp-copy">{BUSINESS.name}. {BUSINESS.tagline}.</p>
      </footer>

      <StickyCta />
      <FunnelTracker />
    </div>
  );
}
