import { experience } from '../data/site';
import { track } from '../data/writing';
import { Reveal } from './Reveal';

export function Experience({ onOpenHistory }: { onOpenHistory: () => void }) {
  return (
    <section id="experience" className="relative py-section">
      <div className="shell">
        <div className="grid grid-cols-12 gap-x-8">
          <div className="col-span-12 lg:col-span-3">
            <Reveal>
              <p className="u-label">{experience.label}</p>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-8 lg:col-start-5">
            <Reveal>
              <h2 className="font-serif text-t6 text-ink">{experience.title}</h2>
              <p className="mt-4 max-w-[40ch] text-lead text-ink-2">{experience.intro}</p>
            </Reveal>

            <ol className="mt-12">
              {track.map((item, index) => (
                <Reveal key={item.title} delay={index * 60}>
                  <li className="track-row grid-cols-12 items-baseline border-t border-line">
                    <p className="col-span-12 font-mono text-micro uppercase tracking-[0.16em] text-ink-3 sm:col-span-3">
                      {item.when}
                    </p>
                    <div className="col-span-12 sm:col-span-6">
                      <h3 className="font-serif text-t3 text-ink">{item.title}</h3>
                      <p className="mt-2 max-w-[46ch] text-base text-ink-2">{item.desc}</p>
                    </div>
                    <p className="col-span-12 font-mono text-micro uppercase leading-relaxed tracking-[0.12em] text-green-dim sm:col-span-3 sm:text-right">
                      {item.stat}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal>
              <button type="button" onClick={onOpenHistory} className="btn mt-10">
                {experience.more} <span aria-hidden="true">↗</span>
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
