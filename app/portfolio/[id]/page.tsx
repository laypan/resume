import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, Calendar, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProjectGallery } from '@/components/project-gallery'
import { projects } from '@/lib/portfolio-data'

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) return { title: '找不到作品 — Ray Pan' }
  return {
    title: `${project.title} — Ray Pan 作品集`,
    description: project.description,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()

  const index = projects.findIndex((p) => p.id === project.id)
  const prev = index > 0 ? projects[index - 1] : null
  const next = index < projects.length - 1 ? projects[index + 1] : null

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-primary"
          >
            Ray Pan
          </Link>
          <Button
            variant="ghost"
            className="h-10"
            nativeButton={false}
            render={<Link href="/#portfolio" />}
          >
            <ArrowLeft className="size-4" />
            返回作品集
          </Button>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-balance text-3xl font-black leading-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {project.year && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-4" />
              {project.year}
            </span>
          )}
          {project.role && (
            <span className="inline-flex items-center gap-1.5">
              <User className="size-4" />
              {project.role}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="bg-secondary text-secondary-foreground"
            >
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image || '/placeholder.svg'}
            alt={`${project.title} 主視覺`}
            className="h-full w-full object-contain"
          />
        </div>

        {project.overview && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground">專案總覽</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
          </section>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-foreground">專案重點</h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex gap-3 leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-foreground">作品畫面</h2>
            <div className="mt-4">
              <ProjectGallery images={project.gallery} title={project.title} />
            </div>
          </section>
        )}

        {project.link && (
          <div className="mt-10">
            <Button
              nativeButton={false}
              render={
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              前往實際網站
              <ArrowRight className="size-4" />
            </Button>
          </div>
        )}

        <nav className="mt-16 flex items-center justify-between gap-4 border-t border-border pt-8">
          {prev ? (
            <Link
              href={`/portfolio/${prev.id}`}
              className="group flex max-w-[45%] flex-col text-left"
            >
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                上一個作品
              </span>
              <span className="mt-1 truncate font-medium text-foreground transition-colors group-hover:text-primary">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/portfolio/${next.id}`}
              className="group flex max-w-[45%] flex-col text-right"
            >
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                下一個作品
              </span>
              <span className="mt-1 truncate font-medium text-foreground transition-colors group-hover:text-primary">
                {next.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </main>
  )
}
