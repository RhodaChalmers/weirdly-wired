import { Sparkles, Target } from 'lucide-react'
import { site } from '@/lib/site'

const items = [
  { icon: Target, title: 'What it is', body: site.whatItIs },
  { icon: Sparkles, title: 'Why it matters', body: site.whyItMatters },
]

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 id="about-heading" className="font-serif text-3xl font-semibold md:text-4xl">
          About
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-xl border border-border bg-card p-8">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                {title}
              </h3>
              <p className="mt-2 font-serif text-2xl leading-snug text-card-foreground">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
