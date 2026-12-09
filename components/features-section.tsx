"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

const services = [
  {
    id: "tax",
    number: "01",
    title: "Tax Compliance",
    description: "Clear, dependable tax return and documentation support for individuals and businesses.",
    image: "/images/tax-compliance-icon.png",
    imageAlt: "Original illustrated tax calculator and coin icon",
    items: [
      "Individual Income Tax Return",
      "Corporate Income Tax Return",
      "TIN & Return Preparation",
      "Tax Documentation",
    ],
  },
  {
    id: "vat",
    number: "02",
    title: "VAT Compliance",
    description: "Practical assistance with VAT registration, monthly returns, and orderly records.",
    image: "/images/vat-compliance-icon.png",
    imageAlt: "Original illustrated VAT checklist and calculator icon",
    items: [
      "BIN Registration Support",
      "Monthly VAT Return Preparation",
      "VAT Documentation",
      "VAT Record Maintenance",
    ],
  },
  {
    id: "accounting",
    number: "03",
    title: "Accounts Preparation",
    description: "Well-organised accounts that help you understand your records and prepare for review.",
    image: "/images/accounts-preparation-icon.png",
    imageAlt: "Original illustrated accounts review document and magnifier icon",
    items: [
      "Bookkeeping",
      "Financial Statements Preparation",
      "Bank Reconciliation",
      "Accounts Preparation for External Audit",
    ],
  },
  {
    id: "rjsc",
    number: "04",
    title: "RJSC Documentation & Filing Support",
    description: "Careful company documentation and filing support for key corporate requirements.",
    image: "/images/rjsc-filing-icon.png",
    imageAlt: "Original illustrated RJSC filing papers and courthouse icon",
    items: [
      "Company Registration Support",
      "Annual Return Filing",
      "Share and Director Change Documentation",
      "AGM and EGM Documentation",
    ],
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
      <div className="relative overflow-hidden rounded-t-[3rem] bg-slate-50 px-4 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)", backgroundSize: "24px 24px" }} />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <div className={`mx-auto mb-9 max-w-3xl text-center transition-all duration-700 sm:mb-11 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-800/10 bg-teal-900/5 px-4 py-2 text-sm font-medium text-teal-900">
              <span className="size-2 rounded-full bg-teal-700" />
              Professional support for your business
            </div>
            <h2 className="mb-3 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              Complete Business Compliance Solutions
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Practical support across tax, VAT, accounts and corporate filings—so the important details stay in order.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className={`group flex scroll-mt-32 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-teal-800/25 hover:shadow-xl sm:p-7 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: isVisible ? `${index * 90}ms` : "0ms" }}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={146}
                    height={112}
                    sizes="(max-width: 640px) 132px, 146px"
                    className="h-28 w-36 object-contain object-left"
                  />
                  <span className="pt-1 font-mono text-sm font-semibold tracking-[0.16em] text-amber-700">{service.number}</span>
                </div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-800">Corporate compliance</p>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-slate-950 sm:text-2xl">{service.title}</h3>
                <p className="mb-5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">{service.description}</p>
                <ul className="mb-6 grid flex-1 gap-x-5 gap-y-3 border-t border-slate-100 pt-5 sm:grid-cols-2" aria-label={`${service.title} services`}>
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#contact"
                  className="group/link inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-800 hover:bg-teal-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
                >
                  Explore Services
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>

          <div className={`mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-white px-6 py-6 shadow-sm transition-all duration-700 sm:flex-row sm:px-8 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
            <div className="text-center sm:text-left">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">Need a clear next step?</p>
              <h3 className="text-lg font-semibold text-slate-950 sm:text-xl">Talk through your compliance needs.</h3>
            </div>
            <Link
              href="#contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            >
              Get Consultation
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
