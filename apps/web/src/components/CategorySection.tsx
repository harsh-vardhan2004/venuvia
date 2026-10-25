
import { categories } from '../data/events'

type CategorySectionProps = {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export default function CategorySection({
  selectedCategory,
  onCategoryChange,
}: CategorySectionProps) {
  return (
    <section className="category-section" id="categories">
      <div className="category-heading">
        <p className="section-eyebrow">EXPLORE YOUR INTERESTS</p>
        <h2>Find your kind of thing.</h2>
        <p>
          From new ideas to new connections, find something that
          makes your day different.
        </p>
      </div>

      <div className="category-list" aria-label="Filter by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-chip ${
              selectedCategory === category ? 'active' : ''
            }`}
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  )
}
