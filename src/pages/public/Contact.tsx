import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSiteSettings } from '@/hooks/useSiteSettings'

function digits(s: string) {
  return s.replace(/\D/g, '')
}

export default function Contact() {
  const { settings } = useSiteSettings()

  const whatsappNumber = settings?.contact_whatsapp || '068 133 9153'
  const callNumber = settings?.contact_call || '078 662 5178'
  const email = settings?.email || 'spiritcovenantim@gmail.com'
  const locationUrl = settings?.location_url || ''

  // South Africa country code 27. Convert leading 0 to country code.
  const wa = `https://wa.me/27${digits(whatsappNumber).replace(/^0/, '')}`

  return (
    <div className="flex flex-col">
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We'd love to hear from you. Reach out through any of the channels below.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {/* WhatsApp */}
                <div className="bg-card border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">WhatsApp</h3>
                      <p className="text-muted-foreground mb-3">Send us a message on WhatsApp</p>
                      <a href={wa} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" className="w-full gap-2">
                          <MessageCircle className="h-4 w-4" />
                          {whatsappNumber}
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Call */}
                <div className="bg-card border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">Call Us</h3>
                      <p className="text-muted-foreground mb-3">Speak with us directly</p>
                      <div className="space-y-2">
                        <a
                          href={`tel:${digits(callNumber)}`}
                          className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          {callNumber}
                        </a>
                        <a
                          href={`tel:${digits(whatsappNumber)}`}
                          className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          {whatsappNumber}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-card border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground mb-3">Send us an email anytime</p>
                      <a
                        href={`mailto:${email}`}
                        className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        {email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Location */}
                <div className="bg-card border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground mb-3">Visit us at our church location</p>
                      <div className="space-y-4">
                        <a href={locationUrl || '#'} target="_blank" rel="noopener noreferrer">
                          <Button className="w-full gap-2" disabled={!locationUrl}>
                            <MapPin className="h-4 w-4" />
                            {locationUrl ? 'Get Directions' : 'Location coming soon'}
                          </Button>
                        </a>

                        {/* Embedded map */}
                        {locationUrl ? (
                          <div className="rounded-lg overflow-hidden border">
                            <iframe
                              src={locationUrl}
                              className="w-full h-64"
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                            />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Times */}
                <div className="bg-card border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-3">Service Times</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Sunday Service</span>
                          <span className="font-medium">10:00</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Midweek Service</span>
                          <span className="font-medium">TBA</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Prayer Meeting</span>
                          <span className="font-medium">TBA</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-primary text-primary-foreground rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-2">Need Prayer?</h3>
                  <p className="opacity-90 mb-4">
                    Submit a prayer request and our prayer team will intercede for you.
                  </p>
                  <a href="/prayer-request">
                    <Button variant="secondary" className="w-full">
                      Submit Prayer Request
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
