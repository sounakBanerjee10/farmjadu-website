import { useState } from 'react';
import { GraduationCap, Users } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import type { Course, CourseMode } from '@/data/catalog';
import { CourseCard } from '@/components/CourseCard';
import { DetailsModal } from '@/components/DetailsModal';

const MODE_FILTERS: ('All' | CourseMode)[] = ['All', 'Online', 'Hybrid', 'Offline'];

export function CoursesPage() {
  const { liveCourses } = useStore();
  const [modeFilter, setModeFilter] = useState<'All' | CourseMode>('All');
  const [detailCourse, setDetailCourse] = useState<Course | null>(null);

  const filtered = liveCourses.filter((c) => {
    if (modeFilter === 'All') return true;
    const modes = c.availableModes?.length ? c.availableModes : [c.mode];
    return modes.includes(modeFilter);
  });

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-br from-forest-900 via-forest-800 to-tech-800 p-8 text-white sm:p-10">
        <span className="chip border border-leaf-400/30 bg-leaf-500/15 text-leaf-300">
          <GraduationCap className="h-3 w-3" /> FarmJADU Technical Academy
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold">
          Hands-on Engineering &amp; Automation Courses
        </h1>
        <p className="mt-3 max-w-2xl text-forest-100/85">
          Practical training in electronics prototyping, MATLAB simulation, and industrial PLC
          automation—guided by instrumentation &amp; control researchers and industry engineers.
        </p>

        {/* Live Seat Availability Bar */}
        <div className="mt-6 flex flex-wrap gap-3">
          {liveCourses.map((c) => (
            <div
              key={c.id}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs backdrop-blur"
            >
              <Users className="h-3.5 w-3.5 text-leaf-300" />
              <span className="font-semibold text-white">{c.title.split('&')[0].trim()}:</span>
              <span className="font-extrabold text-leaf-300">{c.seats} seats left</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mode Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {MODE_FILTERS.map((m) => (
            <button
              key={m}
              onClick={() => setModeFilter(m)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                modeFilter === m
                  ? 'bg-forest-800 text-white shadow-sm'
                  : 'border border-forest-200 bg-white text-forest-700 hover:border-forest-400'
              }`}
            >
              {m === 'Hybrid' ? 'Hybrid (Online + Offline)' : m}
            </button>
          ))}
        </div>
        <p className="text-xs font-semibold text-forest-500">
          Showing {filtered.length} {filtered.length === 1 ? 'course' : 'courses'} · Live seat counts updated
        </p>
      </div>

      {/* Courses Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {filtered.map((c, i) => (
          <CourseCard key={c.id} course={c} index={i} onDetails={setDetailCourse} />
        ))}
      </div>

      <DetailsModal course={detailCourse} onClose={() => setDetailCourse(null)} />
    </div>
  );
}