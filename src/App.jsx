import { Layers } from 'lucide-react'
import { useSelector } from 'react-redux'
import { Route, Routes } from 'react-router'

function FoundationScreen() {
  const sessionStatus = useSelector((state) => state.auth.status)

  return (
    <main className="grid min-h-dvh place-items-center bg-[#f8f7f4] px-6 py-12 text-[#252525]" data-session-status={sessionStatus}>
      <section aria-labelledby="codebridge-title" className="w-full max-w-md rounded-2xl border border-[#d2d1ce] bg-white px-8 py-10 text-center shadow-sm sm:px-12">
        <span className="mx-auto grid size-12 place-items-center rounded-xl border border-[#d2d1ce] bg-[#efeeec]">
          <Layers aria-hidden="true" className="size-5" />
        </span>
        <h1 id="codebridge-title" className="mt-6 font-serif text-5xl tracking-tight">CodeBridge</h1>
        <p className="mt-2 text-sm font-medium text-[#4f4e4c]">Platinum Signature</p>
        <p className="mt-6 border-t border-[#e4e3e0] pt-5 text-sm text-[#4f4e4c]">Frontend foundation initialized.</p>
      </section>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FoundationScreen />} />
    </Routes>
  )
}
