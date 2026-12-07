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
  { title: 'Supervision & données', ids: ['monitoring', 'bd'] },
  { title: 'Outils métier', ids: ['outils'] },
].map((group) => ({
  title: group.title,
  items: group.ids.flatMap(
    (id) =>
      skillGroups.find((skillGroup) => skillGroup.id === id)?.items.map((item) => item.name) ?? [],
  ),
}))

const softSkills = [
  'Rigoureux',
  'Autonome',
  'Esprit d’analyse',
  'Sens de l’organisation',
  'Travail en équipe',
]

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 border-b border-[#dbe4ee] pb-1.5 text-[8.6pt] font-bold tracking-[0.16em] text-stone-900 uppercase">
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[#2c5d8a]" />
      {children}
    </h2>
  )
}

function SidebarTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 border-b border-[#dbe4ee] pb-1 text-[7.8pt] font-bold tracking-[0.16em] text-stone-900 uppercase">
      <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-[#2c5d8a]" />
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
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1f3a5f] px-4 text-sm font-medium text-white transition-colors hover:bg-[#162a45]"
          >
            <Printer className="h-4 w-4" />
            Imprimer / Enregistrer en PDF
          </button>
        </div>
      </div>

      <article className="cv-page mx-auto my-8 w-[210mm] bg-white text-stone-800 shadow-sm print:my-0 print:shadow-none">
        <header className="flex h-[40mm] items-center justify-between gap-8 border-b border-[#2c5d8a] bg-[#1f3a5f] px-[14mm] text-white">
          <div className="min-w-0">
            <h1 className="font-serif text-[24pt] leading-tight font-bold tracking-tight text-white">
              {profile.name}
            </h1>
            <p className="mt-1 text-[8.5pt] font-semibold tracking-[0.12em] text-[#c8d7e7] uppercase">
              {profile.headline}
            </p>
            <div className="mt-3 space-y-0.5 text-[8pt] leading-[1.5] text-[#e1e9f1]">
              <p>
                {profile.location} · {profile.phone}
              </p>
              <p>
                {profile.email} · github.com/Nico-Mickael
              </p>
            </div>
          </div>
          <img
            src={photo}
            alt={profile.name}
            width={420}
            height={551}
            className="h-[28mm] w-[21mm] shrink-0 rounded-sm border-2 border-white/80 object-cover object-top"
          />
        </header>

        <div className="grid min-h-[257mm] grid-cols-[68mm_1fr]">
          <aside className="col-start-1 row-start-1 flex flex-col border-r border-[#dbe4ee] bg-[#f3f6fa] px-6 pt-8 pb-[10mm]">
            <section>
              <SidebarTitle>Profil</SidebarTitle>
              <p className="mt-2 text-[8pt] leading-[1.5] text-stone-600">{profile.summary}</p>
            </section>

            <section className="mt-4">
              <SidebarTitle>Compétences</SidebarTitle>
              <div className="mt-2 space-y-1.5">
                {cvSkillGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-[7.7pt] font-semibold text-stone-900">{group.title}</p>
                    <p className="mt-0.5 text-[7.5pt] leading-[1.4] text-stone-600">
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
                    <p className="text-[8.2pt] font-semibold text-stone-900">{item.degree}</p>
                    <p className="text-[7.7pt] leading-snug text-stone-600">{item.school}</p>
                    <p className="mt-0.5 text-[7.6pt] font-semibold text-[#2c5d8a]">
                      {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <SidebarTitle>Langues</SidebarTitle>
              <ul className="mt-2 space-y-1 text-[7.9pt] leading-snug text-stone-700">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-2">
                    <span>{language.name}</span>
                    <span className="text-[7.3pt] text-stone-500">{language.level}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-4">
              <SidebarTitle>Centres d’intérêt</SidebarTitle>
              <p className="mt-2 text-[7.9pt] leading-[1.5] text-stone-700">
                {interests.map((interest) => interest.label).join(' · ')}
              </p>
            </section>

            <section className="mt-4">
              <SidebarTitle>Savoir-être</SidebarTitle>
              <p className="mt-2 text-[7.9pt] leading-[1.5] text-stone-700">
                {softSkills.join(' · ')}
              </p>
            </section>

            {references.length ? (
              <section className="mt-auto pt-4">
                <SidebarTitle>Référence</SidebarTitle>
                <div className="mt-2">
                  {references.map((reference) => (
                    <div key={reference.name}>
                      <p className="text-[7.9pt] font-semibold text-stone-900">{reference.name}</p>
                      <p className="text-[7.3pt] leading-snug text-stone-600">{reference.label}</p>
                      <p className="mt-0.5 text-[7.5pt] font-medium text-[#2c5d8a]">
                        {reference.phone}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </aside>

          <main className="col-start-2 row-start-1 pt-[8mm] pr-[14mm] pb-[10mm] pl-[8mm]">
            <section>
              <SectionTitle>Expériences professionnelles</SectionTitle>
              <div className="mt-2.5 space-y-3">
                {experiences.map((experience) => (
                  <div key={experience.id} className="cv-block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[9.6pt] font-semibold text-stone-900">
                        {experience.role}
                        <span className="font-medium text-stone-600"> — {experience.company}</span>
                      </h3>
                      <span className="shrink-0 text-[8pt] font-semibold whitespace-nowrap text-[#2c5d8a]">
                        {experience.period}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8.6pt] leading-[1.45] text-stone-700 marker:text-[#2c5d8a]">
                      {experience.missions.map((mission) => (
                        <li key={mission}>{mission}</li>
                      ))}
                    </ul>
                    {experience.stack?.length ? (
                      <p className="mt-1 text-[7.6pt] leading-snug text-stone-500">
                        Technologies : {experience.stack.join(' · ')}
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
                      <h3 className="text-[9.6pt] font-semibold text-stone-900">
                        {project.name}
                        <span className="font-normal text-stone-500"> — {project.subtitle}</span>
                      </h3>
                      <span className="shrink-0 text-[8pt] font-semibold whitespace-nowrap text-[#2c5d8a]">
                        {project.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[8.6pt] leading-[1.45] text-stone-700">
                      {project.description}
                    </p>
                    <p className="mt-0.5 text-[7.6pt] leading-snug text-stone-500">
                      Technologies : {project.stack.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </article>
    </div>
  )
}
