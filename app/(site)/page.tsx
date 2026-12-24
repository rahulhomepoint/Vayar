import Hero from "@/components/home/hero"
import Categories from "@/components/home/categories"
import PartsSlider from "@/components/home/parts-slider"
import FeaturedChimneys from "@/components/home/featured-chimneys"
import WhyVayar from "@/components/home/why-vayar"
import QuoteForm from "@/components/home/quote-form"
import Testimonial from "@/components/home/testimonial"
import Reviews from "@/components/home/reviews"
import Faq from "@/components/home/faq"
import ClosingCta from "@/components/home/closing-cta"
import SectionBlend from "@/components/home/section-blend"
import JsonLd from "@/components/json-ld"
import { listProducts } from "@/lib/catalogue"
import { pageMetadata, storeData } from "@/lib/seo"
import { serviceStatesText } from "@/lib/service-area"

export const metadata = pageMetadata({
  title: "Kitchen Chimneys & Spare Parts Online | Vayar.in",
  description: `Buy kitchen chimneys made in India, chimney spare parts, pipes and custom fabrication. Cash on delivery in ${serviceStatesText}.`,
  path: "/",
  wholeTitle: true,
})

// Blend colours are each section's background colour; photo layers fade into it at their edges (.fade-edges).
export default async function HomePage() {
  const [chimneys, parts] = await Promise.all([listProducts("chimney"), listProducts("part")])
  return (
    <main>
      <JsonLd data={storeData} />
      <Hero />
      <SectionBlend from="#221D19" to="#F0F0EE" />
      <Categories />
      <SectionBlend from="#F0F0EE" to="#141519" />
      <FeaturedChimneys chimneys={chimneys} />
      <SectionBlend from="#141519" to="#1B1E22" />
      <WhyVayar />
      <SectionBlend from="#1B1E22" to="#F0F0EE" />
      <PartsSlider parts={parts} />
      <SectionBlend from="#F0F0EE" to="#EF5112" />
      <QuoteForm />
      <SectionBlend from="#EF5112" to="#F6F1EA" />
      <Testimonial />
      <Reviews />
      <SectionBlend from="#F6F1EA" to="#F4F2EE" />
      <Faq />
      <SectionBlend from="#F4F2EE" to="#2A201B" />
      <ClosingCta />
    </main>
  )
}
