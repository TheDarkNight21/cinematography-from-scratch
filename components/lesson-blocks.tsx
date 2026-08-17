/* Structural blocks used inside lesson MDX. Server-safe. */

/** The artifact of every lesson: a shooting exercise. */
export function Drill({ children }: { children: React.ReactNode }) {
  return (
    <section className="my-10 border-l-4 border-signal bg-charcoal px-6 py-5 text-paper">
      <p className="timecode mb-3 text-signal">Drill · Go shoot</p>
      <div className="prose-film text-[0.9375rem] [&_a]:text-signal [&_blockquote]:text-paper-dim [&_code]:bg-white/10">
        {children}
      </div>
    </section>
  );
}

/** One idea worth remembering, set apart. */
export function KeyIdea({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 border border-line-paper px-6 py-4">
      <p className="timecode mb-2 text-[#6e6559]">Key idea</p>
      <div className="prose-film font-semibold">{children}</div>
    </aside>
  );
}

/** End-of-lesson recap list. */
export function Recap({ children }: { children: React.ReactNode }) {
  return (
    <section className="my-10 border-t border-line-paper pt-6">
      <p className="timecode mb-3 text-[#6e6559]">Recap</p>
      <div className="prose-film text-[0.9375rem]">{children}</div>
    </section>
  );
}

/** Further reading, credited to the canon. */
export function Books({ children }: { children: React.ReactNode }) {
  return (
    <section className="my-8">
      <p className="timecode mb-3 text-[#6e6559]">From the books</p>
      <div className="prose-film text-[0.9375rem] italic">{children}</div>
    </section>
  );
}
