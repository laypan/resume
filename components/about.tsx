import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { SectionHeading } from '@/components/section-heading'
import { skills } from '@/lib/portfolio-data'

export function About() {
  return (
    <section id="about" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="About Me" title="關於我" />

        <div className="grid items-start gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-xs lg:sticky lg:top-24">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border shadow-sm">
              <Image
                src="/images/portrait.png"
                alt="Ray Pan 個人照片"
                fill
                sizes="(min-width: 1024px) 320px, 80vw"
                className="object-cover"
                priority
              />
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-foreground">
              Ray Pan
            </p>
            <p className="text-center text-sm text-muted-foreground">
              前端網頁設計師／前端工程師
            </p>
          </div>

          <div>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              我擁有超過 10
              年的網頁設計與前端開發經驗，曾服務於金融業的樂天信用卡及跨境電商比比昂，熟悉信用卡行銷活動頁、企業網站、商品頁與促銷頁面的開發維護。能將設計稿精準轉化為響應式網頁，兼顧視覺呈現、使用體驗與長期維護效率。
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Card className="border-border transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="relative mb-4 h-11 w-28 overflow-hidden rounded-lg border border-border bg-white shadow-sm">
                    <Image
                      src="/images/companies/rakuten.png"
                      alt="Rakuten 樂天 Logo"
                      fill
                      sizes="112px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    樂天集團 樂天信用卡公司
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">約 3 年</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    任職於日商樂天集團旗下的樂天信用卡公司，負責網站與行銷活動頁面的開發及維護。
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border transition-shadow hover:shadow-md">
                <CardContent className="p-6">
                  <div className="relative mb-4 h-11 w-28 overflow-hidden rounded-lg border border-border bg-white shadow-sm">
                    <Image
                      src="/images/companies/pchome.png"
                      alt="PChome Logo"
                      fill
                      sizes="112px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    網家跨境股份有限公司（比比昂）
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">超過 6 年</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    長期投入跨境電商平台的前端建置與維運，累積豐富的商品頁與活動頁開發經驗。
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                專業技能
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary hover:shadow-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
