# ጀበና ቡና - Jebena Ethiopian Coffee Shop

## 🌍 English / አማርኛ

A modern, responsive Ethiopian coffee shop website built with Next.js, featuring complete Amharic localization and traditional Ethiopian coffee culture.

---

## 📖 English Description

**Jebena Ethiopian Coffee Shop** is a beautifully crafted web application that celebrates Ethiopian coffee culture. The site features:

- 🎨 **Modern Design** with Tailwind CSS
- 🌍 **Complete Amharic Localization** 
- ☕ **Traditional Ethiopian Coffee Theme**
- 📱 **Fully Responsive Design**
- 📝 **Functional Order & Contact Forms**
- 🎯 **Professional UI/UX**

---

## 📖 አማርኛ መግለጫ

**ጀበና ቡና** የኢትዮጵያዊ ቡና ማሽከት ዌጠምና ዘመንዘብ የተሰራጀ ዌርባሽ ነው። ይህ ድርሽ የቡና ባህልቲያን ባለማር፣ የኢትዮጵያዊ ቡና ባህልቲያን እና የአማርኛ ቋንቋ ያሳያል።

---

## 🚀 Quick Start / ፍጥነታ

### Prerequisites / የሚይፈልጉ ነገሮች

- Node.js 18+ 
- npm or yarn

### Installation / ክዋታ

```bash
# Clone the repository
git clone https://github.com/Tsedii1275/Jebena-Buna.git

# Navigate to project directory
cd Jebena-Buna

# Install dependencies
npm install

# or with yarn
yarn install
```

### Running the Project / ፕሮጀክቱን ማስከታ

```bash
# Development server
npm run dev

# or with yarn
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production / ለምርታም መገንባ

```bash
npm run build
npm start
```

---

## 🛠️ Technologies Used / የተጠቀሙ ቴክኖሎጂዎች

### Frontend / ፊሮንትኤንድ
- **Next.js 16.1.6** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### Features / ባህልቲያዎች
- **Amharic Font Support** - Noto Sans Ethiopic
- **Responsive Design** - Mobile-first approach
- **Component Architecture** - Reusable UI components
- **Form Handling** - Order and contact forms
- **Animations** - Smooth transitions and effects

---

## 📁 Project Structure / የፕሮጀክቱ አንጋፍ

```
Jebena-Buna/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with Amharic font
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── hero.tsx          # Hero section with jebena
│   ├── navbar.tsx        # Navigation with Amharic menu
│   ├── menu-section.tsx  # Coffee menu with Amharic items
│   ├── about-section.tsx # About section in Amharic
│   ├── testimonials.tsx # Customer reviews in Amharic
│   ├── order-form.tsx    # Order and contact forms
│   └── ui/               # Reusable UI components
├── public/               # Static assets
│   ├── images/           # Coffee images and jebena
│   └── icons/            # Site icons
├── lib/                  # Utilities
│   └── utils.ts          # Helper functions
└── styles/              # Styling files
    └── globals.css       # Global CSS with Amharic font
```

---

## 🎨 Key Features / ዋናናማ ባህልቲያዎች

### 🌍 Amharic Localization / የአማርኛ ቋንቋ
- **Complete UI Translation** - All text in Amharic
- **Font Support** - Noto Sans Ethiopic
- **Cultural Authenticity** - Ethiopian coffee terminology
- **Right-to-Left Support** - Proper text rendering

### ☕ Coffee Theme / የቡና ገጠም
- **Jebena Animation** - Traditional Ethiopian coffee pot
- **Coffee Bean Effects** - Floating background elements
- **Ethiopian Colors** - Cultural color palette
- **Traditional Elements** - Authentic design motifs

### 📱 Responsive Design / ሞባይል ዲዛይን
- **Mobile First** - Optimized for all devices
- **Flexible Layout** - Adapts to screen sizes
- **Touch Friendly** - Mobile interactions
- **Performance** - Fast loading times

### 📝 Interactive Forms / ኢንተራክቲቭ ፎሞሞች
- **Order Form** - Coffee ordering with Amharic fields
- **Contact Form** - Customer inquiries
- **Form Validation** - Input validation
- **Success Feedback** - Confirmation messages

---

## 🌐 Deployment / ማስተላል

### Vercel (Recommended) / ቬርሴል (የሚመከረው)

1. Push to GitHub
2. Connect repository to Vercel
3. Automatic deployment

```bash
# Deploy to Vercel
npm install -g vercel
vercel
```

### Other Platforms / ሌለረ ፕላትፎርሞች
- **Netlify**
- **AWS Amplify**
- **DigitalOcean**
- **Heroku**

---

## 🎯 Sections Overview /ክፍሎች አገላጫ

### Hero Section / ዋዳር ክፍል
- **Title:** "ፍጹም ጣዕም እና ጥራት ያለው ቡና"
- **Jebena Animation:** Traditional coffee pot
- **Call-to-Action:** Order and contact buttons
- **Coffee Beans:** Floating background elements

### Menu Section / ዝርዝር ክፍል
- **Coffee Types:** ኤስፕሬሶ, ላቴ, ካፑቺኖ, ሞካ
- **Pricing:** Ethiopian Birr (ብር)
- **Images:** Professional coffee photography
- **Order Buttons:** Interactive ordering

### About Section / ስለ እኛ ክፍል
- **Story:** Ethiopian coffee culture
- **Statistics:** Years of experience, customers, locations
- **Brand Values:** Quality, tradition, passion

### Testimonials / ግምገማዎች ክፍል
- **Customer Reviews:** ፀደይ, ሰላም
- **Authentic:** Real customer experiences
- **Ratings:** Star ratings system

---

## 🎨 Customization / ማስተካከያ

### Colors / ቀለማች
```css
/* Primary Ethiopian Colors */
--primary: #8B4513;  /* Ethiopian Brown */
--accent: #D2691E;   /* Coffee Color */
--background: #FFF8F0; /* Cream */
```

### Fonts / ፊዎት
```css
/* Amharic Font */
font-family: 'Noto Sans Ethiopic', sans-serif;
```

### Images /ስል
- **Jebena:** `/public/download-removebg-preview.png`
- **Coffee Photos:** Unsplash images
- **Icons:** Lucide React icons

---

## 🤝 Contributing / ለማስተላል

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License / ፍቃው

This project is licensed under the MIT License.

---

## 📞 Contact / እንደዚያ

- **GitHub:** [@Tsedii1275](https://github.com/Tsedii1275)
- **Project:** [Jebena-Buna](https://github.com/Tsedii1275/Jebena-Buna)
- **Live Demo:** [Deploy your site here]

---

## 🙏 Acknowledgments / ምስጌነት

- **Next.js Team** - Amazing framework
- **Tailwind CSS** - Utility-first CSS
- **Unsplash** - Beautiful coffee images
- **Ethiopian Coffee Culture** - Inspiration

---

## ☕ About Ethiopian Coffee / ስለ የኢትዮጵያ ቡና

Ethiopia is the birthplace of coffee, and the traditional Ethiopian coffee ceremony (Buna) is a cornerstone of our culture. This website celebrates that heritage by combining modern web technology with traditional Ethiopian coffee culture.

ኢትዮጵያ የቡና ልደ-ቤት ናላማ፣ እና የኢትዮጵያዊ ቡና ሥርማዓ (ቡና) የኢትዮጵያ ባህልቲያን አስተማርና ነው። ይህ ድርሽ ድርሽ ዌጠምና ዘመንዘብ የተሰራጀ ዌርባሽ በዘመንዘብ የዌርባሽ ቴክኖሎጂ እና የኢትዮጵያዊ ቡና ባህልቲያን ያሳያል።

---

**እንኳን ደህና መጡ! / Enjoy Your Coffee! ☕**
