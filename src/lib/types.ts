export type HairType = 'Liso' | 'Ondulado' | 'Cacheado' | 'Crespo' | 'Quimicamente Tratado'
export type ProductTag =
  | 'Hidratação'
  | 'Nutrição'
  | 'Reconstrução'
  | 'Vegano'
  | 'Sem Sulfatos'
  | 'Brilho'
  | 'Anti-frizz'

export interface Product {
  id: string
  name: string
  type: HairType
  price: number
  compareAtPrice?: number
  sku?: string
  description: string
  fullDescription?: string
  instructions?: string
  ingredients?: string
  tags: ProductTag[]
  inventoryCount: number
  imageUrl: string
}
