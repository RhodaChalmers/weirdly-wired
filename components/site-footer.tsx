import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
      <p>{site.name}</p>
      <p>Made by {site.maker}</p>
    </footer>
  )
}
