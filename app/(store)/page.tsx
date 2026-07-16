import HeroSlider from "@/components/store/HeroSlider";
import ProductCard from "@/components/store/ProductCard";
import { getProducts } from "@/lib/services/products";
import { connectDB } from "@/lib/database/mongodb";
import { Banner } from "@/models/Banner";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Sparkles, Truck } from "lucide-react";

const CATEGORY_CARDS = [
  {
    category: "Face",
    href: "/shop?category=Face",
    title: "Complexion",
    label: "Second-skin formulas",
    image: "/images/banners/banner2.jpg",
    tone: "sand",
  },
  {
    category: "Lips",
    href: "/shop?category=Lips",
    title: "Lips",
    label: "Nudes to statement shades",
    image: "/images/banners/banner1.jpg",
    tone: "rose",
  },
  {
    category: "Eyes",
    href: "/shop?category=Eyes",
    title: "Eyes",
    label: "Soft shimmer to bold drama",
    image: "/images/banners/banner4.jpg",
    tone: "plum",
  },
];

const fallback = [
  {
    title: "THE LIP CLOUD",
    subtitle: "Soft-focus colour. Weightless confidence.",
    buttonText: "Discover the drop",
    buttonUrl: "/shop?category=Lips",
    image: "/images/banners/banner1.jpg",
  },
  {
    title: "SKIN, PERFECTED",
    subtitle: "Flexible coverage that still looks like you.",
    buttonText: "Shop complexion",
    buttonUrl: "/shop?category=Face",
    image: "/images/banners/banner2.jpg",
  },
  {
    title: "EYES ON YOU",
    subtitle: "High-impact colour for effortless expression.",
    buttonText: "Explore eyes",
    buttonUrl: "/shop?category=Eyes",
    image: "/images/banners/banner3.jpg",
  },
  {
    title: "NEW ARRIVALS",
    subtitle: "Discover the latest drops from Rabia Beauty.",
    buttonText: "Shop now",
    buttonUrl: "/shop",
    image: "/images/banners/banner4.jpg",
  },
];

export default async function Home() {
  const products = await getProducts(12);
  let banners: any[] = fallback;
  try {
    await connectDB();
    const rows = await Banner.find({ active: true }).sort({ order: 1 }).lean();
    if (rows.length) banners = JSON.parse(JSON.stringify(rows));
  } catch {}
  const spotlight = products[0];
  return (
    <main>
      <HeroSlider banners={banners} />
      <section className="container py-12 sm:py-16 md:py-24">
        <div className="section-heading flex-col sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Makeup for real beauty</p>
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl">Meet your everyday icons.</h2>
          </div>
          <Link href="/shop" className="text-link mt-4 sm:mt-0">
            Shop all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="category-editorial mt-8 sm:mt-10 md:mt-12">
          {CATEGORY_CARDS.map((c) => (
            <Category key={c.category} {...c} />
          ))}
        </div>
      </section>

      {spotlight && (
        <section className="bg-[#f0dfe1] py-12 sm:py-16 md:py-20 lg:py-24">
          <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 xl:gap-20 items-center">
            <div className="new-drop-gallery order-2 md:order-1">
              <div className="product-orbit orbit-one" />
              <div className="product-orbit orbit-two" />
              <img src={spotlight.images?.[0]} alt={spotlight.name} className="w-full h-auto" />
              <span className="new-badge">NEW DROP</span>
            </div>
            <div className="new-drop-copy order-1 md:order-2">
              <p className="eyebrow">The newest obsession</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{spotlight.name}</h2>
              <p className="price text-lg md:text-xl">
                Rs. {Number(spotlight.price).toLocaleString()}
              </p>
              <p className="lead text-sm sm:text-base md:text-lg">
                {spotlight.description || spotlight.shortDescription}
              </p>
              <div className="benefit-list mt-4 sm:mt-6">
                <span className="text-sm sm:text-base">
                  <Check /> Blendable, buildable colour
                </span>
                <span className="text-sm sm:text-base">
                  <Check /> Comfortable all-day wear
                </span>
                <span className="text-sm sm:text-base">
                  <Check /> Designed for real routines
                </span>
              </div>
              <div className="shade-row mt-4 sm:mt-6">
                <button aria-label="Rose shade" />
                <button aria-label="Nude shade" />
                <button aria-label="Berry shade" />
                <button aria-label="Caramel shade" />
              </div>
              <div className="flex flex-wrap gap-3 mt-6 sm:mt-8">
                <Link
                  className="btn btn-primary text-sm sm:text-base"
                  href={`/products/${spotlight.slug}`}
                >
                  Shop the new drop
                </Link>
                <Link className="btn btn-light text-sm sm:text-base" href="/shop">
                  View all products
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="container py-12 sm:py-16 md:py-24">
        <div className="section-heading centered flex-col items-center text-center">
          <div>
            <p className="eyebrow">Community favourites</p>
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl">Our bestsellers</h2>
            <p className="text-sm sm:text-base md:text-lg max-w-xl mx-auto">
              High-performance makeup loved for effortless application and
              flattering results.
            </p>
          </div>
        </div>
        <div className="grid-products mt-8 sm:mt-10 md:mt-12">
          {products.slice(0, 8).map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section className="container pb-12 sm:pb-16 md:pb-20">
        <div className="campaign-card campaign-nude rounded-2xl sm:rounded-3xl md:rounded-[44px] min-h-[450px] sm:min-h-[540px] md:min-h-[600px] lg:min-h-[650px] p-6 sm:p-10 md:p-14 lg:p-16 xl:p-20">
          <div className="relative z-10 max-w-xl">
            <p className="text-xs sm:text-sm md:text-base">MAKEUP FOR REAL PEOPLE</p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mt-3 sm:mt-4 md:mt-5 lg:mt-6">
              Meet the
              <br />
              <i>NUDES</i>
            </h2>
            <Link href="/shop?category=Lips" className="inline-flex items-center gap-2 mt-6 sm:mt-8 text-sm sm:text-base font-bold">
              Shop the edit <ArrowRight />
            </Link>
          </div>
           <img
             src="/images/banners/banner1.jpg"
             alt="Nude lipstick collection"
             className="absolute right-0 bottom-0 w-1/2 sm:w-3/5 md:w-3/5 h-auto object-contain"
           />
        </div>
      </section>

      <section className="container py-12 sm:py-16 md:py-24">
        <div className="shop-look-grid grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-16 xl:gap-20 items-center">
           <div className="shop-look-image relative min-h-[350px] sm:min-h-[450px] md:min-h-[540px] lg:min-h-[600px] xl:min-h-[650px] rounded-2xl sm:rounded-3xl md:rounded-[42px] overflow-hidden bg-[#eadbd7]">
              <img
                src="/images/banners/img1.jpg"
                alt="Complete Rabia Beauty look"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <button className="hotspot hot-one w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 border-4 sm:border-6 md:border-7 text-xs sm:text-sm md:text-base">1</button>
              <button className="hotspot hot-two w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 border-4 sm:border-6 md:border-7 text-xs sm:text-sm md:text-base">2</button>
              <button className="hotspot hot-three w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 border-4 sm:border-6 md:border-7 text-xs sm:text-sm md:text-base">3</button>
            </div>
           <div className="shop-look-copy py-4 sm:py-0">
             <p className="eyebrow text-xs sm:text-sm">Shop the look</p>
             <h2 className="section-title text-2xl sm:text-3xl md:text-4xl">The five-minute glow.</h2>
             <p className="text-sm sm:text-base md:text-lg">
               Build a fresh, polished look with three multitasking essentials
               chosen to blend seamlessly together.
             </p>
             <div className="look-steps mt-4 sm:mt-6">
               <span className="text-sm sm:text-base">
                 <b>01</b> Perfect the base
               </span>
               <span className="text-sm sm:text-base">
                 <b>02</b> Add soft colour
               </span>
               <span className="text-sm sm:text-base">
                 <b>03</b> Finish with glow
               </span>
             </div>
             <Link href="/shop" className="btn btn-primary mt-4 sm:mt-6 text-sm sm:text-base">
               Shop this look
             </Link>
           </div>
         </div>
      </section>

      <section className="story-band py-16 sm:py-20 md:py-24 lg:py-28">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 md:gap-16 lg:gap-20 items-center">
          <div className="max-w-xl">
            <p className="eyebrow text-xs sm:text-sm mb-3 sm:mb-4">Our philosophy</p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.95] mb-5 sm:mb-6">
              Enhance,<br />never hide.
            </h2>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white/70 mb-6 sm:mb-8">
              Rabia Beauty creates modern makeup for real faces, real routines
              and real confidence. Every product is designed to feel intuitive,
              flattering and luxurious.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-sm sm:text-base transition hover:bg-[#b76e79] hover:text-white">
              Read our story <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center backdrop-blur-sm">
              <strong className="block text-4xl sm:text-5xl md:text-6xl mb-2 sm:mb-3">20+</strong>
              <span className="text-xs sm:text-sm text-white/60 uppercase tracking-widest">Curated beauty essentials</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center backdrop-blur-sm">
              <strong className="block text-4xl sm:text-5xl md:text-6xl mb-2 sm:mb-3">100%</strong>
              <span className="text-xs sm:text-sm text-white/60 uppercase tracking-widest">Confidence-first formulas</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center backdrop-blur-sm sm:col-span-2">
              <strong className="block text-4xl sm:text-5xl md:text-6xl mb-2 sm:mb-3">PK</strong>
              <span className="text-xs sm:text-sm text-white/60 uppercase tracking-widest">Made for Pakistan</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12 sm:py-16 md:py-24">
        <div className="section-heading centered flex-col items-center text-center">
          <div>
            <p className="eyebrow text-xs sm:text-sm">Why Rabia Beauty</p>
            <h2 className="section-title text-3xl sm:text-4xl md:text-5xl">Luxury made easy.</h2>
          </div>
        </div>
        <div className="trust-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-8 md:mt-10">
          <Trust
            icon={<Truck />}
            title="Fast nationwide delivery"
            text="Reliable 3–5 working day delivery across Pakistan."
          />
          <Trust
            icon={<ShieldCheck />}
            title="Secure checkout"
            text="Protected online payments plus convenient cash on delivery."
          />
          <Trust
            icon={<Sparkles />}
            title="Beauty made personal"
            text="Thoughtful shades, textures and routines created for you."
          />
        </div>
      </section>

      <section className="container pb-12 sm:pb-16 md:pb-20 lg:pb-24">
        <div className="newsletter-card rounded-2xl sm:rounded-3xl md:rounded-[36px] p-5 sm:p-8 md:p-10 lg:p-12 xl:p-14 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center">
          <div>
            <p className="eyebrow text-xs sm:text-sm">The Rabia List</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 sm:mt-3">Get 10% off your first order.</h2>
            <p className="text-sm sm:text-base md:text-lg mt-2 sm:mt-3 md:mt-4">
              New drops, beauty tips and members-only offers—delivered
              beautifully.
            </p>
          </div>
          <form className="flex flex-col sm:flex-row gap-2 sm:gap-0">
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              className="input flex-1 min-w-0 text-sm sm:text-base"
            />
            <button type="submit" className="btn btn-primary w-full sm:w-auto text-sm sm:text-base">Join the list</button>
          </form>
        </div>
      </section>
    </main>
  );
}

function Category({
  href,
  title,
  label,
  image,
  tone,
}: {
  href: string;
  title: string;
  label: string;
  image: string;
  tone: string;
}) {
  return (
    <Link href={href} className={`category-tile ${tone}`}>
      <div>
        <p>{label}</p>
        <h3>{title}</h3>
        <span>
          Shop now <ArrowRight size={15} />
        </span>
      </div>
      <img src={image} alt={title} />
    </Link>
  );
}
function Trust({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <article className="trust-card">
      <span>{icon}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
