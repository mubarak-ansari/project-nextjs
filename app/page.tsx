 import React from 'react'
 
 const page = () => {
   return (
     < >
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 flex flex-col">
        

        <main className="flex-1 w-full max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 py-12">
          <section className="flex-1">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              Build beautiful experiences, faster.
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl">
              Tailwind-powered, performance-first UI components to help you ship modern web apps with confidence. Clean, responsive, and accessible out of the box.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a className="inline-flex items-center gap-3 bg-indigo-600 text-white px-5 py-3 rounded-md shadow hover:bg-indigo-700" href="#">
                Get started
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-200 text-slate-700 bg-white hover:shadow" href="#">
                Learn more
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                <div className="text-indigo-600 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M3 12h18M3 17h18" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-800">Component Library</h3>
                <p className="mt-2 text-sm text-slate-600">Reusable UI blocks designed for real apps — accessible and customizable.</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                <div className="text-emerald-500 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6M12 3v4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-800">Performance</h3>
                <p className="mt-2 text-sm text-slate-600">Optimized bundles, minimal runtime, and best practices for fast load times.</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm border border-slate-100">
                <div className="text-sky-500 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4zM4 7h.01" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-800">Developer Experience</h3>
                <p className="mt-2 text-sm text-slate-600">Type-safe patterns, great docs, and examples to get you productive quickly.</p>
              </div>
            </div>
          </section>

          <aside className="w-full lg:w-1/2">
            <div className="rounded-2xl bg-gradient-to-tr from-white to-indigo-50 p-6 shadow-xl border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="text-sm text-slate-500">Live preview</div>
                <div className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Beta</div>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-100">
                <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-700 rounded" />
                    <div>
                      <div className="text-sm font-medium">Dashboard</div>
                      <div className="text-xs text-slate-300">Overview • 3 projects</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300">Updated 2m ago</div>
                </div>

                <div className="p-4 bg-white">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 bg-slate-50 rounded">
                      <div className="text-2xl font-semibold">82%</div>
                      <div className="text-xs text-slate-500">Completion</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded">
                      <div className="text-2xl font-semibold">1.2k</div>
                      <div className="text-xs text-slate-500">Users</div>
                    </div>
                    <div className="p-3 bg-slate-50 rounded">
                      <div className="text-2xl font-semibold">$9.4k</div>
                      <div className="text-xs text-slate-500">Revenue</div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-2/3" />
                    </div>
                    <div className="mt-2 text-xs text-slate-500">Usage this month</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-sm text-slate-600">
                Quick settings and a snapshot of your data — a small taste of what's possible with MyApp.
              </div>
            </div>
          </aside>
        </main>

        <footer className="w-full border-t border-slate-100 bg-transparent">
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-600">© {new Date().getFullYear()} MyApp — Crafted with Tailwind.</div>
            <div className="flex items-center space-x-4 text-sm">
              <a className="text-slate-600 hover:text-slate-900" href="#">Privacy</a>
              <a className="text-slate-600 hover:text-slate-900" href="#">Terms</a>
              <a className="text-slate-600 hover:text-slate-900" href="#">Contact</a>
            </div>
          </div>
        </footer>
      </div>
     </ >
   )
 }
 
 export default page
 