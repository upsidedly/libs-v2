"use client";

import { useState } from 'react'
import { LibrariesTable } from '~/components/libraries-table'
import { LibraryRow } from '~/components/library-row'
import { Nav } from '~/components/nav'
import { libs } from '~/libraries'

const languages = [...new Set(libs.map((library) => library.language))].sort()

export default function Home() {
  const [query, setQuery] = useState('')
  const search = query.trim().toLowerCase()
  const matches = libs.filter((library) => library.name.toLowerCase().includes(search))

  return (
    <>
      <Nav searchState={setQuery} />
      <main className="mx-auto w-full max-w-screen-2xl px-4 pb-12 pt-8 sm:px-8 sm:pt-10">
        <div className="mb-8 space-y-3">
          <h1 id="top" className="scroll-mt-20 text-3xl font-bold tracking-tight sm:text-4xl">
            Discord API Library Comparisons
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            By Upsided, with comparison data from{' '}
            <a href="https://libs.advaith.io/" className="underline underline-offset-4 hover:text-foreground">Advaith</a>.
            {' '}<a href="https://github.com/Upsidedly/libs-v2" className="underline underline-offset-4 hover:text-foreground">GitHub</a>
            {' · '}<a href="https://github.com/Upsidedly/libs-v2/blob/main/src/libraries.ts" className="underline underline-offset-4 hover:text-foreground">Contribute data</a>
          </p>
        </div>
        <div className="space-y-8">
          {languages.map((language) => {
            const libraries = matches.filter((library) => library.language === language)
            if (!libraries.length) return null

            const headingId = language.toLowerCase()
            return (
              <section key={language} className="space-y-2.5">
                <h2 id={headingId} className="scroll-mt-20 text-xl font-semibold tracking-tight">
                  <a href={`#${encodeURIComponent(headingId)}`} className="hover:underline underline-offset-4">{language}</a>
                </h2>
                <LibrariesTable headingId={headingId}>
                  {libraries.map((library) => <LibraryRow library={library} key={library.name} />)}
                </LibrariesTable>
              </section>
            )
          })}
          {matches.length === 0 && <p role="status" className="text-sm text-muted-foreground">No libraries match your search.</p>}
        </div>
      </main>
    </>
  )
}
