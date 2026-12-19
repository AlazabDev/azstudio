import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/hero";
import { CardGrid } from "@/components/card-grid";
import { SiteNav } from "@/components/site-nav";
import { imageAt, projects } from "@/data/projects";
import { SiteFooter } from "@/components/site-footer";
import { cloudinaryImage } from "@/lib/cloudinary";

const featuredFinishes = [
  {
    name: "Alcazar Beige",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1797581395/alcazar-beige_yelbyn.jpg",
  },
  {
    name: "Amazonia Techlam",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1797581381/amazonia-techlam-1_be7rjf.jpg",
  },
  {
    name: "Calacatta White",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1797581405/calacatta-white-web-1_kbglom.jpg",
  },
  {
    name: "Natural Wood",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1774578227/azw-101_gumcg3.jpg",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <Hero
        videoSrc="https://videos.pexels.com/video-files/32348751/13800839_1920_1080_30fps.mp4"
        posterSrc={imageAt(projects[0].image, 2400)}
        headlineTop="Where the"
        headlineMasked="light falls"
      />

      <main>
        <CardGrid cards={projects} />

        <section className="border-t border-[#333] bg-black text-white">
          <div className="site-shell grid gap-12 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24 lg:py-28">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.22em] text-[#777]">
                The ALAZAB Collection
              </p>
              <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                Materials and ideas, all in one place.
              </h2>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#999]">
                Browse marble, wood finishes, modern design studies and project
                references from our complete visual library.
              </p>
              <Link
                to="/library"
                className="mt-8 inline-flex min-h-12 items-center gap-3 border border-white px-6 text-xs uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-black"
              >
                Explore visual library
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {featuredFinishes.map((finish) => (
                <Link
                  key={finish.name}
                  to="/library?category=marble"
                  className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                  aria-label={`Explore finishes like ${finish.name}`}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#151515]">
                    <img
                      src={cloudinaryImage(finish.image, 500, 667)}
                      alt={finish.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <p className="mt-3 text-xs text-[#888] transition-colors group-hover:text-white">
                    {finish.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Index;
