import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  LIBRARY_FILTERS,
  libraryAssets,
  type LibraryAsset,
} from "@/data/asset-library";
import { cloudinaryImage } from "@/lib/cloudinary";

const PAGE_SIZE = 25;

const Library = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "all";
  const query = searchParams.get("q") ?? "";
  const deferredQuery = useDeferredValue(query);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<LibraryAsset | null>(null);

  const filteredAssets = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLocaleLowerCase();

    return libraryAssets.filter((asset) => {
      const inCategory = category === "all" || asset.category === category;
      if (!inCategory) return false;
      if (!normalizedQuery) return true;

      return `${asset.name} ${asset.publicId} ${asset.collectionLabel} ${asset.folder}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    });
  }, [category, deferredQuery]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, deferredQuery]);

  const updateParams = (key: string, value: string) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (!value || (key === "category" && value === "all")) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
        return next;
      },
      { replace: true },
    );
  };

  const clearFilters = () => setSearchParams({}, { replace: true });
  const visibleAssets = filteredAssets.slice(0, visibleCount);

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteNav />

      <main className="site-shell pb-24 pt-32">
        <header className="mb-12 grid gap-8 border-b border-[#333] pb-12 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.22em] text-[#777]">
              ALAZAB Collection
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Visual Library
            </h1>
          </div>
          <div className="max-w-2xl lg:pt-8">
            <p className="text-lg leading-relaxed text-[#aaa]">
              Explore material finishes, modern design studies, retail concepts
              and project references. Search the collection or filter by
              category, then open any image for a closer look.
            </p>
            <p className="mt-4 text-sm text-[#666]">
              {libraryAssets.length.toLocaleString()} curated assets · empty files excluded
            </p>
          </div>
        </header>

        <section aria-label="Library filters" className="mb-10 space-y-6">
          <div className="relative max-w-2xl">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777]"
            />
            <label htmlFor="library-search" className="sr-only">
              Search the visual library
            </label>
            <input
              id="library-search"
              type="search"
              value={query}
              onChange={(event) => updateParams("q", event.target.value)}
              placeholder="Search by material, design or reference…"
              className="h-13 w-full border border-[#333] bg-transparent py-4 pl-12 pr-4 text-sm text-white outline-none transition-colors placeholder:text-[#666] focus:border-white"
            />
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Filter by category">
            {LIBRARY_FILTERS.map((filter) => {
              const active = category === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateParams("category", filter.id)}
                  className={`min-h-11 border px-4 text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-[#333] text-[#999] hover:border-[#777] hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="text-sm text-[#777]">
            {filteredAssets.length.toLocaleString()} results
            {query && ` for “${query}”`}
          </p>
        </section>

        {visibleAssets.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {visibleAssets.map((asset) => (
              <article key={asset.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelected(asset)}
                  aria-label={`Preview ${asset.name}`}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#151515]">
                    <img
                      src={cloudinaryImage(asset.url, 600, 450)}
                      alt={asset.name}
                      loading="lazy"
                      decoding="async"
                      width="600"
                      height="450"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="pt-3">
                    <p className="mb-1 text-[10px] uppercase tracking-[0.16em] text-[#666]">
                      {asset.collectionLabel}
                    </p>
                    <h2 className="truncate text-sm font-medium text-[#ddd] transition-colors group-hover:text-white">
                      {asset.name}
                    </h2>
                  </div>
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-[#333] px-6 py-20 text-center">
            <h2 className="text-xl font-semibold">No matching assets</h2>
            <p className="mt-3 text-sm text-[#888]">
              Try a different name or browse the complete collection.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-8 min-h-11 border border-white px-6 text-xs uppercase tracking-widest transition-colors hover:bg-white hover:text-black"
            >
              Clear filters
            </button>
          </div>
        )}

        {visibleCount < filteredAssets.length && (
          <div className="mt-14 flex flex-col items-center gap-4">
            <p className="text-xs text-[#666]">
              Showing {visibleAssets.length} of {filteredAssets.length}
            </p>
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="min-h-12 border border-[#555] px-8 text-xs uppercase tracking-[0.18em] transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              Load more
            </button>
          </div>
        )}
      </main>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="max-h-[92vh] max-w-6xl overflow-y-auto border-[#333] bg-black p-0 text-white">
            <div className="grid md:grid-cols-[minmax(0,1.6fr)_minmax(260px,0.7fr)]">
              <div className="flex min-h-[320px] items-center justify-center bg-[#111] md:min-h-[70vh]">
                <img
                  src={cloudinaryImage(selected.url, 1600)}
                  alt={selected.name}
                  className="max-h-[75vh] w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-end p-7 md:p-9">
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#777]">
                  {selected.collectionLabel}
                </p>
                <DialogTitle className="text-2xl leading-tight text-white">
                  {selected.name}
                </DialogTitle>
                <DialogDescription className="mt-4 break-all text-xs leading-relaxed text-[#777]">
                  Reference: {selected.publicId}
                </DialogDescription>
                <div className="mt-8 flex gap-8 border-t border-[#333] pt-6 text-xs">
                  <div>
                    <p className="mb-1 uppercase tracking-widest text-[#666]">Format</p>
                    <p className="text-[#ccc]">{selected.format}</p>
                  </div>
                  <div>
                    <p className="mb-1 uppercase tracking-widest text-[#666]">Collection</p>
                    <p className="text-[#ccc]">{selected.folder}</p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>

      <SiteFooter />
    </div>
  );
};

export default Library;
