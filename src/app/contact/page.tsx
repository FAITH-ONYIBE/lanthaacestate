import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/data/company";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with lanthaacestate — send us a message, call our office, or visit us in person. We're here to help with properties, investments, and more.",
};

const contactDetails = [
  { icon: MapPin, label: "Office Address", value: company.address },
  { icon: Phone, label: "Phone Number", value: company.phone, href: `tel:${company.phoneRaw}` },
  { icon: Mail, label: "Email Address", value: company.email, href: `mailto:${company.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start A"
        highlight="Conversation"
        description="Have a question about a property, an investment opportunity, or a development idea? Reach out — we'd love to hear from you."
        image={images.heroContact}
        breadcrumb="Contact"
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <Reveal>
            <div className="rounded-[var(--radius-card)] border border-line-200 bg-mist-50 p-6 sm:p-10">
              <h2 className="font-display text-2xl text-navy-900 sm:text-3xl">Send Us a Message</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Fill out the form below and a member of our team will respond within one business
                day.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.05}>
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl text-navy-900 sm:text-3xl">Get In Touch</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Prefer to reach us directly? Use any of the details below — our team is
                  available during the hours listed.
                </p>
              </div>

              <ul className="space-y-5">
                {contactDetails.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-navy-900 text-orange-400">
                      <item.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-1 block text-base font-medium text-navy-900 transition-colors hover:text-orange-600"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-base font-medium text-navy-900">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="rounded-[var(--radius-card)] border border-line-200 bg-mist-50 p-6">
                <div className="flex items-center gap-3">
                  <Clock className="size-5 text-orange-500" aria-hidden="true" />
                  <h3 className="font-display text-lg text-navy-900">Working Hours</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {company.workingHours.map((slot) => (
                    <li
                      key={slot.day}
                      className="flex items-center justify-between text-sm text-slate-600"
                    >
                      <span>{slot.day}</span>
                      <span className="font-medium text-navy-900">{slot.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-mist-50 pb-20 sm:pb-28">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-line-200 shadow-[var(--shadow-card)]">
              <iframe
                src={company.mapEmbedSrc}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map showing the location of ${company.name}`}
                className="block h-[320px] w-full sm:h-[450px]"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
