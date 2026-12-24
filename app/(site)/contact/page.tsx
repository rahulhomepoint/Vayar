import AOSInit from "@/components/aos-init"
import ContactForm from "@/components/contact-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { pageMetadata } from "@/lib/seo"
import { address, email, mapEmbed, mapHref, phoneHref, phoneText } from "@/lib/contact"

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Call ${phoneText} or write to us about kitchen chimneys, spare parts and custom orders. Vayar.in, ${address}.`,
  path: "/contact",
})

export default function ContactPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-gray-50">
      <AOSInit />
      {/* Breadcrumbs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm">
            <span className="text-gray-500">Home</span>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900 font-medium">Contact</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl">We'd love to hear from you</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card data-aos="fade-right">
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card data-aos="fade-left" data-aos-delay={0 * 100}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-red-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Our Address</h3>
                    <a
                      href={mapHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-red-600"
                    >
                      {address}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-aos="fade-left" data-aos-delay={1 * 100}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-red-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                    <a href={phoneHref} className="text-gray-600 hover:text-red-600">
                      {phoneText}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-aos="fade-left" data-aos-delay={2 * 100}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-red-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                    <a href={`mailto:${email}`} className="break-all text-gray-600 hover:text-red-600">
                      {email}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-aos="fade-left" data-aos-delay={3 * 100}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-red-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Business Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Saturday: 9:00 AM - 2:00 PM</p>
                    <p className="text-gray-600">Sunday: Closed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <Card data-aos="fade-up" data-aos-delay="400">
            <CardContent className="p-0">
              <iframe
                src={mapEmbed}
                title={`Map of ${address}`}
                loading="lazy"
                className="block h-96 w-full rounded-lg border-0 bg-gray-200"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
