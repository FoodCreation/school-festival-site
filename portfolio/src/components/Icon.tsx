import { BookOpen, Camera, Code2, Coffee, Dumbbell, Film, Gamepad2, MapPin, Music, Palette, Sparkles, Utensils, type LucideProps } from 'lucide-react'
import type { IconName } from '../config/site'

const map = {
  music: Music, utensils: Utensils, film: Film, 'map-pin': MapPin, sparkles: Sparkles,
  camera: Camera, gamepad: Gamepad2, book: BookOpen, palette: Palette, code: Code2, dumbbell: Dumbbell, coffee: Coffee,
}

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name] ?? Sparkles
  return <C aria-hidden {...props} />
}
