import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ChevronDown } from 'lucide-react'
import { categoryPath } from '../utils/category'

const groups = [
  { gender: 'k', label: 'Kadın' },
  { gender: 'e', label: 'Erkek' },
]

function ShopMenu() {
  const [open, setOpen] = useState(false)
  const categories = useSelector((state) => state.product.categories)

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span className="flex items-center gap-1">
        <Link to="/shop" onClick={() => setOpen(false)}>
          Shop
        </Link>
        <button type="button" aria-label="Toggle categories" onClick={() => setOpen((value) => !value)}>
          <ChevronDown size={14} />
        </button>
      </span>

      {open && categories.length > 0 && (
        <div className="absolute left-0 top-full z-20 pt-3">
          <div className="flex gap-12 bg-white shadow-lg rounded px-8 py-6">
            {groups.map((group) => (
              <div key={group.gender} className="flex flex-col gap-3 min-w-28">
                <span className="font-bold text-slate-900">{group.label}</span>
                {categories
                  .filter((category) => category.gender === group.gender)
                  .map((category) => (
                    <Link
                      key={category.id}
                      to={categoryPath(category)}
                      onClick={() => setOpen(false)}
                      className="text-gray-500 hover:text-sky-500"
                    >
                      {category.title}
                    </Link>
                  ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ShopMenu
