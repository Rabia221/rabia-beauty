import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <section className="story-band">
        <div className="container story-grid">
          <div>
            <p className="eyebrow">Our philosophy</p>
            <h2 className="section-title">Enhance, never hide.</h2>
            <p>
              Rabia Beauty creates modern makeup for real faces, real routines
              and real confidence. Every product is designed to feel intuitive,
              flattering and luxurious.
            </p>
            <Link href="/shop" className="text-link light">
              Shop now <ArrowRight />
            </Link>
          </div>
          <div className="story-stats">
            <span>
              <strong>20+</strong>Curated beauty essentials
            </span>
            <span>
              <strong>100%</strong>Confidence-first formulas
            </span>
            <span>
              <strong>PK</strong>Made for Pakistan
            </span>
          </div>
        </div>
      </section>

      <section className="container py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <Image
              src="/images/banners/banner2.jpg"
              alt="Rabia Beauty story"
              width={800}
              height={600}
              className="rounded-3xl w-full h-auto object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">Born in Pakistan, made for you.</h2>
            <p>
              Rabia Beauty was founded with a simple belief: makeup should feel
              as good as it looks. We craft high-performance products that work
              with your skin, not against it. From our first lipstick to our
              full complexion range, every shade and texture is designed for
              real people with real lives.
            </p>
            <p className="mt-4">
              We believe luxury doesn't have to be complicated. Clean, effective,
              and beautifully packaged—Rabia Beauty fits seamlessly into your
              everyday routine.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
