import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-primary text-primary-foreground"
    >
      {/* 背景裝飾格線 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary-foreground/70 sm:text-sm">
          Frontend Engineer / Web Designer
        </p>
        <h1 className="text-balance text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
          Ray Pan
        </h1>
        <p className="mt-3 text-lg font-medium text-primary-foreground/90 sm:text-xl">
          前端網頁設計師／前端工程師
        </p>
        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
          擁有超過 10 年前端網站開發經驗，專注於打造專業、簡潔且具良好使用體驗的網頁作品。
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            size="lg"
            variant="secondary"
            className="h-11 bg-primary-foreground px-6 text-base text-primary hover:bg-primary-foreground/85 hover:text-primary"
            nativeButton={false}
            render={<a href="#portfolio" />}
          >
            查看作品
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
