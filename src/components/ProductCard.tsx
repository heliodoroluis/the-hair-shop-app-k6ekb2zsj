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
  const isOutOfStock = product.inventoryCount === 0

  return (
    <div className="group relative flex flex-col bg-card rounded-lg border border-border/50 overflow-hidden hover:-translate-y-1 hover:shadow-elevation transition-all duration-300">
      <div className="aspect-[4/5] relative overflow-hidden bg-secondary/30">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge
            variant="secondary"
            className="bg-background/80 backdrop-blur-sm hover:bg-background/90 text-xs font-medium"
          >
            {product.type}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2">{product.name}</h3>
          <span className="font-medium whitespace-nowrap">{formatPrice(product.price)}</span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{product.description}</p>

        <div className="mt-auto pt-4 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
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

          <Button
            variant="outline"
            className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
            onClick={() => onViewDetails(product)}
          >
            Ver Detalhes
          </Button>
        </div>
      </div>
    </div>
  )
}
