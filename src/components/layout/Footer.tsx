import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import { footerQuickLinks } from "@/data/navigation";

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  X: Twitter,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bp-grid bg-navy-950 text-white">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo className="text-white" markClassName="text-white" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
            {company.description}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {company.social.map((item) => {
              const Icon = socialIcons[item.label as keyof typeof socialIcons];
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="flex size-9 items-center justify-center rounded-sm border border-white/10 text-slate-300 transition-colors duration-200 hover:border-orange-500 hover:text-orange-400"
                >
                  {Icon && <Icon className="size-4" aria-hidden="true" />}
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="bp-eyebrow text-orange-400">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {footerQuickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-slate-300 transition-colors duration-200 hover:text-orange-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="bp-eyebrow text-orange-400">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-orange-400" aria-hidden="true" />
              <span>{company.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
              <a href={`tel:${company.phoneRaw}`} className="hover:text-orange-400">
                {company.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-orange-400" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="hover:text-orange-400">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-orange-400">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-orange-400">
              Terms of Service
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
