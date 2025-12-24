import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  return (
    <main className="min-h-screen grid place-items-center bg-slate-900 text-white">
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Tailwind está funcionando 🚀
        </h1>

        <p className="text-slate-300">
          Si ves fondo oscuro y texto blanco centrado, Tailwind se está aplicando.
        </p>

        <div className="flex items-center justify-center gap-4">
          <button className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow">
            Botón primario
          </button>
          <button className="px-5 py-2.5 rounded-lg border border-slate-600 text-slate-200 hover:bg-slate-800">
            Botón secundario
          </button>
        </div>
      </section>
    </main>
  )
}




