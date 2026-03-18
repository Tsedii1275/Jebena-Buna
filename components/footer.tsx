"use client"

import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react"

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
]

const navLinks = [
  { href: "#home", label: "ቤት" },
  { href: "#menu", label: "ዝርዝር" },
  { href: "#about", label: "ስለ" },
  { href: "#testimonials", label: "ግምገማዎች" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center border border-primary-foreground/20">
                <span className="font-amharic text-xl font-bold">ጀ</span>
              </div>
              <span className="font-amharic text-2xl font-semibold tracking-tight">
                ጀበና
              </span>
            </a>
            <p className="text-primary-foreground/70 leading-relaxed mb-6">
              ከ2012 ዓ.ም ጀምሮ የተለየ የቡና ልምግቢያዎችን በማዘጋጅ ላይ። እያንዳንዱ የቡና ጋላ የፍቅርና ጥራት ታሪክ ይናገራል።
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-6 font-amharic">ፈጣኚ አገናኞች</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-6 font-amharic">ክፍት የሥራ ሰዓታት</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li className="flex justify-between">
                <span className="font-amharic">ሰኞ - አርብ</span>
                <span>7:00 ጠዋት - 8:00 ምሽት</span>
              </li>
              <li className="flex justify-between">
                <span className="font-amharic">ቅዳሜ</span>
                <span>8:00 ጠዋት - 9:00 ምሽት</span>
              </li>
              <li className="flex justify-between">
                <span className="font-amharic">እሁድ</span>
                <span>8:00 ጠዋት - 6:00 ምሽት</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6 font-amharic">ያግኙን</h4>
            <ul className="space-y-4 text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span className="font-amharic">123 የቡና መንገድ<br />ዳውንታውን፣ CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <span>hello@jebena.coffee</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} ጀበና ቡና። መብቱ በህግ የተጠበቀ ነው።
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/50">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
