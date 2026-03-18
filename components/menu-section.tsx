"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Plus, Star } from "lucide-react"
import { useState } from "react"

interface MenuItem {
  name: string
  description: string
  price: string
  image: string
  rating: number
  reviews: number
}

const menuItems: MenuItem[] = [
  {
    name: "ኤስፕሬሶ (Espresso)",
    description: "ጠንከር ያለና ጥልቅ ጣዕም ያለው፣ በክሬማ (crema) የተለበጠ የእኛ ልዩ ቡና።",
    price: "ብር 45",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 124
  },
  {
    name: "ላቴ (Latte)",
    description: "ለስላሳ ኤስፕሬሶ፣ ከተመጣጠነ ወተትና ለሰለሰ አረፋ ጋር።",
    price: "ብር 55",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 89
  },
  {
    name: "ካፑቺኖ (Cappuccino)",
    description: "በኤስፕሬሶ፣ በወተት እና በአረፋ እኩል መጠን የተዘጋጀ ጥንታዊ የጣሊያን ጥበብ።",
    price: "ብር 50",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 156
  },
  {
    name: "ሞካ (Mocha)",
    description: "ኤስፕሬሶ፣ ምርጥ ቸኮሌት እና ለስላሳ ወተት የተቀላቀሉበት ጣፋጭ መጠጥ።",
    price: "ብር 60",
    image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 203
  }
]

function MenuCard({ item }: { item: MenuItem }) {
  const [isAdded, setIsAdded] = useState(false)

  const handleOrder = () => {
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <Card className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image */}
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4">
        <h3 className="font-sans text-xl font-semibold text-white mb-1">
          {item.name}
        </h3>
        <p className="text-gray-300 text-sm leading-snug line-clamp-3 mb-3">
          {item.description}
        </p>

        {/* Details and Button Section */}
        <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3 flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-white text-sm font-medium">{item.rating}</span>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(item.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-white text-sm">{item.reviews} Reviews</span>
          </div>

          <Button
            onClick={handleOrder}
            className={`w-full rounded-md font-semibold ${isAdded ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-gray-100'}`}
          >
            {isAdded ? 'ተጨምር' : 'አለዕኳን'}
          </Button>
        </div>
      </div>
    </Card>
  )
}

export function MenuSection() {
  return (
    <section id="menu" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-medium text-sm tracking-widest uppercase mb-4">
            የእኛ ምርጫዎች
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4 text-balance">
            በልዩ ጥንቃቄ የተዘጋጀ
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            እያንዳንዱ መጠጥ በቤታችን በሚዘጋጅ ትኩስ የቡና ቅንብር በአዲስ መልክ የሚቀርብ ነው።
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
