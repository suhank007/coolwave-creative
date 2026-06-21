export interface Product {
  id: number
  name: string
  type: 'tower' | 'desk' | 'pedestal' | 'portable' | 'bladeless' | 'wall'
  price: number
  originalPrice: number
  description: string
  badge?: string
  badgeHeat?: boolean
  features: string[]
  stockLabel: string
  stockCritical: boolean
}

export type PaymentMethod = 'cod' | 'card'

export interface OrderFormData {
  fullName: string
  phone: string
  email: string
  address: string
  city: string
  payment: PaymentMethod
}

export interface OrderFormErrors {
  fullName?: string
  phone?: string
  email?: string
  address?: string
  city?: string
}
