export interface Review {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface Dimensions {
  width: number
  height: number
  depth: number
}

export interface Product {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
  tags?: string[]
  sku?: string
  weight?: number
  dimensions?: Dimensions
  warrantyInformation?: string
  shippingInformation?: string
  availabilityStatus?: string
  reviews?: Review[]
  returnPolicy?: string
  minimumOrderQuantity?: number
  meta?: {
    createdAt: string
    updatedAt: string
    barcode: string
    qrCode: string
  }
}

export interface Category {
  slug: string
  name: string
  url: string
  image: string
  description: string
  _id: string
  __v: number
}

export interface ProductsResponse {
  products: Product[]
  total: number
  skip: number
  limit: number
}

export interface UseProductsOptions {
  page?: number
  search?: string
  category?: string
  limit?: number
  sortBy?: keyof Product
  order?: 'asc' | 'desc'
  enabled?: boolean
}
