import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/portfolio-data'

export function Portfolio() {
  return (
    <section id="portfolio" className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Portfolio" title="作品集" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card
              key={`${project.title}-${index}`}
              className="group overflow-hidden border-border p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/portfolio/${project.id}`} className="block aspect-[3/2] overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image || '/placeholder.svg'}
                  alt={`${project.title} 封面圖片`}
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                    project.imageFit === 'contain'
                      ? 'object-contain p-3'
                      : 'object-cover'
                  }`}
                />
              </Link>
              <CardContent className="p-5">
                <h3 className="text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="bg-accent text-accent-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="mt-5 h-10 w-full bg-transparent"
                  nativeButton={false}
                  render={<Link href={`/portfolio/${project.id}`} />}
                >
                  查看作品
                  <ArrowRight className="size-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
