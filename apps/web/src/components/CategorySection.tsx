import React, { useEffect, useState } from 'react'
import { eventsApi } from '../lib/api'
import {
  Music,
  Moon,
  Briefcase,
  Cpu,
  Palette,
  Utensils,
  Activity,
  Sparkles,
  Users,
  BookOpen,
  LayoutGrid
} from 'lucide-react'

interface CategorySectionProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const ICON_MAP: Record<string, React.ReactNode> = {
  'All events': <LayoutGrid className="w-4 h-4" />,
  'Music': <Music className="w-4 h-4" />,
  'Nightlife': <Moon className="w-4 h-4" />,
  'Technology': <Cpu className="w-4 h-4" />,
  'Business': <Briefcase className="w-4 h-4" />,
  'Arts': <Palette className="w-4 h-4" />,
  'Food and drink': <Utensils className="w-4 h-4" />,
  'Sports and fitness': <Activity className="w-4 h-4" />,
  'Festivals': <Sparkles className="w-4 h-4" />,
  'Community': <Users className="w-4 h-4" />,
  'Education': <BookOpen className="w-4 h-4" />
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  selectedCategory,
  onCategoryChange
}) => {
  const [categories, setCategories] = useState<Array<{ name: string; eventCount: number }>>([])

  useEffect(() => {
    eventsApi.getCategories().then((data) => {
      setCategories(data || [])
    }).catch(() => {})
  }, [])

  const categoryList = [
    { name: 'All events', eventCount: 0 },
    ...categories
  ]

  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-none">
      <div className="flex items-center gap-2 min-w-max py-1">
        {categoryList.map((cat) => {
          const isSelected = selectedCategory === cat.name
          const icon = ICON_MAP[cat.name] || <Sparkles className="w-4 h-4" />

          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => onCategoryChange(cat.name)}
              className={`group flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 shadow-sm hover:-translate-y-0.5 active:scale-95 ${
                isSelected
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25 scale-[1.02]'
                  : 'bg-white hover:bg-surface-50 text-ink-700 border border-surface-200 hover:border-surface-300 hover:shadow'
              }`}
            >
              <span className={`transition-transform duration-200 group-hover:scale-110 ${isSelected ? 'text-white' : 'text-brand-500'}`}>
                {icon}
              </span>
              <span>{cat.name}</span>
              {cat.eventCount > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono transition-colors ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-surface-100 text-ink-500 group-hover:bg-surface-200'
                  }`}
                >
                  {cat.eventCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
export default CategorySection
