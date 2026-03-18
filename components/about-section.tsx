"use client"

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=1000&fit=crop"
                alt="Coffee beans being roasted"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/10 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="inline-block text-accent font-medium text-sm tracking-widest uppercase mb-4">
              የእኛ ታሪክ
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-6 leading-tight text-balance">
              ለፍጹም ቡና ያለን ፍቅር
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed font-amharic">
              <p>
                በጀበና፣ ልዩ ቡና እንደ አንድ ጥበብ ነው የምናየው። ለሙያው ባለን ጥልቅ ክብር፣ የቡና ፍሬዎቻችንን በቀጥታ ከኢትዮጵያ፣ ከኮሎምቢያ እና ከጓቲማላ ዘላቂ እርሻዎች እናመጣለን።
              </p>
              <p>
                እያንዳንዱ የቡና ምርት የየራሱን ልዩ መዓዛና ጣዕም እንዲያወጣ በትንሽ መጠን በጥንቃቄ ይቆላል። ከመጀመሪያው እስከ መጨረሻው የጠብታ መጠጥ፣ ለጥራት ያለን ቁርጠኝነት በምናቀርበው እያንዳንዱ ስኒ ላይ ይንጸባረቃል።
              </p>
              <p>
                ባለሙያ ባሪስታዎቻችን (Baristas) የቡና አወጣጥ ጥበብን በሚገባ የሰለጠኑ ናቸው፤ ይህም ጠንከር ያለ ኤስፕሬሶም ይሁን ለስላሳ ላቴ፣ ቡናን በምርጥ ጣዕሙ እንዲያገኝ ያደርጋል።
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <span className="block font-serif text-3xl font-semibold text-foreground">12+</span>
                <span className="text-muted-foreground text-sm font-amharic">ዓመታት በልዩ ብቃት</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-semibold text-foreground">50ሺህ+</span>
                <span className="text-muted-foreground text-sm font-amharic">ደስተኛ ደንበኞች</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-semibold text-foreground">15</span>
                <span className="text-muted-foreground text-sm font-amharic">የቡና መገኛ ቦታዎች</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
