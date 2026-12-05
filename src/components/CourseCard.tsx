import { useState } from 'react';
import { GraduationCap, Clock, Wifi, MapPin, ShoppingBag, Award, Users, Layers } from 'lucide-react';
import type { Course, CourseMode } from '@/data/catalog';
import { formatINR } from '@/data/catalog';
import { useStore } from '@/store/StoreContext';

interface Props {
  course: Course;
  onDetails: (c: Course) => void;
  index?: number;
}

export function CourseCard({ course, onDetails, index = 0 }: Props) {
  const { addToCart } = useStore();
  const modes = course.availableModes?.length ? course.availableModes : [course.mode];
  const isMultiMode = modes.length > 1;
  const [selectedMode, setSelectedMode] = useState<CourseMode>(
    isMultiMode ? 'Hybrid' : course.mode
  );

  const isFull = course.seats <= 0;
  const isLowSeats = course.seats > 0 && course.seats < 10;

  const modeBadgeLabel = isMultiMode
    ? 'Online · Hybrid · Offline'
    : course.modeDetail;

  const chosenModeLabel =
    selectedMode === 'Hybrid'
      ? 'Hybrid (Online + Offline)'
      : selectedMode === 'Offline'
      ? 'Offline (In-Person)'
      : 'Online (Live + Recorded)';

  return (
    <article
      className="card group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl"
      style={{ animation: `fade-up 0.5s ease-out ${index * 0.08}s both` }}
    >
      <div className="relative h-44 overflow-hidden bg-forest-100">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/35 to-transparent" />
        <span
          className={`absolute left-3 top-3 chip ${
            isMultiMode
              ? 'bg-forest-900/90 text-leaf-300 ring-1 ring-leaf-400/40'
              : course.mode === 'Online'
              ? 'bg-tech-500 text-white'
              : 'bg-accent-500 text-white'
          } shadow-sm`}
        >
          {isMultiMode ? (
            <Layers className="h-3 w-3" />
          ) : course.mode === 'Online' ? (
            <Wifi className="h-3 w-3" />
          ) : (
            <MapPin className="h-3 w-3" />
          )}
          {modeBadgeLabel}
        </span>

        {/* Available Seats Badge */}
        <span
          className={`absolute bottom-2.5 right-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-md backdrop-blur-sm ${
            isFull
              ? 'bg-red-600 text-white'
              : isLowSeats
              ? 'bg-amber-500 text-white'
              : 'bg-white/95 text-forest-900'
          }`}
        >
          <Users className="h-3 w-3" />
          {isFull ? 'Batch Full' : `${course.seats} seats available`}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-forest-500">
          <Clock className="h-3.5 w-3.5" /> {course.duration}
          <span className="text-forest-300">·</span>
          <GraduationCap className="h-3.5 w-3.5" /> {course.topics.length} modules
        </div>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-forest-900">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-forest-600">{course.description}</p>

        {/* 3-Mode Selector when course supports multiple modes */}
        {isMultiMode && (
          <div className="mt-3 rounded-xl border border-forest-100 bg-forest-50/70 p-2.5">
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-forest-500">
              Select Delivery Mode (All 3 Available):
            </p>
            <div className="grid grid-cols-3 gap-1">
              {modes.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSelectedMode(m)}
                  className={`rounded-lg py-1.5 text-[11px] font-bold transition-all ${
                    selectedMode === m
                      ? 'bg-forest-800 text-white shadow-sm'
                      : 'bg-white text-forest-700 hover:bg-forest-100'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-700 ring-1 ring-amber-200">
            <Award className="h-3 w-3" /> Certificate of Completion
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="font-display text-2xl font-extrabold text-leaf-600">
            {formatINR(course.fee)}
          </span>
          <span className="text-xs font-semibold text-forest-600">
            {isFull ? '0 seats left' : `${course.seats} seats open`}
          </span>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            onClick={() => onDetails(course)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest-200 bg-white px-3 py-2 text-xs font-semibold text-forest-800 transition-colors hover:border-forest-400 hover:bg-forest-50"
          >
            View Details
          </button>
          <button
            disabled={isFull}
            onClick={() =>
              addToCart({
                kind: 'course',
                id: course.id,
                name: course.title,
                price: course.fee,
                image: course.image,
                meta: chosenModeLabel,
              })
            }
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-leaf-500 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-leaf-600 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> {isFull ? 'Full' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </article>
  );
}