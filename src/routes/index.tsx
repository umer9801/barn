import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { PageShell } from "@/components/site/PageShell";
import { HeroSection } from "@/components/site/HeroSection";
import { Marquee } from "@/components/site/Marquee";
import { StorySection } from "@/components/site/StorySection";
import { SignatureFoodCard } from "@/components/site/SignatureFoodCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ContentCard } from "@/components/site/ContentCard";
import { PizzaDiscountPopup } from "@/components/site/PizzaDiscountPopup";
import { DirectOrderDiscountPopup } from "@/components/site/DirectOrderDiscountPopup";
import { DirectOrderDiscountBanner } from "@/components/site/DirectOrderDiscountBanner";
import { Clock, MapPin, Sparkles, Users, ShoppingBag, ArrowRight } from "lucide-react";
import { IMG, SIGNATURES, CONTACT } from "@/lib/site-data";
import { generateMetaTags, generateCanonicalLink, generateStructuredData, SEO_CONFIG } from "@/lib/seo-config";
import img7 from "@/assets/7.jpeg";
import img8 from "@/assets/8.jpeg";
import img9 from "@/assets/9.jpeg";
import img10 from "@/assets/10.jpeg";
import img11 from "@/assets/11.jpeg";
import img12 from "@/assets/12.jpeg";
import img13 from "@/assets/13.jpeg";
import img14 from "@/assets/14.jpeg";
import img15 from "@/assets/15.jpeg";
import img16 from "@/assets/16.jpeg";
import img17 from "@/assets/17.jpeg";
import pizza1 from "@/assets/pizza1.png";
import pizza2 from "@/assets/pizza2.png";
import pizza3 from "@/assets/pizza3.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: generateMetaTags({
      title: "Kemptville Dairy Barn — Best Ice Cream, Pizza, Burgers & Poutine Near Ottawa",
      description: "Fresh roadside food in Kemptville, ON near Ottawa. Soft serve ice cream, loaded poutine, juicy burgers, hot fresh pizza (pepperoni, cheese, Canadian, vegetarian), hot dogs, thick milkshakes. Family-owned, locally loved. 25% off pizza with direct orders. Instagram-worthy comfort food. Order for pickup or delivery through DoorDash & Valley Eats. Open 11 AM - 9 PM daily.",
      keywords: [
        "ice cream near me Ottawa", 
        "best poutine near me", 
        "burgers Kemptville Ontario", 
        "soft serve Ontario", 
        "family restaurant near Ottawa",
        "pizza near me Kemptville",
        "best pizza Ontario",
        "pepperoni pizza delivery",
        "cheese pizza Kemptville",
        "Canadian pizza",
        "all dressed pizza Ontario",
        "vegetarian pizza near me",
        "pizza delivery Kemptville",
        "fresh pizza Ontario",
        "roadside restaurant Kemptville",
        "food delivery near me Ottawa area",
        "comfort food Ontario",
        "must try restaurants Kemptville",
        "foodie spot near Ottawa",
        "Instagram worthy food",
        "local favorite restaurant",
        "cheap eats Ontario",
        "quick bites near me",
        "takeout Kemptville",
        "late night food",
        "dessert near me"
      ],
      ogTitle: "Kemptville Dairy Barn — Fresh Ice Cream, Pizza, Burgers & Poutine Near Ottawa",
      ogDescription: "Premium roadside food in Kemptville. Soft serve, pizza, poutine, burgers & shakes. 25% off pizza on direct orders! Voted local favorite.",
      canonical: "/",
    }),
    links: [generateCanonicalLink("/")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(generateStructuredData("Restaurant")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(generateStructuredData("Organization")),
      },
    ],
  }),
  // Server-side render this page
  loader: async () => {
    // This runs on the server and pre-renders content
    return {
      timestamp: new Date().toISOString(),
      serverRendered: true,
    };
  },
  component: Home,
});

const MARQUEE = ["ICE CREAM", "BURGERS", "POUTINE", "SHAKES", "FRIES", "HOT DOGS"];

const MENU_HIGHLIGHTS = [
  {
    index: "01",
    category: "PIZZA",
    title: "HOT, FRESH & MADE TO SHARE",
    description: "From classic cheese and pepperoni to Canadian, all-dressed and veggie favourites.",
    price: "From $11",
    image: pizza1,
    imageClassName: "object-contain p-5",
  },
  {
    index: "02",
    category: "BURGERS",
    title: "STACKED YOUR WAY",
    description: "Juicy patties piled with fresh toppings, melted cheese and crispy bacon.",
    price: "From $10",
    image: img8,
    imageClassName: "object-cover",
  },
  {
    index: "03",
    category: "POUTINE",
    title: "CURDS. GRAVY. NO SHORTCUTS.",
    description: "Golden fries, rich gravy and cheese curds, with loaded favourites on top.",
    price: "From $11",
    image: img12,
    imageClassName: "object-cover",
  },
];

function Home() {
  const [active, setActive] = useState(0);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);

  return (
    <PageShell>
      <PizzaDiscountPopup />
      <DirectOrderDiscountPopup />
      <HeroSection />

      {/* MARQUEE */}
      <div className="grain bg-tomato text-cream">
        <Marquee items={MARQUEE} duration={34} />
      </div>
      <DirectOrderDiscountBanner />
      <div className="grain border-y-2 border-charcoal/10 bg-cream text-charcoal">
        <Marquee items={MARQUEE} duration={40} reverse />
      </div>

      <StorySection />

      <MenuHighlightsSection />

      {/* CONTENT CARDS - WHY VISIT US */}
      <section className="bg-warm px-5 py-24 sm:px-8 lg:py-32 relative overflow-hidden">
        {/* Floating Pizza Images */}
        <motion.img
          src={pizza1}
          alt=""
          loading="lazy"
          animate={{ y: [0, -20, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 right-10 w-32 h-32 object-contain opacity-20 pointer-events-none hidden lg:block"
        />
        <motion.img
          src={pizza2}
          alt=""
          loading="lazy"
          animate={{ y: [0, 15, 0], rotate: [3, -3, 3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 w-28 h-28 object-contain opacity-20 pointer-events-none hidden lg:block"
        />
        
        <div className="mx-auto max-w-7xl relative z-10">
          <SectionHeading 
            eyebrow="Why families love us" 
            lines={["A TRADITION", "WORTH KEEPING."]} 
          />
          
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ContentCard
              icon={<Sparkles className="size-10 text-tomato" strokeWidth={2.5} />}
              title="FRESH DAILY"
              description={`"Everything made fresh, every single day. You can taste the difference." — That's our promise.`}
              variant="cream"
              delay={0}
            />
            
            <ContentCard
              icon={<Users className="size-10 text-cream" strokeWidth={2.5} />}
              title="GENERATIONS GATHER"
              description={`"I brought my kids here. Now they bring theirs." — Where memories become traditions.`}
              variant="tomato"
              delay={0.08}
            />
            
            <ContentCard
              icon={<Clock className="size-10 text-cocoa" strokeWidth={2.5} />}
              title="ALWAYS OPEN"
              description={`"When the craving hits, we're here." — 7 days a week, 11 AM to 9 PM. Rain or shine.`}
              variant="sunny"
              delay={0.16}
            />
            
            <ContentCard
              icon={<MapPin className="size-10 text-cream" strokeWidth={2.5} />}
              title="EASY TO FIND"
              description={`"Right where it's always been." — King Street, Kemptville. Your roadside tradition.`}
              variant="tomato"
              delay={0.24}
            />
          </div>
        </div>
      </section>

      {/* OUR PROMISE SECTION */}
      <section className="bg-cream px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-sm font-bold tracking-[0.3em] text-tomato"
          >
            A TRADITION SERVED FOR GENERATIONS
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hero-type mt-6 text-[10vw] leading-[0.9] text-charcoal sm:text-6xl lg:text-7xl"
          >
            WHERE MEMORIES
            <br />
            BECOME TRADITIONS.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-10 max-w-3xl space-y-6 text-lg leading-relaxed text-charcoal/80"
          >
            <p className="italic border-l-4 border-tomato pl-6 text-xl">
              "For generations, Dairy Barn & Grill has been more than just a place to enjoy great food—
              it has been a part of the community, a keeper of memories."
            </p>
            <p>
              For many families, this is where childhood memories began: sharing a meal, 
              enjoying a favourite ice cream, and spending time together. Parents who grew up 
              coming here have now brought their children and grandchildren, creating a tradition 
              that continues from one generation to the next.
            </p>
            <p className="italic border-l-4 border-tomato pl-6">
              "We take great pride in preserving the values that made us a beloved tradition—
              quality food, delicious ice cream, friendly service, and a commitment to the highest 
              standards of care."
            </p>
            <p>
              Through the years, times may have changed, but our passion for serving our community 
              has remained the same. Dairy Barn & Grill is where great food meets cherished memories, 
              and where every generation has a story to share.
            </p>
            <p className="font-display text-xl text-tomato">
              Thank you for being part of our story—and for helping us keep the tradition alive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="bg-sunny px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-sm font-bold tracking-[0.3em] text-cocoa"
            >
              THE DIFFERENCE YOU'LL TASTE
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-type mt-6 text-[10vw] leading-[0.9] text-cocoa sm:text-6xl lg:text-7xl"
            >
              WHY LOCALS
              <br />
              KEEP COMING BACK.
            </motion.h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-cream p-8 border-2 border-tomato/20"
            >
              <div className="mb-4 inline-block rounded-full bg-tomato px-4 py-2">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-cream">01</span>
              </div>
              <h3 className="hero-type mb-4 text-3xl text-charcoal">
                REAL INGREDIENTS
              </h3>
              <p className="leading-relaxed text-charcoal/80 mb-4">
                "No frozen patties. No premade sauces."
              </p>
              <p className="leading-relaxed text-charcoal/70">
                Everything from our burgers to our milkshakes starts with real, quality ingredients. 
                You can taste the difference in every bite—because quality isn't optional here.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl bg-cream p-8 border-2 border-tomato/20"
            >
              <div className="mb-4 inline-block rounded-full bg-tomato px-4 py-2">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-cream">02</span>
              </div>
              <h3 className="hero-type mb-4 text-3xl text-charcoal">
                MADE TO ORDER
              </h3>
              <p className="leading-relaxed text-charcoal/80 mb-4">
                "Your burger hits the grill when you ask for it."
              </p>
              <p className="leading-relaxed text-charcoal/70">
                We don't make anything until you order it. Your shake gets blended fresh. 
                Your fries hit the fryer hot. That's how we keep everything perfect, every time.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl bg-cream p-8 border-2 border-cocoa/20"
            >
              <div className="mb-4 inline-block rounded-full bg-cocoa px-4 py-2">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-cream">03</span>
              </div>
              <h3 className="hero-type mb-4 text-3xl text-charcoal">
                LOCALLY LOVED
              </h3>
              <p className="leading-relaxed text-charcoal/80 mb-4">
                "Over 40 years of serving Kemptville families."
              </p>
              <p className="leading-relaxed text-charcoal/70">
                Generations have grown up coming here. That kind of trust isn't given—
                it's earned, one meal at a time, one family at a time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-cream px-5 py-24 sm:px-8 lg:py-32 relative overflow-hidden">
        {/* Floating Pizza Images */}
        <motion.img
          src={pizza3}
          alt=""
          loading="lazy"
          animate={{ y: [0, -18, 0], rotate: [4, -4, 4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-5 w-36 h-36 object-contain opacity-15 pointer-events-none hidden lg:block"
        />
        <motion.img
          src={pizza1}
          alt=""
          loading="lazy"
          animate={{ y: [0, 12, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-20 w-32 h-32 object-contain opacity-15 pointer-events-none hidden lg:block"
        />
        
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-sm font-bold tracking-[0.3em] text-tomato"
            >
              WHAT OUR COMMUNITY SAYS
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-type mt-6 text-[10vw] leading-[0.9] text-charcoal sm:text-6xl lg:text-7xl"
            >
              STORIES FROM
              <br />
              OUR FAMILY.
            </motion.h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grain rounded-3xl border-2 border-tomato/30 bg-warm p-8"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl text-sunny">★</span>
                ))}
              </div>
              <p className="mb-6 text-lg leading-relaxed text-charcoal/90 italic">
                "Best soft serve in the region! My kids literally beg me to come here every weekend. 
                The loaded poutine is unreal too—I can't resist it myself!"
              </p>
              <p className="font-display text-sm font-bold tracking-wider text-tomato">
                — Sarah M., Kemptville
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grain rounded-3xl border-2 border-tomato/30 bg-warm p-8"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl text-sunny">★</span>
                ))}
              </div>
              <p className="mb-6 text-lg leading-relaxed text-charcoal/90 italic">
                "A Kemptville tradition! I've been coming since I was a kid, and now I bring my own children. 
                The burgers are always fresh and the vibe is unbeatable. This place feels like home."
              </p>
              <p className="font-display text-sm font-bold tracking-wider text-tomato">
                — Mike T., Local Family
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grain rounded-3xl border-2 border-cocoa/30 bg-warm p-8"
            >
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl text-sunny">★</span>
                ))}
              </div>
              <p className="mb-6 text-lg leading-relaxed text-charcoal/90 italic">
                "Perfect summer stop! Fresh food, genuinely friendly service, and the prices are incredibly fair. 
                The milkshakes are thick, cold, and absolutely worth the drive."
              </p>
              <p className="font-display text-sm font-bold tracking-wider text-cocoa">
                — Jessica L., Regular Customer
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section className="bg-warm px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display text-sm font-bold tracking-[0.3em] text-tomato"
            >
              CAPTURED MOMENTS
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-type mt-6 text-[10vw] leading-[0.9] text-charcoal sm:text-6xl lg:text-7xl"
            >
              MEMORIES IN
              <br />
              THE MAKING.
            </motion.h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[img7, img8, img9, pizza1, img10, img11, pizza2, img12, img13, img14, pizza3, img15, img16, img17].map((imgSrc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="aspect-square overflow-hidden rounded-2xl shadow-lg"
              >
                <img
                  src={imgSrc}
                  alt={`Dairy barn memories ${i + 7}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE ITEMS */}
      <section className="grain bg-charcoal px-5 py-24 text-cream sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Signature items" lines={["THE HEAVY", "HITTERS."]} />
          <div className="no-scrollbar mt-14 flex gap-4 overflow-x-auto pb-4 sm:gap-0 sm:overflow-visible sm:pl-8">
            {SIGNATURES.map((s, i) => (
              <SignatureFoodCard
                key={s.n}
                {...s}
                active={active === i}
                onHover={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FULL WIDTH PARALLAX */}
      <section ref={parallaxRef} className="relative flex min-h-[70svh] items-center justify-center overflow-hidden bg-cocoa px-5 py-20">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.img
            style={{ y: imgY }}
            src={IMG.barn}
            alt="Red roadside dairy barn ice cream stand"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-charcoal/40" />
        <motion.h2
          style={{ y: textY }}
          className="hero-type relative z-10 px-5 text-center text-[13vw] leading-[0.85] text-cream sm:px-8 lg:text-[8vw]"
        >
          GOOD FOOD
          <br />
          HITS DIFFERENT
          <br />
          OUT HERE.
        </motion.h2>
      </section>

    </PageShell>
  );
}

function MenuHighlightsSection() {
  return (
    <section className="bg-charcoal px-5 py-24 text-cream sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Explore our menu" lines={["FRESH FROM", "THE BARN."]} />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {MENU_HIGHLIGHTS.map((item, index) => (
            <motion.article
              key={item.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl bg-cream text-charcoal shadow-xl"
            >
              <Link
                to="/menu"
                className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tomato"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-warm">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${item.imageClassName}`}
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-cream/95 px-4 py-2 font-display text-xs font-bold tracking-[0.2em] text-charcoal">
                    {item.category}
                  </span>
                </div>
                <div className="flex min-h-64 flex-col p-6 sm:p-8">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="font-display text-xs font-bold tracking-[0.25em] text-tomato">
                      {item.index} / 03
                    </span>
                    <span className="rounded-full bg-sunny px-3 py-1 font-display text-xs font-bold text-cocoa">
                      {item.price}
                    </span>
                  </div>
                  <h3 className="hero-type text-3xl leading-tight sm:text-4xl">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-charcoal/70">{item.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.2em] text-tomato transition-all group-hover:gap-3">
                    EXPLORE THE MENU <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={CONTACT.doordashLink}
            target="_blank"
            rel="noopener noreferrer"
            className="grain group inline-flex items-center gap-3 rounded-full bg-tomato px-10 py-5 font-display text-base font-bold tracking-[0.2em] text-cream shadow-xl transition-all duration-300 hover:scale-105 hover:bg-barn"
          >
            <ShoppingBag className="size-5" />
            ORDER WITH DOORDASH
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={CONTACT.valleyEatsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="grain group inline-flex items-center gap-3 rounded-full bg-fresh px-10 py-5 font-display text-base font-bold tracking-[0.2em] text-cream shadow-xl transition-all duration-300 hover:scale-105 hover:bg-fresh/80"
          >
            <ShoppingBag className="size-5" />
            ORDER WITH VALLEY EATS
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
