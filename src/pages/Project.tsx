import { useParams, Link } from "react-router-dom";
import { projects, imageAt } from "@/data/projects";
import { CardGrid } from "@/components/card-grid";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

const Project = () => {
  const { id } = useParams<{ id: string }>();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  if (!project) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium mb-4">Project not found</h1>
          <Link to="/" className="text-muted-foreground hover:text-white transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const count = projects.length;
  const neighbors =
    count >= 3
      ? [projects[(index - 1 + count) % count], projects[(index + 1) % count]]
      : [];
  const title = project.titleMasked.replace("\n", " ").replace(".", "");

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNav />

      <div className="w-full aspect-[16/9] max-h-[70vh] overflow-hidden bg-[#111]">
        <img
          src={imageAt(project.image, 2400)}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <main>
        <div className="site-shell py-16">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-sm">
                <li>
                  <Link
                    to="/"
                    className="inline-flex h-11 items-center text-[#666] transition-colors hover:text-white"
                  >
                    Work
                  </Link>
                </li>
                <li aria-hidden className="text-[#444]">/</li>
                <li className="text-[#aaa]" aria-current="page">{title}</li>
              </ol>
            </nav>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
              {title}
            </h1>

            <dl className="flex flex-wrap gap-x-12 gap-y-6 mb-12 text-sm border-b border-[#333] pb-8">
              <div>
                <dt className="text-[#666] uppercase tracking-widest text-xs mb-1">Collection</dt>
                <dd className="text-white">{project.discipline}</dd>
              </div>
              <div>
                <dt className="text-[#666] uppercase tracking-widest text-xs mb-1">Service</dt>
                <dd className="text-white">{project.service}</dd>
              </div>
            </dl>

            <p className="text-[#aaa] text-lg leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        <section aria-labelledby="project-gallery" className="site-shell pb-20">
          <div className="mb-8 flex items-end justify-between border-t border-[#333] pt-8">
            <h2 id="project-gallery" className="text-2xl font-semibold tracking-tight">
              Project Gallery
            </h2>
            <p className="text-xs uppercase tracking-widest text-[#666]">
              {project.gallery.length} views
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {project.gallery.map((image, galleryIndex) => (
              <div
                key={image}
                className={`overflow-hidden bg-[#111] ${galleryIndex === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}
              >
                <img
                  src={imageAt(image, galleryIndex === 0 ? 2000 : 1200)}
                  alt={`${title} — view ${galleryIndex + 1}`}
                  loading={galleryIndex === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
            ))}
          </div>
        </section>

        {neighbors.length > 0 && (
          <div className="border-t border-[#333]">
            <div className="site-shell py-10">
              <h2 className="text-xs text-[#666] uppercase tracking-widest mb-6">More Projects</h2>
            </div>
            <CardGrid cards={neighbors} />
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
};

export default Project;
