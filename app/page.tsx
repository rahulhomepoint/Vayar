import Hero from "@/components/home/hero"
import Categories from "@/components/home/categories"
import FeaturedChimneys from "@/components/home/featured-chimneys"
import WhyVayar from "@/components/home/why-vayar"
import QuoteForm from "@/components/home/quote-form"
import Testimonial from "@/components/home/testimonial"
import Faq from "@/components/home/faq"
import ClosingCta from "@/components/home/closing-cta"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedChimneys />
      <WhyVayar />
      <QuoteForm />
      <Testimonial />
      <Faq />
      <ClosingCta />
    </main>
  )
}
