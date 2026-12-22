import { Reveal } from './Reveal'

export function PageHeader({ en, ja }: { en: string; ja: string }) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="text-sm font-semibold tracking-[0.4em] text-sky-500">{en}</p>
      <h1 className="text-gradient mt-3 text-4xl font-bold tracking-wide sm:text-5xl">{ja}</h1>
      <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-gradient-to-r from-sky-300 to-sky-500" />
    </Reveal>
  )
}
