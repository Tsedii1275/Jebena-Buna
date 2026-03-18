"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const openOrderForm = () => {
    // Dispatch custom event to trigger hero form
    window.dispatchEvent(new CustomEvent('openOrderForm'))
    setIsOpen(false)
  }

  const navLinks = [
    { href: "#home", label: "መነሻ" },
    { href: "#menu", label: "ዝርዝር" },
    { href: "#about", label: "ስለ እኛ" },
    { href: "#testimonials", label: "ግምገማዎች" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo with Jebena */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Jebena Image */}
            <img
              src="/download-removebg-preview.png"
              alt="Jebena"
              className="w-10 h-10 object-contain transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 animate-pulse-slow"
            />
            {/* Glow effect */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          <span className="font-amharic text-2xl font-semibold text-foreground tracking-tight">
            ጀበና
          </span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 text-sm font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button onClick={openOrderForm} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            ይዘዙን
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border animate-in slide-in-from-top-2 duration-200">
          <ul className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block text-muted-foreground hover:text-foreground transition-colors duration-200 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Button onClick={openOrderForm} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                ይዘዙን
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
