import { site } from '@/lib/site'

export function CreditsSection() {
  return (
    <section id="credits" aria-labelledby="credits-heading" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 id="credits-heading" className="text-sm font-medium uppercase tracking-wider opacity-80">
          Who made it
        </h2>
        <p className="mt-4 max-w-3xl text-balance font-serif text-3xl leading-snug md:text-5xl">
          {site.maker}, with the help of {site.helpers}.
        </p>
      </div>
    </section>
  )
}
