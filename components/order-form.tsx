"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { X, Coffee, Phone, Mail, User, MessageSquare } from "lucide-react"

interface OrderFormData {
  name: string
  phone: string
  email: string
  orderType: string
  quantity: string
  message: string
}

interface OrderFormProps {
  isOpen: boolean
  onClose: () => void
  formType: "order" | "contact"
}

export function OrderForm({ isOpen, onClose, formType }: OrderFormProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    name: "",
    phone: "",
    email: "",
    orderType: "",
    quantity: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitted(true)
    setIsSubmitting(false)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: "",
        phone: "",
        email: "",
        orderType: "",
        quantity: "",
        message: ""
      })
      onClose()
    }, 3000)
  }

  const handleInputChange = (field: keyof OrderFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Form Modal - Clean Center Style */}
      <div className="relative bg-background rounded-xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-300">
        <Card className="border-0 shadow-none">
          <CardHeader className="relative pb-4">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                {formType === "order" ? (
                  <Coffee className="w-5 h-5 text-primary" />
                ) : (
                  <MessageSquare className="w-5 h-5 text-primary" />
                )}
              </div>
              <CardTitle className="font-amharic text-xl">
                {formType === "order" ? "ቡናዎን ይዘዙ" : "እኛን ይምሉን"}
              </CardTitle>
            </div>
          </CardHeader>
          
          <CardContent className="pt-0">
            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-amharic text-lg font-semibold text-green-600 mb-2">
                  {formType === "order" ? "ትዕዛዝዎ ተቀበለ!" : "መልእክቱን ተቀበለን!"}
                </h3>
                <p className="text-muted-foreground font-amharic">
                  {formType === "order" 
                    ? "በቅጽት እናልመክርዎታለን" 
                    : "ቅጽት እንመለሳለን"
                  }
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium font-amharic flex items-center gap-2">
                    <User className="w-4 h-4" />
                    ሙሉ ስም
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="ስምዎን ያስገቡ"
                    required
                    className="font-amharic"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium font-amharic flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    ስልክ ቁጥር
                  </label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+251 9X XXX XXXX"
                    required
                    className="font-amharic"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium font-amharic flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    ኢሜይል
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="email@example.com"
                    required
                    className="font-amharic"
                  />
                </div>

                {/* Order Type (only for order form) */}
                {formType === "order" && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-medium font-amharic flex items-center gap-2">
                        <Coffee className="w-4 h-4" />
                        የቡና ዓይነት
                      </label>
                      <select
                        value={formData.orderType}
                        onChange={(e) => handleInputChange("orderType", e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md bg-background font-amharic"
                        required
                      >
                        <option value="">ይምረጡ</option>
                        <option value="espresso">ኤስፕሬሶ</option>
                        <option value="latte">ላቴ</option>
                        <option value="cappuccino">ካፑቺኖ</option>
                        <option value="mocha">ሞካ</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium font-amharic">
                        ብዛት
                      </label>
                      <Input
                        type="number"
                        value={formData.quantity}
                        onChange={(e) => handleInputChange("quantity", e.target.value)}
                        placeholder="1"
                        min="1"
                        required
                        className="font-amharic"
                      />
                    </div>
                  </>
                                        )}

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-medium font-amharic">
                    {formType === "order" ? "ተጨማማሪ መረጃ" : "መልእክት"}
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder={formType === "order" 
                      ? "ልዩ ጥያቄዎችዎን ያስገቡ..." 
                      : "መልእክትዎን ይጻፉ..."
                    }
                    rows={4}
                    className="font-amharic resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-amharic"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      በማይገባል...
                    </div>
                  ) : (
                    formType === "order" ? "ቡናዎን ይዘዙ" : "መልእክት ይላኩ"
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
