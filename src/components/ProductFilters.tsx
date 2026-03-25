import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { HairType, ProductTag } from '@/lib/types'
import { formatPrice } from '@/lib/utils'
import { X } from 'lucide-react'

interface ProductFiltersProps {
  selectedType: string
  setSelectedType: (type: string) => void
  selectedTags: ProductTag[]
  setSelectedTags: (tags: ProductTag[]) => void
  maxPrice: number
  setMaxPrice: (price: number) => void
  availableTags: ProductTag[]
  onClear: () => void
  hasActiveFilters: boolean
}

const hairTypes: HairType[] = ['Liso', 'Ondulado', 'Cacheado', 'Crespo', 'Quimicamente Tratado']

export function ProductFilters({
  selectedType,
  setSelectedType,
  selectedTags,
  setSelectedTags,
  maxPrice,
  setMaxPrice,
  availableTags,
  onClear,
  hasActiveFilters,
}: ProductFiltersProps) {
  const toggleTag = (tag: ProductTag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-4 flex-1 w-full max-w-sm">
          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Tipo de Cabelo
          </label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-full h-11 bg-transparent">
              <SelectValue placeholder="Todos os tipos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os tipos</SelectItem>
              {hairTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4 flex-1 w-full max-w-sm">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Faixa de Preço
            </label>
            <span className="text-sm font-medium">{formatPrice(maxPrice)}</span>
          </div>
          <div className="pt-2">
            <Slider
              defaultValue={[350]}
              max={350}
              min={30}
              step={5}
              value={[maxPrice]}
              onValueChange={(val) => setMaxPrice(val[0])}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Necessidades
          </label>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground transition-colors animate-in fade-in"
            >
              <X className="w-3 h-3 mr-1" />
              Limpar Filtros
            </Button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => {
            const isSelected = selectedTags.includes(tag)
            return (
              <Badge
                key={tag}
                variant={isSelected ? 'default' : 'outline'}
                className="cursor-pointer px-4 py-1.5 text-sm font-normal transition-all hover:bg-secondary hover:text-secondary-foreground data-[selected=true]:hover:bg-primary/90"
                data-selected={isSelected}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </Badge>
            )
          })}
        </div>
      </div>
    </div>
  )
}
