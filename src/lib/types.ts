export interface Product {
  id: string
  name: string
  type: string
  price: number
  compareAtPrice?: number
  sku?: string
  description: string
  fullDescription?: string
  instructions?: string
  tags: string[]
  inventoryCount: number
  imageUrl: string
  pilar?: string
  familiaUX?: string
  dorUX?: string
  solucaoUX?: string
  propostaValor?: string
}
