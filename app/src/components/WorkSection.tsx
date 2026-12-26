import { projects } from '../data/projects';
import { work } from '../data/site';
import { AskMyWork } from './AskMyWork';
import { ProjectRail } from './ProjectRail';
import { Reveal } from './Reveal';

const jump = (id: string) => window.dispatchEvent(new CustomEvent('project:jump', { detail: id }));

export function WorkSection({ onOpenCase, onOpenCover }: { onOpenCase: (id: string) => void; onOpenCover: (id: string, trigger: HTMLElement) => void }) {
  return (
    <section id="work" className="relative py-section">
      <div className="shell">
        <Reveal>
          <div className="grid grid-cols-12 items-end gap-x-8 gap-y-6 border-t border-line pt-6">
            <div className="col-span-12 lg:col-span-7">
              <p className="u-label">{work.label}</p>
              <h2 className="mt-4 font-serif text-t6 text-ink">
                {`${projects.length} projects.`}
                <br />
                {work.titleRest}
                <em>{work.titleEm}</em>
                {work.titleTail}
              </h2>
            </div>
            <p className="col-span-12 max-w-[36ch] text-base text-ink-2 lg:col-span-4 lg:col-start-9">
              {work.intro}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <AskMyWork onJump={jump} />
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <div className="shell">
          <ProjectRail projects={projects} onOpenCase={onOpenCase} onOpenCover={onOpenCover} hint={work.railHint} />
        </div>
      </Reveal>
    </section>
  );
}
