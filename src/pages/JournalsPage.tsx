import { useState } from 'react';
import { ArrowRight, X, Calendar, Clock, Images } from 'lucide-react';
import { journals } from '@/data/catalog';
import type { JournalEntry } from '@/data/catalog';
import { useStore } from '@/store/StoreContext';

export function JournalsPage() {
  const { navigate } = useStore();
  const [selectedJournal, setSelectedJournal] = useState<JournalEntry | null>(null);
  const [activePhoto, setActivePhoto] = useState<string>('');

  const openArticle = (entry: JournalEntry) => {
    setSelectedJournal(entry);
    setActivePhoto(entry.gallery?.[0] ?? entry.image);
  };

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-br from-forest-900 to-forest-700 p-8 text-white sm:p-10">
        <p className="eyebrow text-leaf-400">Journals</p>
        <h1 className="mt-2 font-display text-4xl font-extrabold">Field Notes & Engineering Journals</h1>
        <p className="mt-3 max-w-xl text-forest-100/80">
          Stories from the field, technical deep-dives, and deployment milestones from the FarmJADU
          team across Kolkata and West Bengal.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {journals.map((j, i) => (
          <article
            key={j.id}
            onClick={() => openArticle(j)}
            className="card group flex cursor-pointer flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl sm:flex-row"
            style={{ animation: `fade-up 0.5s ease-out ${i * 0.08}s both` }}
          >
            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-forest-100 sm:h-auto sm:w-44">
              <img
                src={j.image}
                alt={j.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {j.gallery && j.gallery.length > 1 && (
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <Images className="h-3 w-3" /> {j.gallery.length} photos
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="chip bg-leaf-100 text-leaf-700">{j.category}</span>
                <span className="text-forest-400">{j.date}</span>
                <span className="text-forest-400">· {j.readTime}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug text-forest-900">
                {j.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm text-forest-600">{j.excerpt}</p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openArticle(j);
                }}
                className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-forest-700 transition-colors group-hover:text-leaf-600"
              >
                Read more <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-dashed border-forest-200 bg-forest-50/40 p-8 text-center">
        <p className="font-semibold text-forest-800">Want the next journal in your inbox?</p>
        <p className="mt-1 text-sm text-forest-500">
          We publish new field notes every two weeks from our deployments across West Bengal.
        </p>
        <button onClick={() => navigate('about')} className="btn-primary mt-4">
          Learn about FarmJADU
        </button>
      </div>

      {/* Article Reader & Photo Gallery Modal */}
      {selectedJournal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 animate-fade-in bg-forest-950/70 backdrop-blur-sm"
            onClick={() => setSelectedJournal(null)}
          />
          <div className="relative flex max-h-[90vh] w-full max-w-3xl animate-scale-in flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-forest-100 px-6 py-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="chip bg-leaf-100 text-leaf-700">{selectedJournal.category}</span>
                <span className="inline-flex items-center gap-1 text-forest-500">
                  <Calendar className="h-3.5 w-3.5" /> {selectedJournal.date}
                </span>
                <span className="inline-flex items-center gap-1 text-forest-500">
                  <Clock className="h-3.5 w-3.5" /> {selectedJournal.readTime}
                </span>
              </div>
              <button
                onClick={() => setSelectedJournal(null)}
                className="grid h-9 w-9 place-items-center rounded-full bg-forest-50 text-forest-700 hover:bg-forest-100"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8">
              <h2 className="font-display text-2xl font-extrabold leading-tight text-forest-900 sm:text-3xl">
                {selectedJournal.title}
              </h2>

              {/* Main Visual / Active Gallery Photo */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-forest-100 bg-forest-50">
                <img
                  src={activePhoto || selectedJournal.image}
                  alt={selectedJournal.title}
                  className="max-h-96 w-full object-contain"
                />
              </div>

              {/* 4-Photo Gallery Thumbnails (when available, e.g., Rooftop Deployment) */}
              {selectedJournal.gallery && selectedJournal.gallery.length > 1 && (
                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-500">
                    Field Deployment Gallery ({selectedJournal.gallery.length} Photos — Click to view)
                  </p>
                  <div className="grid grid-cols-4 gap-3">
                    {selectedJournal.gallery.map((photoUrl, idx) => (
                      <button
                        key={photoUrl}
                        type="button"
                        onClick={() => setActivePhoto(photoUrl)}
                        className={`overflow-hidden rounded-xl border-2 transition-all ${
                          activePhoto === photoUrl
                            ? 'border-leaf-500 ring-2 ring-leaf-400/40'
                            : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={photoUrl}
                          alt={`Deployment photo ${idx + 1}`}
                          className="h-20 w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Story Paragraphs */}
              <div className="mt-6 space-y-4 text-base leading-relaxed text-forest-700">
                {selectedJournal.fullStory.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="border-t border-forest-100 px-6 py-4 text-right">
              <button onClick={() => setSelectedJournal(null)} className="btn-primary">
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}