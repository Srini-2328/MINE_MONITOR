import React from "react";

export default function PageShell({
  title,
  subtitle,
  right,
  children,
}) {
  return (
    <div className="min-h-screen bg-slate-900 text-white">

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">{title}</h1>
            {subtitle && (
              <p className="text-slate-400 text-sm">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-3">
            {right}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 pb-24">
        {children}
      </main>

    </div>
  );
}
