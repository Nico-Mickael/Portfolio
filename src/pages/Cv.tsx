import { ArrowLeft, Globe, Mail, MapPin, Phone, Printer, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import photo from '../assets/photo-nico.jpg'
import { GithubMark } from '../components/icons/GithubMark'
import { education, interests } from '../data/education'
import { experiences } from '../data/experience'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { languages, skillGroups } from '../data/skills'
import type { Experience } from '../types'

type Reference = NonNullable<Experience['reference']>

const references: Reference[] = experiences.flatMap((experience) =>
  experience.reference ? [experience.reference] : [],
)

const contactItems = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: profile.location, href: undefined },
  { icon: GithubMark, label: 'github.com/Nico-Mickael', href: profile.github },
]

// Compact grouping for the CV sidebar so the whole resume fits on one page.
const cvSkillGroups = [
  { title: 'Systèmes & réseaux', ids: ['systemes', 'reseaux'] },
  { title: 'Cybersécurité', ids: ['securite'] },
  { title: 'Infrastructure & cloud', ids: ['infra', 'cloud'] },
  { title: 'DevOps & développement', ids: ['devops', 'dev'] },
  { title: 'Monitoring & données', ids: ['monitoring', 'bd'] },
  { title: 'Outils métier', ids: ['outils'] },
].map((group) => ({
  title: group.title,
  items: group.ids.flatMap(
    (id) =>
      skillGroups.find((skillGroup) => skillGroup.id === id)?.items.map((item) => item.name) ?? [],
  ),
}))

function SidebarTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-[7.5pt] font-bold tracking-[0.16em] text-white uppercase">
      <span className="h-[2px] w-4 rounded-full bg-teal-400" />
      {children}
    </h2>
  )
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-[8.5pt] font-bold tracking-[0.2em] text-slate-900 uppercase">
      <span className="h-[3px] w-6 rounded-full bg-teal-500" />
      {children}
    </h2>
  )
}

export function Cv() {
  return (
    <div className="min-h-screen overflow-x-auto bg-slate-100 print:overflow-visible print:bg-white">
      <div className="no-print sticky top-0 z-10 border-b border-[var(--border-subtle)] bg-[var(--surface)]">
        <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between gap-4 px-5">
          <Link
            to="/"
            className="text-muted hover:text-strong -my-2 inline-flex min-h-11 items-center gap-2 py-2 text-sm transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour au portfolio
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-brand-700 hover:bg-brand-800 inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium text-white transition-colors"
          >
            <Printer className="h-4 w-4" />
            Imprimer / Enregistrer en PDF
          </button>
        </div>
      </div>

      <article className="cv-page mx-auto my-8 w-[210mm] bg-white text-slate-700 shadow-xl shadow-slate-900/10 print:my-0 print:shadow-none">
        <div className="grid min-h-[297mm] grid-cols-[64mm_1fr]">
          {/* Sidebar */}
          <aside className="relative flex flex-col overflow-hidden bg-[#0f172a] px-[9mm] py-[9mm] text-slate-300">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2mm] bg-gradient-to-r from-teal-400 via-teal-300 to-cyan-400" />
            <div className="pointer-events-none absolute -top-24 -left-16 h-56 w-56 rounded-full bg-teal-400/15 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">
              <img
                src={photo}
                alt={profile.name}
                width={420}
                height={551}
                className="h-[29mm] w-[29mm] rounded-full object-cover object-top ring-4 ring-white/15 shadow-lg shadow-black/30"
              />
              <p className="mt-3 text-[6.8pt] font-semibold tracking-[0.3em] text-teal-300 uppercase">
                Curriculum Vitæ
              </p>
            </div>

            <section className="relative mt-4">
              <SidebarTitle>Contact</SidebarTitle>
              <ul className="mt-2 space-y-1.5">
                {contactItems.map((item) => {
                  const Icon = item.icon
                  const content = (
                    <>
                      <Icon className="mt-[1px] h-3 w-3 shrink-0 text-teal-300" />
                      <span className="break-all text-[7pt] leading-snug text-slate-300">
                        {item.label}
                      </span>
                    </>
                  )

                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="flex items-start gap-2 transition-colors hover:text-white"
                        >
                          {content}
                        </a>
                      ) : (
                        <span className="flex items-start gap-2">{content}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className="relative mt-4">
              <SidebarTitle>Compétences</SidebarTitle>
              <div className="mt-2 space-y-1.5">
                {cvSkillGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-[6.9pt] font-semibold text-white">{group.title}</p>
                    <p className="mt-0.5 text-[6.5pt] leading-[1.4] text-slate-400">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="relative mt-4">
              <SidebarTitle>Formation</SidebarTitle>
              {education.map((item) => (
                <div key={item.id} className="mt-2">
                  <p className="text-[7.4pt] font-semibold text-white">{item.degree}</p>
                  <p className="mt-0.5 text-[6.8pt] leading-snug text-teal-300">{item.school}</p>
                  <p className="mt-0.5 text-[6.5pt] text-slate-400">{item.period}</p>
                </div>
              ))}
            </section>

            <section className="relative mt-4">
              <SidebarTitle>Langues</SidebarTitle>
              <ul className="mt-2 space-y-1.5">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-2">
                    <span className="text-[7.2pt] font-medium text-slate-200">{language.name}</span>
                    <span className="text-right text-[6.5pt] tracking-wide text-teal-300 uppercase">
                      {language.level}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="relative mt-4">
              <SidebarTitle>Centres d’intérêt</SidebarTitle>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {interests.map((interest) => {
                  const Icon = interest.icon
                  return (
                    <span
                      key={interest.label}
                      className="inline-flex items-center gap-1 text-[7pt] text-slate-300"
                    >
                      <Icon className="h-3 w-3 text-teal-300" />
                      {interest.label}
                    </span>
                  )
                })}
              </div>
            </section>

            {references.length ? (
              <section className="relative mt-auto pt-4">
                <SidebarTitle>Référence</SidebarTitle>
                {references.map((reference) => (
                  <div key={reference.name} className="mt-1.5">
                    <p className="text-[7pt] font-semibold text-white">{reference.name}</p>
                    <p className="mt-0.5 text-[6.3pt] leading-snug text-slate-400">
                      {reference.label}
                    </p>
                    <p className="mt-0.5 text-[6.6pt] font-medium text-teal-300">
                      {reference.phone}
                    </p>
                  </div>
                ))}
              </section>
            ) : null}
          </aside>

          {/* Main column */}
          <main className="flex flex-col px-[10mm] py-[9mm]">
            <header className="cv-block">
              <p className="text-[7pt] font-semibold tracking-[0.26em] text-teal-600 uppercase">
                Portfolio · CV
              </p>
              <h1 className="mt-1.5 text-[24pt] leading-[1.02] font-extrabold tracking-tight text-slate-900">
                {profile.name}
              </h1>
              <p className="mt-2 text-[9pt] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                {profile.headline}
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[7.2pt] font-semibold text-teal-700 ring-1 ring-teal-100">
                <Sparkles className="h-3 w-3" />
                {profile.availability}
              </span>
              <p className="mt-3 border-l-2 border-teal-400 pl-3 text-[8.5pt] leading-[1.45] text-slate-600">
                {profile.summary}
              </p>
            </header>

            <section className="mt-3.5">
              <SectionTitle>Expériences</SectionTitle>
              <div className="mt-2.5 border-l border-slate-200 pl-4">
                {experiences.map((experience) => (
                  <div key={experience.id} className="cv-block relative pb-2.5 last:pb-0">
                    <span className="absolute top-[3px] -left-[21px] h-2 w-2 rounded-full border-2 border-white bg-teal-500 ring-1 ring-teal-200" />

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[9.5pt] font-bold text-slate-900">{experience.role}</h3>
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[6.8pt] font-semibold whitespace-nowrap text-slate-500">
                        {experience.period}
                      </span>
                    </div>

                    <p className="mt-0.5 text-[8.2pt] font-semibold text-teal-700">
                      {experience.company}
                      <span className="font-normal text-slate-400"> · {experience.contract}</span>
                    </p>

                    <ul className="mt-1 space-y-0.5">
                      {experience.missions.map((mission) => (
                        <li
                          key={mission}
                          className="flex gap-1.5 text-[7.8pt] leading-[1.4] text-slate-600"
                        >
                          <span className="mt-[0.4rem] h-1 w-1 shrink-0 rounded-full bg-slate-300" />
                          <span>{mission}</span>
                        </li>
                      ))}
                    </ul>

                    {experience.stack?.length ? (
                      <p className="mt-1 text-[6.9pt] leading-[1.4] text-slate-400">
                        <span className="font-semibold text-slate-500">Stack : </span>
                        {experience.stack.join(' · ')}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-3.5">
              <SectionTitle>Projets</SectionTitle>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="cv-block rounded-xl border border-slate-200 bg-slate-50/70 p-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-[8.7pt] font-bold text-slate-900">{project.name}</h3>
                      <span className="shrink-0 text-[6.6pt] font-semibold text-slate-400">
                        {project.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[7.2pt] font-semibold text-teal-700">
                      {project.subtitle}
                    </p>
                    <p className="mt-1 text-[7.2pt] leading-[1.35] text-slate-600">
                      {project.description}
                    </p>
                    <p className="mt-1 text-[6.2pt] leading-[1.3] text-slate-400">
                      <span className="font-semibold text-slate-500">Stack : </span>
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                ))}

                {projects.length % 2 === 1 ? (
                  <div className="cv-block flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0f172a] p-2 text-white">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[6.4pt] font-semibold tracking-[0.18em] text-teal-300 uppercase">
                          Portfolio
                        </p>
                        <Globe className="h-3 w-3 text-teal-300" />
                      </div>
                      <p className="mt-1 text-[8.6pt] font-bold text-white">
                        nicomickael.vercel.app
                      </p>
                      <p className="mt-1 text-[7.2pt] leading-[1.35] text-slate-300">
                        Retrouvez mes projets, mon parcours et mes coordonnées en ligne.
                      </p>
                    </div>
                    <p className="mt-1.5 flex items-center gap-1 text-[6.4pt] text-slate-400">
                      <GithubMark className="h-3 w-3 text-teal-300" />
                      github.com/Nico-Mickael
                    </p>
                  </div>
                ) : null}
              </div>
            </section>
          </main>
        </div>
      </article>
    </div>
  )
}
