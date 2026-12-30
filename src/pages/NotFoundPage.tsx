import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#070709] px-6 pt-24 text-center">
      <div className="max-w-md">
        <p className="eyebrow text-[#F0B26A]">404</p>
        <h1 className="font-display mt-3 text-4xl font-normal text-[#F5F5F7] sm:text-5xl">
          This chapter isn’t here yet.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#8E8E98]">
          The page or story you’re looking for may have moved or hasn’t been written yet.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#F0B26A] px-5 py-2.5 text-sm font-semibold text-[#070709] hover:bg-[#F5C387]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/stories"
            className="rounded-full border border-[#F5F5F7]/20 px-5 py-2.5 text-sm font-medium text-[#F5F5F7] hover:border-[#F0B26A]"
          >
            Browse Stories
          </Link>
        </div>
      </div>
    </main>
  );
}
