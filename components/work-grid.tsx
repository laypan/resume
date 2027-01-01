'use client'
import { useLanguage } from '@/components/language-provider'
import { useState } from 'react'
import { practiceProjects } from '@/lib/practice-projects'
import Link from 'next/link'
import { projects, categoryLabels } from '@/lib/portfolio-data'
export function WorkGrid() {
  const { t, locale } = useLanguage()
  const l = (zh: string, en: string) => (locale === 'en' ? en : zh)

  const [active, setActive] = useState<'all' | 'css' | 'ai'>('all')
  const groups = [
    {
      id: 'css',
      title: l('手刻 CSS 時期', 'Hand-coded CSS era'),
      label: '01 / FRONTEND DEVELOPMENT',
      description: l(
        '從比比昂的跨境購物流程到企業形象網站，我用 HTML、CSS 和 JavaScript，把設計稿做成能在手機與桌機上操作的網頁。',
        'I turned designs into responsive pages with HTML, CSS and JavaScript, from shopping flows at Bibian to corporate websites.',
      ),
      count: projects.length,
    },
    {
      id: 'ai',
      title: l('應用 AI 時期', 'AI-assisted development era'),
      label: '02 / AI-ASSISTED DEVELOPMENT',
      description: l(
        '我用 AI 協助拆解需求、撰寫程式和除錯，從合併 Excel 報表到模擬飲料點餐，把日常需求做成可以直接試用的工具與互動作品。',
        'I use AI to break down requirements, write code and debug interactive prototypes, from a spreadsheet merger to a drink ordering demo.',
      ),
      count: practiceProjects.length,
    },
  ] as const
  const filters = [
    { id: 'all' as const, label: l('全部作品', 'All work') },
    ...groups.map((g) => ({ id: g.id, label: g.title })),
  ]
  const visible = groups.filter((g) => active === 'all' || active === g.id)
  const total = projects.length + practiceProjects.length
  const count = visible.reduce((sum, g) => sum + g.count, 0)
  return (
    <>
      <div
        className="work-filters"
        role="group"
        style={{ flexWrap: 'wrap' }}
        aria-label={l('篩選作品', 'Filter projects')}
      >
        {filters.map((f) => (
          <button
            type="button"
            key={f.id}
            className={active === f.id ? 'active' : ''}
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
        <span className="result-count" aria-live="polite">
          {l('顯示', 'SHOWING')} {String(count).padStart(2, '0')} /{' '}
          {String(total).padStart(2, '0')}
        </span>
      </div>
      <div className="work-groups">
        {visible.map((g) => (
          <section
            key={g.id}
            className={
              g.id === 'ai' ? 'work-group work-group-practice' : 'work-group'
            }
            aria-labelledby={'work-heading-' + g.id}
          >
            <header className="work-group-header">
              <div>
                <p className="work-group-label">{g.label}</p>
                <h3 id={'work-heading-' + g.id}>{g.title}</h3>
                <p className="work-group-description">{g.description}</p>
              </div>
              <div className="work-group-meta">
                <strong>
                  {g.count} {l('件作品', 'PROJECTS')}
                </strong>
              </div>
            </header>
            {g.id === 'ai' ? (
              <div className="project-grid practice-grid">
                {practiceProjects.map((p) => (
                  <a
                    className="project-card practice-card"
                    key={p.id}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="project-visual practice-preview">
                      <img
                        src={p.image}
                        alt={
                          l(p.title, p.titleEn) +
                          l('實際操作畫面', ' — demo screenshot')
                        }
                        loading="lazy"
                      />
                      <span className="practice-demo-label">DEMO ↗</span>
                    </div>
                    <div className="project-info">
                      <div className="project-topline">
                        <span>{l('個人練習', 'PERSONAL LAB')}</span>
                      </div>
                      <h3>{l(p.title, p.titleEn)}</h3>
                      <p>{l(p.description, p.descriptionEn)}</p>
                      <div className="project-tech">
                        {p.tech.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div className="practice-status">
                        {l(p.status, p.statusEn)}
                      </div>
                      <div className="project-cta">
                        {l('立即體驗', 'OPEN DEMO')}{' '}
                        <span aria-hidden="true">↗</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="project-grid">
                {projects.map((project, index) => (
                  <Link
                    href={'/portfolio/' + project.id}
                    className="project-card"
                    key={project.id}
                  >
                    <div className="project-visual">
                      <img
                        src={project.image}
                        loading="lazy"
                        alt={t(project.title)}
                        className={
                          project.imageFit === 'contain' ? 'contain' : ''
                        }
                      />
                      <span className="project-hover">
                        {l('查看作品', 'VIEW CASE STUDY')} ↗
                      </span>
                      <span className="visual-corner">↗</span>
                    </div>
                    <div className="project-info">
                      <div className="project-topline">
                        <span>{t(categoryLabels[project.category])}</span>
                        <span>
                          {String(index + 1).padStart(2, '0')} /{' '}
                          {String(projects.length).padStart(2, '0')}
                        </span>
                      </div>
                      <h3>
                        {t(project.title)}
                        <span>↗</span>
                      </h3>
                      <p>{t(project.description)}</p>
                      {project.role && (
                        <div className="project-role">
                          {l('專案角色 / ', 'Role / ')}
                          {t(project.role)}
                        </div>
                      )}
                      <div className="project-tech">
                        {project.tech.slice(0, 4).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div className="project-cta">
                        {l('查看作品', 'VIEW CASE STUDY')}{' '}
                        <span aria-hidden="true">↗</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
