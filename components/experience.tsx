import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'
import { experiences } from '@/lib/portfolio-data'

export function Experience() {
  return (
    <section id="experience" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Experience" title="工作經歷" />

        <div className="relative mx-auto max-w-2xl">
          {/* 時間軸主線 */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-px bg-border md:left-1/2"
          />

          <ol className="space-y-12">
            {experiences.map((exp, index) => (
              <li
                key={exp.company}
                className={`relative pl-10 md:w-1/2 md:pl-0 ${
                  index % 2 === 0
                    ? 'md:pr-12 md:text-right'
                    : 'md:ml-auto md:pl-12'
                }`}
              >
                {/* 節點 */}
                <span
                  aria-hidden="true"
                  className={`absolute left-3 top-1.5 size-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary ${
                    index % 2 === 0
                      ? 'md:left-auto md:right-0 md:translate-x-1/2'
                      : 'md:left-0 md:-translate-x-1/2'
                  }`}
                />
                <div
                  className={`flex flex-wrap items-center gap-2 ${
                    index % 2 === 0 ? 'md:justify-end' : ''
                  }`}
                >
                  <p className="text-sm font-medium text-primary">{exp.period}</p>
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    {exp.tenure}
                  </span>
                </div>
                <div
                  className={`mt-2 flex items-center gap-3 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <span className="relative h-10 w-24 shrink-0 overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                    {exp.logo ? (
                      <Image
                        src={exp.logo}
                        alt={exp.logoAlt ?? `${exp.company} Logo`}
                        fill
                        sizes="96px"
                        className="object-contain p-1.5"
                      />
                    ) : (
                      <span className="flex size-full items-center justify-center bg-primary/10 text-lg font-bold text-primary">
                        凌
                      </span>
                    )}
                  </span>
                  <h3 className="whitespace-pre-line text-lg font-semibold leading-snug text-foreground">
                    {exp.company}
                  </h3>
                </div>
                <p className="mt-0.5 text-sm font-medium text-muted-foreground">
                  {exp.role}
                </p>
                {exp.department && (
                  <p className="mt-1 text-xs tracking-wide text-muted-foreground/80">
                    {exp.department}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
