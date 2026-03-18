"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

interface Testimonial {
  name: string
  role: string
  content: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: "ፀደይ",
    role: "የቡና አፍቃሪ",
    content: "ጀበና የጠዋት ልማዴን ሙሉ በሙሉ ቀይሮታል። በእያንዳንዱ ስኒ ላይ የሚደረገው ጥራትና ጥንቃቄ አስደናቂ ነው። ያለእነሱ ልዩ 'ላቴ' ቀኔን መጀመር አልችልም።",
    rating: 5,
  },
  {
    name: "ሰላም",
    role: "የአካባቢው ነጋዴ",
    content: "በከተማው ውስጥ ካሉ ምርጥ ቡናዎች አንደኛው ነው። አካባቢው ሞቅ ያለና ማራኪ ነው፣ ሰራተኞቹም ለሙያው እውነተኛ ፍቅር አላቸው። እውነተኛ ድብቅ ዕንቁ!",
    rating: 5,
  }
]

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="bg-card border-border h-full transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-8 flex flex-col h-full">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-accent text-accent" />
          ))}
        </div>
        
        {/* Quote */}
        <blockquote className="flex-1 text-card-foreground leading-relaxed mb-6">
          &ldquo;{testimonial.content}&rdquo;
        </blockquote>
        
        {/* Author */}
        <div className="border-t border-border pt-6">
          <p className="font-semibold text-card-foreground">{testimonial.name}</p>
          <p className="text-muted-foreground text-sm">{testimonial.role}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-medium text-sm tracking-widest uppercase mb-4">
            የደንበኞች ምስክርነት
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4 text-balance">
            እንግዶቻችን ምን ይላሉ?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty font-amharic">
            ጀበናን የዕለት ተዕለት ልማዳቸው ካደረጉ በሺዎች የሚቆጠሩ የቡና አፍቃሪዎች ጋር ይቀላቀሉ።
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
