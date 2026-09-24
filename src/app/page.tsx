export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center text-center">
        <h1 className="pl-[0.4em] font-serif text-2xl font-light uppercase tracking-[0.4em] text-foreground sm:text-[1.75rem]">
          Domestic Science
        </h1>
        <p className="mt-5 font-serif text-base font-light text-foreground sm:text-lg">
          The art & discipline of household management.
        </p>
        <a
          href="https://www.instagram.com/domesticscience.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 pl-[0.28em] font-mono text-[11px] font-light uppercase tracking-[0.28em] text-foreground transition-opacity hover:opacity-55"
        >
          Instagram
        </a>
      </div>
    </main>
  );
}
