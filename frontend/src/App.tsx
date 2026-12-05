import { brand } from './brand'

export function App() {
  return (
    <main className="grid min-h-screen place-content-center p-8 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">{brand.name}</h1>
      <p className="mt-3 text-slate-600">{brand.tagline}</p>
    </main>
  )
}
