import { ArrowLeft, Printer } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import photo from '../assets/photo-nico.jpg'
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

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 border-b border-slate-200 pb-1.5 text-[8.6pt] font-bold tracking-[0.16em] text-slate-900 uppercase">
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[#1e3a8a]" />
      {children}
    </h2>
  )
}

function SidebarTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 border-b border-slate-200 pb-1 text-[7.8pt] font-bold tracking-[0.16em] text-slate-900 uppercase">
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[#1e3a8a]" />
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

      <article className="cv-page mx-auto my-8 w-[210mm] bg-white text-slate-800 shadow-sm print:my-0 print:shadow-none">
        <header className="px-[16mm] pt-[10mm] pb-[4mm]">
          <div className="flex items-start justify-between gap-8">
            <div className="min-w-0">
              <h1 className="font-serif text-[24pt] leading-[1.05] font-bold tracking-tight text-[#1e3a8a]">
                {profile.name}
              </h1>
              <p className="mt-2 text-[8.2pt] font-medium tracking-[0.16em] text-slate-500 uppercase">
                {profile.headline}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[7.6pt] text-slate-500">
                <span>{profile.location}</span>
                <span>{profile.phone}</span>
                <span>{profile.email}</span>
                <span>github.com/Nico-Mickael</span>
              </div>
            </div>
            <img
              src={photo}
              alt={profile.name}
              width={420}
              height={551}
              className="h-[26mm] w-[20mm] shrink-0 rounded-sm object-cover object-top ring-1 ring-slate-200"
            />
          </div>
          <div className="relative mt-4 h-px w-full bg-slate-200">
            <span aria-hidden className="absolute top-0 left-0 h-px w-12 bg-[#1e3a8a]" />
          </div>
        </header>

        <div className="grid grid-cols-[1fr_60mm] px-[16mm] pb-[10mm]">
          <main className="pr-7">
            <section>
              <SectionTitle>Expériences professionnelles</SectionTitle>
              <div className="mt-2.5 space-y-3">
                {experiences.map((experience) => (
                  <div key={experience.id} className="cv-block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[9.6pt] font-semibold text-slate-900">
                        {experience.role}
                        <span className="font-medium text-slate-600"> — {experience.company}</span>
                      </h3>
                      <span className="shrink-0 text-[8pt] font-semibold whitespace-nowrap text-[#1e3a8a]">
                        {experience.period}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8.6pt] leading-[1.45] text-slate-700 marker:text-[#1e3a8a]">
                      {experience.missions.map((mission) => (
                        <li key={mission}>{mission}</li>
                      ))}
                    </ul>
                    {experience.stack?.length ? (
                      <p className="mt-1 text-[7.6pt] leading-snug text-slate-500">
                        Stack : {experience.stack.join(' · ')}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-5">
              <SectionTitle>Projets</SectionTitle>
              <div className="mt-2.5 space-y-3">
                {projects.map((project) => (
                  <div key={project.id} className="cv-block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[9.6pt] font-semibold text-slate-900">
                        {project.name}
                        <span className="font-normal text-slate-500"> — {project.subtitle}</span>
                      </h3>
                      <span className="shrink-0 text-[8pt] font-semibold whitespace-nowrap text-[#1e3a8a]">
                        {project.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[8.6pt] leading-[1.45] text-slate-700">
                      {project.description}
                    </p>
                    <p className="mt-0.5 text-[7.6pt] leading-snug text-slate-500">
                      Stack : {project.stack.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </main>

          <aside className="border-l border-slate-200 pl-7">
            <section>
              <SidebarTitle>Profil</SidebarTitle>
              <p className="mt-2 text-[8pt] leading-[1.5] text-slate-600">{profile.summary}</p>
            </section>

            <section className="mt-4">
              <SidebarTitle>Compétences</SidebarTitle>
              <div className="mt-2 space-y-1.5">
                {cvSkillGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-[7.7pt] font-semibold text-slate-900">{group.title}</p>
                    <p className="mt-0.5 text-[7.5pt] leading-[1.4] text-slate-600">
                      {group.items.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <SidebarTitle>Formation</SidebarTitle>
              <div className="mt-2">
                {education.map((item) => (
                  <div key={item.id}>
                    <p className="text-[8.2pt] font-semibold text-slate-900">{item.degree}</p>
                    <p className="text-[7.7pt] leading-snug text-slate-600">{item.school}</p>
                    <p className="mt-0.5 text-[7.6pt] font-semibold text-[#1e3a8a]">
                      {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <SidebarTitle>Langues</SidebarTitle>
              <ul className="mt-2 space-y-1 text-[7.9pt] leading-snug text-slate-700">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-2">
                    <span>{language.name}</span>
                    <span className="text-[7.3pt] text-slate-500">{language.level}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-4">
              <SidebarTitle>Centres d’intérêt</SidebarTitle>
              <p className="mt-2 text-[7.9pt] leading-[1.5] text-slate-700">
                {interests.map((interest) => interest.label).join(' · ')}
              </p>
            </section>

            {references.length ? (
              <section className="mt-4">
                <SidebarTitle>Référence</SidebarTitle>
                <div className="mt-2">
                  {references.map((reference) => (
                    <div key={reference.name}>
                      <p className="text-[7.9pt] font-semibold text-slate-900">
                        {reference.name}
                      </p>
                      <p className="text-[7.3pt] leading-snug text-slate-600">{reference.label}</p>
                      <p className="mt-0.5 text-[7.5pt] font-medium text-[#1e3a8a]">
                        {reference.phone}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </aside>
        </div>
      </article>
    </div>
  )
}
