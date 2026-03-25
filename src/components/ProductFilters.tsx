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
import { formatPrice } from '@/lib/utils'
import { X } from 'lucide-react'

interface ProductFiltersProps {
  selectedType: string
  setSelectedType: (type: string) => void
  selectedFamilia: string
  setSelectedFamilia: (familia: string) => void
  selectedTags: string[]
  setSelectedTags: (tags: string[]) => void
  maxPrice: number
  setMaxPrice: (price: number) => void
  sliderMax: number
  availableTypes: string[]
  availableFamilias: string[]
  availableTags: string[]
  onClear: () => void
  hasActiveFilters: boolean
}

export function ProductFilters({
  selectedType,
  setSelectedType,
  selectedFamilia,
  setSelectedFamilia,
  selectedTags,
  setSelectedTags,
  maxPrice,
  setMaxPrice,
  sliderMax,
  availableTypes,
  availableFamilias,
  availableTags,
  onClear,
  hasActiveFilters,
}: ProductFiltersProps) {
  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-3">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Tipo de Produto
          </label>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-full h-11 bg-transparent">
              <SelectValue placeholder="Todos os tipos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os tipos</SelectItem>
              {availableTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Família UX
          </label>
          <Select value={selectedFamilia} onValueChange={setSelectedFamilia}>
            <SelectTrigger className="w-full h-11 bg-transparent">
              <SelectValue placeholder="Todas as famílias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as famílias</SelectItem>
              {availableFamilias.map((familia) => (
                <SelectItem key={familia} value={familia}>
                  {familia}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center h-5">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Preço Máximo
            </label>
            <span className="text-sm font-medium">{formatPrice(maxPrice)}</span>
          </div>
          <div className="pt-3">
            <Slider
              max={sliderMax}
              min={0}
              step={5}
              value={[maxPrice]}
              onValueChange={(val) => setMaxPrice(val[0])}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {availableTags.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Tags & Necessidades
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
          <div className="flex flex-wrap gap-2 max-h-[120px] overflow-y-auto pr-2 custom-scrollbar">
            {availableTags.map((tag) => {
              const isSelected = selectedTags.includes(tag)
              return (
                <Badge
                  key={tag}
                  variant={isSelected ? 'default' : 'outline'}
                  className="cursor-pointer px-3 py-1 text-xs font-normal transition-all hover:bg-secondary hover:text-secondary-foreground data-[selected=true]:hover:bg-primary/90"
                  data-selected={isSelected}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
