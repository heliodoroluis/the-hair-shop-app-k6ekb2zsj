import { supabase } from '@/lib/supabase/client'
import { Database } from '@/lib/supabase/types'
import { Product } from '@/lib/types'

type ProductRow = Database['public']['Tables']['products']['Row']

function mapProduct(row: ProductRow): Product {
  const tagsList = row.Tags
    ? row.Tags.split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    : []

  return {
    id: row.Artigo,
    name: row.Title || 'Produto sem nome',
    type: row.Type || 'Geral',
    price: row['Variant Price'] ? Number(row['Variant Price']) : 0,
    compareAtPrice: row['Variant Compare At Price']
      ? Number(row['Variant Compare At Price'])
      : undefined,
    sku: row['Variant Barcode'] || row.Artigo,
    description: row['Proposta de Valor'] || row.Dor_UX || 'Sem descrição breve.',
    fullDescription: row['Body (HTML)'] || row.Dor_UX || 'Detalhes do produto não disponíveis.',
    tags: tagsList,
    inventoryCount: row['Variant Inventory Qty'] ? Number(row['Variant Inventory Qty']) : 0,
    imageUrl: row['Image Src'] || 'https://img.usecurling.com/p/400/500?q=shampoo&color=white',
    pilar: row.pilar || undefined,
    familiaUX: row.Familia_UX || undefined,
    dorUX: row.Dor_UX || undefined,
    solucaoUX: row.Solucao_UX || undefined,
    propostaValor: row['Proposta de Valor'] || undefined,
  }
}

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select('*')

  if (error) {
    console.error('Erro ao buscar produtos:', error)
    return []
  }

  return (data || []).map(mapProduct)
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase.from('products').select('*').eq('Artigo', id).single()

  if (error || !data) {
    console.error('Erro ao buscar produto:', error)
    return null
  }

  return mapProduct(data)
}
