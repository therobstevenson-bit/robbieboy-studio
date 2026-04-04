export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-zinc-500">About</p>
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Operator and builder.
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          I’m Rob Stevenson. By day, I help lead growth and operations. Outside of that, I build software products, productivity
          tools, and workflow systems designed to solve real-world friction.
        </p>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          This site is the home base for what I’m actively building—from SaaS experiments
          and niche tools to the lessons learned while shipping them.
        </p>
      </section>
    </main>
  );
}