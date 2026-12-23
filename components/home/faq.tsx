import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeading } from "@/components/home/categories"
import { serviceStatesText } from "@/lib/service-area"

const faqs = [
  {
    q: "Which chimney size is right for my kitchen?",
    a: "Measure the width of your cooktop (or hob) and choose a chimney of the same width or slightly wider. This ensures better smoke and grease capture for cleaner, fresher air in your kitchen.",
  },
  {
    q: "How much suction power do I need?",
    a: "For most Indian home kitchens, 1000–1200 m³/hr handles daily tadka and frying well. Larger or open kitchens, and heavy cooking, benefit from 1200 m³/hr or more.",
  },
  {
    q: "Is installation included?",
    a: "Yes. Our team guides installation after delivery, including ducting advice for your kitchen layout.",
  },
  {
    q: "What is the delivery timeline?",
    a: `Most orders ship within 2–3 business days and arrive within a week. We deliver in ${serviceStatesText}.`,
  },
  {
    q: "How do I clean and maintain the chimney?",
    a: "Auto-clean models handle oil collection on their own; empty the oil cup regularly. For other models, wash the filters with warm soapy water every 2–3 weeks and wipe the body with a soft cloth.",
  },
]

// Phones show the kitchen photo above the questions; from lg up it sits to the right.
export default function Faq() {
  return (
    <section id="faq" className="grid scroll-mt-20 bg-[#F4F2EE] text-ink lg:grid-cols-[61%_39%]">
      <div className="px-5 py-12 sm:px-12 lg:py-8 lg:pl-12 lg:pr-11">
        <SectionHeading
          title="Everything before you buy."
          subtitle="Clear answers for a smoother chimney purchase."
          className="lg:[&_h2]:text-[38px] xl:[&_h2]:text-[48px] lg:[&_p]:text-xl xl:[&_p]:text-2xl"
        />

        <Accordion type="single" collapsible defaultValue="item-0" className="mt-12 border-t border-ink/15 lg:mt-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-ink/15">
              <AccordionTrigger className="py-5 text-left font-heading text-xl font-bold hover:no-underline sm:text-2xl lg:py-3 lg:text-lg xl:py-3.5 xl:text-xl [&>svg]:h-6 [&>svg]:w-6">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg lg:text-base xl:text-lg">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <Link
          href="/contact"
          data-enquire=""
          className="mt-10 inline-flex items-center gap-3 rounded-lg bg-brand px-6 py-3 text-xl lg:mt-6 font-medium text-white transition-colors hover:bg-brand-dark sm:text-2xl"
        >
          Still unsure? Talk to an expert <ArrowRight className="h-6 w-6" />
        </Link>
      </div>

      <div
        className="fade-edges max-lg:order-first min-h-[360px] bg-cover bg-[80%_center]"
        style={{ backgroundImage: "url(/images/home/faq-kitchen.webp)" }}
        role="img"
        aria-label="Vayar chimney installed in a warm Indian kitchen"
      />
    </section>
  )
}
