import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#09080C] px-6 pt-24 text-center">
      <div className="max-w-md">
        <p className="eyebrow text-[#C3A2F7]">404</p>
        <h1 className="font-display mt-3 text-4xl font-medium tracking-[-0.015em] text-white sm:text-5xl">
          This chapter isn’t here yet.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-white/60">
          The page or story you’re looking for may have moved or hasn’t been written yet.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#09080C] transition-all hover:scale-[1.03] hover:bg-[#F3EEFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/stories"
            className="glass-outline-btn rounded-full px-5 py-2.5 text-[13.5px] font-medium text-white"
          >
            Browse Stories
          </Link>
        </div>
      </div>
    </main>
  );
}
