import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockProducts } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ShoppingBag, Tag, Box, Info } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()

  const product = mockProducts.find((p) => p.id === id)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <h2 className="text-2xl font-bold">Produto não encontrado</h2>
        <Button onClick={() => navigate('/')}>Voltar para o Início</Button>
      </div>
    )
  }

  const isOutOfStock = product.inventoryCount === 0

  const handleAddToCart = () => {
    toast({
      title: 'Adicionado ao Carrinho',
      description: `${product.name} foi adicionado à sua sacola.`,
    })
  }

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4 md:px-6 md:py-12 animate-in fade-in duration-500">
      <Button
        variant="ghost"
        className="mb-8 hover:bg-secondary/50 -ml-2 text-muted-foreground hover:text-foreground transition-colors"
        onClick={() => navigate('/')}
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        {/* Hero Image */}
        <div className="aspect-[4/5] bg-secondary/10 rounded-2xl overflow-hidden relative border border-border/40 group">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 left-4">
            <Badge
              variant="secondary"
              className="bg-background/80 backdrop-blur-md px-3 py-1 text-sm font-medium"
            >
              {product.type}
            </Badge>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-muted-foreground font-mono flex items-center gap-1.5 pt-1">
                <Tag className="w-4 h-4" /> SKU:{' '}
                {product.sku || `CRL-${product.id.padStart(4, '0')}`}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-4 pt-4">
              <span className="text-4xl font-semibold tracking-tight">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xl text-muted-foreground line-through decoration-muted-foreground/50">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              {product.compareAtPrice && (
                <Badge
                  variant="default"
                  className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 ml-2"
                >
                  Economia de {Math.round((1 - product.price / product.compareAtPrice) * 100)}%
                </Badge>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2 border-b border-border/40 pb-2">
              <Info className="w-5 h-5" /> Sobre o Produto
            </h3>
            <p className="text-foreground/80 leading-relaxed text-base md:text-lg">
              {product.fullDescription || product.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Benefícios</h3>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="px-3 py-1.5 text-sm font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="bg-secondary/30 p-5 rounded-xl border border-border/50 flex items-center gap-4">
            <Box className="w-8 h-8 text-muted-foreground shrink-0" />
            <div>
              <p className="font-medium text-foreground">Disponibilidade</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {isOutOfStock ? (
                  <span className="text-destructive font-semibold">
                    Produto esgotado no momento
                  </span>
                ) : (
                  <span>
                    Quantidade em inventário:{' '}
                    <strong className="text-foreground">{product.inventoryCount}</strong> unidades
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="pt-4 mt-auto">
            <Button
              size="lg"
              className="w-full h-14 text-lg font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              {isOutOfStock ? 'Indisponível' : 'Adicionar ao Carrinho'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
