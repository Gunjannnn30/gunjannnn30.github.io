import { contact, footer, mailto } from '../data/site';
import { Reveal } from './Reveal';

export function Contact() {
  return (
    <section id="contact" className="relative pb-16 pt-section">
      <div className="shell">
        <Reveal>
          <div className="border-t border-line pt-6">
            <p className="u-label">{contact.label}</p>
            <h2 className="mt-4 font-serif text-t6 text-ink">{contact.title}</h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <Reveal>
              <p className="max-w-[22ch] font-serif text-t4 leading-tight text-ink-2">
                {contact.big}
                <em className="text-ink">{contact.bigEm}</em>
              </p>
              <a href={mailto} className="link-u mt-8 inline-block break-words font-serif text-t3 text-ink">
                gunjan.workbusiness@gmail.com
              </a>
              <a href={contact.phone.href} className="link-u mt-3 block w-fit font-serif text-t3 text-ink">
                {contact.phone.value}
              </a>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:col-start-10">
            <Reveal delay={80}>
              <ul className="border-t border-line">
                {[contact.phone, ...contact.links].map((link) => (
                  <li key={link.label} className="border-b border-line">
                    <a
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener"
                      className="group flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="font-mono text-micro uppercase tracking-[0.16em] text-ink-3">{link.label}</span>
                      <span className="text-sm text-ink-2 transition-colors duration-2 ease-ease group-hover:text-green">
                        {link.value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <footer className="mt-20 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-line pt-6 font-mono text-micro uppercase tracking-[0.14em] text-ink-3">
          <span>{footer.copy}</span>
          <span>{footer.updated}</span>
          <a href="#top" className="ml-auto transition-colors duration-2 ease-ease hover:text-ink">
            {footer.top}
          </a>
        </footer>
      </div>
    </section>
  );
}
