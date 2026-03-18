"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { CoffeeBeanAnimation } from "./coffee-bean-animation"
import { OrderForm } from "./order-form"

function CoffeeBeanIcon() {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="currentColor"
      className="w-8 h-10"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 0C5.373 0 0 6.268 0 14c0 7.732 5.373 14 12 14s12-6.268 12-14C24 6.268 18.627 0 12 0zm0 26c-5.514 0-10-5.383-10-12S6.486 2 12 2s10 5.383 10 12-4.486 12-10 12z"
        opacity="0.8"
      />
      <path
        d="M12 4c-4.411 0-8 4.486-8 10s3.589 10 8 10c.552 0 1-.448 1-1s-.448-1-1-1c-3.309 0-6-3.589-6-8s2.691-8 6-8c.552 0 1-.448 1-1s-.448-1-1-1z"
        opacity="0.4"
      />
      <path
        d="M12 8c0 .552.448 1 1 1 1.654 0 3 1.794 3 4s-1.346 4-3 4c-.552 0-1 .448-1 1s.448 1 1 1c2.757 0 5-2.691 5-6s-2.243-6-5-6c-.552 0-1 .448-1 1z"
        opacity="0.6"
      />
    </svg>
  )
}

export function Hero() {
  const [orderFormOpen, setOrderFormOpen] = useState(false)
  const [contactFormOpen, setContactFormOpen] = useState(false)

  const openOrderForm = () => setOrderFormOpen(true)
  const openContactForm = () => setContactFormOpen(true)
  const closeForms = () => {
    setOrderFormOpen(false)
    setContactFormOpen(false)
  }

  // Listen for custom event from navbar
  useEffect(() => {
    const handleOpenOrderForm = () => setOrderFormOpen(true)
    
    window.addEventListener('openOrderForm', handleOpenOrderForm)
    
    return () => {
      window.removeEventListener('openOrderForm', handleOpenOrderForm)
    }
  }, [])
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-secondary/30" />
      
      {/* Floating coffee beans */}
      <CoffeeBeanAnimation />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Jebena Image in Hero */}
        <span className="inline-block text-accent font-medium text-sm tracking-widest uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          ለጥራት ቡና ያለን ፍቅር
        </span>
        
        {/* Title with Jebena */}
        <div className="relative flex items-center justify-center mb-6">
          {/* Jebena Image - Absolutely Positioned Outside */}
          <div className="absolute -left-58 md:-left-38 w-40 h-40 md:w-48 md:h-48 flex items-center justify-center animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
            <img
              src="/download-removebg-preview.png"
              alt="Jebena"
              className="w-36 h-36 md:w-44 md:h-44 object-contain transition-all duration-700 animate-bounce-slow"
            />
            {/* Glow effect */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse-slow" />
          </div>
          
          {/* Main Title - Centered */}
          <h1 className="font-amharic text-5xl md:text-7xl lg:text-8xl font-semibold text-foreground leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 text-balance">
            ፍጹም ጣዕም እና ጥራት ያለው ቡና
          </h1>
        </div>
        
        <div className="space-y-2 text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 text-pretty">
          <p className="font-amharic text-center">
            ልዩ የቡና ተሞክሮ እዚህ ይጀምራል። እያንዳንዱን የቡና ፍሬ በጥንቃቄና በፍላጎት እናዘጋጃለን፤ ለዚህም ከመላው ዓለም የተመረጡ ምርጥ የቡና ዝርያዎችን እንጠቀማለን።
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
          <Button
            onClick={openOrderForm}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-base font-medium transition-all hover:scale-105"
          >
            ይዘዙን
          </Button>
          <Button
            onClick={openContactForm}
            variant="outline"
            size="lg"
            className="border-primary text-foreground hover:bg-primary hover:text-primary-foreground px-8 py-6 text-base font-medium transition-all"
          >
            እኛን ይምሉን
          </Button>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="text-muted-foreground/60 animate-pulse-slow">
          <CoffeeBeanIcon />
        </div>
      </div>

      {/* Order Forms */}
      <OrderForm 
        isOpen={orderFormOpen} 
        onClose={closeForms} 
        formType="order" 
      />
      <OrderForm 
        isOpen={contactFormOpen} 
        onClose={closeForms} 
        formType="contact" 
      />
    </section>
  )
}
