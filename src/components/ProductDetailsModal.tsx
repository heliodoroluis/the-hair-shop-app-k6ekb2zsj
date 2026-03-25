import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Product } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import { Info, Sparkles, AlertCircle } from 'lucide-react'

interface ProductDetailsModalProps {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductDetailsModal({ product, open, onOpenChange }: ProductDetailsModalProps) {
  if (!product) return null

  const isOutOfStock = product.inventoryCount === 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden bg-background border-border/50 gap-0 sm:rounded-xl">
        <div className="flex flex-col md:flex-row max-h-[90vh]">
          {/* Image Section */}
          <div className="w-full md:w-2/5 bg-secondary/30 relative">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-64 md:h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-md w-fit">
                {product.type}
              </Badge>
            </div>
          </div>

          {/* Details Section */}
          <div className="w-full md:w-3/5 p-6 md:p-8 overflow-y-auto flex flex-col gap-6">
            <DialogHeader className="text-left space-y-4">
              <div className="flex justify-between items-start gap-4">
                <DialogTitle className="text-2xl md:text-3xl font-bold leading-tight">
                  {product.name}
                </DialogTitle>
                <span className="text-xl md:text-2xl font-semibold whitespace-nowrap">
                  {formatPrice(product.price)}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="font-normal text-muted-foreground">
                    {tag}
                  </Badge>
                ))}
              </div>
            </DialogHeader>

            <div className="space-y-6 flex-1">
              <div>
                <p className="text-foreground/90 leading-relaxed">
                  {product.fullDescription || product.description}
                </p>
              </div>

              {product.instructions && (
                <div className="space-y-2 bg-secondary/30 p-4 rounded-lg">
                  <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                    <Info className="w-4 h-4" /> Como Usar
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.instructions}
                  </p>
                </div>
              )}

              {product.ingredients && (
                <div className="space-y-2">
                  <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" /> Ingredientes Chave
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.ingredients}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center gap-4 mt-auto">
              <div className="flex-1 w-full flex items-center gap-2 text-sm text-muted-foreground">
                <AlertCircle className="w-4 h-4" />
                {isOutOfStock ? (
                  <span className="text-destructive">Atualmente esgotado</span>
                ) : (
                  <span>Apenas {product.inventoryCount} unidades disponíveis</span>
                )}
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="w-full sm:w-auto"
                >
                  Voltar
                </Button>
                <Button className="w-full sm:w-auto" disabled={isOutOfStock}>
                  {isOutOfStock ? 'Indisponível' : 'Adicionar à Sacola'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
