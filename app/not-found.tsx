import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-[#4f8ef7]/80">
        404
      </p>
      <h1 className="font-display mt-6 text-4xl text-white md:text-5xl">
        Page not found
      </h1>
      <p className="mt-5 text-white/50">
        That route does not exist on this static site.
      </p>
      <Link
        href="/"
        className="mt-12 inline-flex rounded-full bg-gradient-to-r from-[#4f8ef7] to-[#a259ff] px-10 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0a0a0f]"
      >
        Back home
      </Link>
    </div>
  );
}
