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

// Compact grouping so the skills column stays short and readable.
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
    <h2 className="mb-1.5 border-b border-slate-300 pb-1 text-[8.5pt] font-semibold tracking-[0.14em] text-slate-900 uppercase">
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

      <article className="cv-page mx-auto my-8 w-[210mm] bg-white px-[14mm] py-[10mm] text-slate-800 shadow-sm print:my-0 print:shadow-none">
        <header className="cv-block flex items-start justify-between gap-8 border-b border-slate-300 pb-3">
          <div className="min-w-0">
            <h1 className="text-[22pt] leading-tight font-bold tracking-tight text-slate-900">
              {profile.name}
            </h1>
            <p className="mt-1 text-[9.5pt] leading-snug font-medium text-slate-600">
              {profile.headline}
            </p>
          </div>
          <img
            src={photo}
            alt={profile.name}
            width={420}
            height={551}
            className="h-[28mm] w-[22mm] shrink-0 rounded-sm border border-slate-300 object-cover object-top"
          />
        </header>

        <div className="mt-3.5 grid grid-cols-[1.55fr_1fr] gap-8">
          <div className="space-y-2">
            <section>
              <SectionTitle>Expériences professionnelles</SectionTitle>
              <div className="space-y-2">
                {experiences.map((experience) => (
                  <div key={experience.id} className="cv-block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[9.2pt] font-semibold text-slate-900">
                        {experience.role}
                        <span className="font-normal text-slate-500">
                          {' '}
                          — {experience.company}
                        </span>
                      </h3>
                      <span className="shrink-0 text-[7.9pt] whitespace-nowrap text-slate-500">
                        {experience.period}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[8pt] leading-[1.38] text-slate-700 marker:text-slate-400">
                      {experience.missions.map((mission) => (
                        <li key={mission}>{mission}</li>
                      ))}
                    </ul>
                    {experience.stack?.length ? (
                      <p className="mt-1 text-[7.2pt] leading-snug text-slate-500">
                        Stack : {experience.stack.join(' · ')}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle>Projets</SectionTitle>
              <div className="space-y-2">
                {projects.map((project) => (
                  <div key={project.id} className="cv-block">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[9.2pt] font-semibold text-slate-900">
                        {project.name}
                        <span className="font-normal text-slate-500"> — {project.subtitle}</span>
                      </h3>
                      <span className="shrink-0 text-[7.9pt] whitespace-nowrap text-slate-500">
                        {project.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[8pt] leading-[1.38] text-slate-700">
                      {project.description}
                    </p>
                    <p className="mt-0.5 text-[7.2pt] leading-snug text-slate-500">
                      Stack : {project.stack.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-3 border-l border-slate-200 pl-6">
            <section>
              <SectionTitle>Contact</SectionTitle>
              <div className="space-y-1 text-[8pt] leading-snug text-slate-700">
                <p>{profile.location}</p>
                <p>{profile.phone}</p>
                <p className="break-all">{profile.email}</p>
                <p>github.com/Nico-Mickael</p>
              </div>
            </section>

            <section>
              <SectionTitle>Profil</SectionTitle>
              <p className="text-[8.3pt] leading-[1.5] text-slate-700">{profile.summary}</p>
            </section>

            <section>
              <SectionTitle>Compétences</SectionTitle>
              <div className="space-y-1.5">
                {cvSkillGroups.map((group) => (
                  <p key={group.title} className="text-[7.8pt] leading-[1.45] text-slate-700">
                    <span className="font-semibold text-slate-900">{group.title} : </span>
                    {group.items.join(', ')}
                  </p>
                ))}
              </div>
            </section>

            <section>
              <SectionTitle>Formation</SectionTitle>
              {education.map((item) => (
                <div key={item.id} className="cv-block">
                  <p className="text-[8.6pt] font-semibold text-slate-900">{item.degree}</p>
                  <p className="text-[8pt] leading-snug text-slate-600">{item.school}</p>
                  <p className="mt-0.5 text-[7.6pt] text-slate-500">{item.period}</p>
                </div>
              ))}
            </section>

            <section>
              <SectionTitle>Langues</SectionTitle>
              <ul className="space-y-1 text-[8pt] leading-snug text-slate-700">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-baseline justify-between gap-2">
                    <span>{language.name}</span>
                    <span className="text-[7.4pt] text-slate-500">{language.level}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionTitle>Centres d’intérêt</SectionTitle>
              <p className="text-[8pt] leading-[1.5] text-slate-700">
                {interests.map((interest) => interest.label).join(' · ')}
              </p>
            </section>

            {references.length ? (
              <section>
                <SectionTitle>Référence</SectionTitle>
                {references.map((reference) => (
                  <div key={reference.name} className="cv-block">
                    <p className="text-[8pt] font-semibold text-slate-900">{reference.name}</p>
                    <p className="text-[7.4pt] leading-snug text-slate-600">{reference.label}</p>
                    <p className="mt-0.5 text-[7.6pt] text-slate-500">{reference.phone}</p>
                  </div>
                ))}
              </section>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  )
}
