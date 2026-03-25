import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Product } from '@/lib/types'
import { formatPrice, cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  onViewDetails: (product: Product) => void
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const isLowStock = product.inventoryCount > 0 && product.inventoryCount <= 5
  const isOutOfStock = product.inventoryCount <= 0

  return (
    <div className="group relative flex flex-col bg-card rounded-xl border border-border/50 overflow-hidden hover:-translate-y-1 hover:shadow-elevation transition-all duration-300 h-full">
      <div className="aspect-[4/5] relative overflow-hidden bg-secondary/10">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-col items-start gap-2">
          {product.type && (
            <Badge
              variant="secondary"
              className="bg-background/90 backdrop-blur-md hover:bg-background text-[10px] font-medium border-border/40 uppercase tracking-wider"
            >
              {product.type}
            </Badge>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex justify-between items-start gap-3">
          <h3 className="font-semibold text-base leading-snug line-clamp-2" title={product.name}>
            {product.name}
          </h3>
          <span className="font-medium whitespace-nowrap pt-0.5">{formatPrice(product.price)}</span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mt-1" title={product.description}>
          {product.description}
        </p>

        <div className="mt-auto pt-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <span
                className={cn(
                  'w-2 h-2 rounded-full',
                  isOutOfStock ? 'bg-destructive' : isLowStock ? 'bg-orange-400' : 'bg-primary',
                )}
              />
              {isOutOfStock ? (
                <span>Esgotado</span>
              ) : (
                <span>{product.inventoryCount} em estoque</span>
              )}
            </div>
            {product.familiaUX && (
              <span className="text-muted-foreground/60 truncate max-w-[100px] text-[10px] uppercase">
                {product.familiaUX}
              </span>
            )}
          </div>

          <Button
            variant="outline"
            className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
            onClick={() => onViewDetails(product)}
          >
            Ver Detalhes
          </Button>
        </div>
      </div>
    </div>
  )
}
