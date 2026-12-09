"use client"

import { useEffect, useRef, useState } from "react"
import { BookOpenCheck, Building2, Calculator, FileCheck2, ArrowUpRight } from "lucide-react"

const services = [
  {
    id: "tax",
    title: "Tax",
    description: "Tax-related support for businesses and individuals, including return preparation and compliance guidance.",
    detail: "Tax support",
    icon: FileCheck2,
  },
  {
    id: "vat",
    title: "VAT",
    description: "Practical assistance with VAT registration, records, returns and ongoing compliance requirements.",
    detail: "VAT services",
    icon: BookOpenCheck,
  },
  {
    id: "accounting",
    title: "Accounting",
    description: "Organised bookkeeping and accounting support to help you maintain clear, useful business records.",
    detail: "Accounting support",
    icon: Calculator,
  },
  {
    id: "rjsc",
    title: "RJSC",
    description: "Corporate filing and company secretarial support for matters handled through the RJSC.",
    detail: "Corporate compliance",
    icon: Building2,
  },
]

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="relative z-10 scroll-mt-28">
      <div className="relative overflow-hidden rounded-t-[3rem] bg-slate-50 px-4 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)", backgroundSize: "24px 24px" }} />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <div className={`mx-auto mb-12 max-w-3xl text-center transition-all duration-1000 sm:mb-16 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-800/10 bg-teal-900/5 px-4 py-2 text-sm font-medium text-teal-900">
              <span className="size-2 rounded-full bg-teal-700" />
              Corporate and financial support
            </div>
            <h2 className="mb-5 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              The essential services behind a well-run business
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              From day-to-day records to statutory filings, find considered support for the work that keeps your business organised and compliant.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <article
                  key={service.id}
                  id={service.id}
                  className={`group scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:border-teal-800/25 hover:shadow-xl sm:p-8 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                  style={{ transitionDelay: isVisible ? `${index * 100}ms` : "0ms" }}
                >
                  <div className="mb-8 flex items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-teal-900/10 bg-teal-900/[0.06] text-teal-800 transition-colors group-hover:bg-teal-800 group-hover:text-white">
                      <Icon aria-hidden="true" className="size-5" />
                    </div>
                    <ArrowUpRight aria-hidden="true" className="size-5 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-600" />
                  </div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">{service.detail}</p>
                  <h3 className="mb-3 text-2xl font-semibold text-slate-950">{service.title}</h3>
                  <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">{service.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
