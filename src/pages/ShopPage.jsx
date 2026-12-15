import { useEffect } from 'react'
import { LayoutGrid, List, Loader2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { categoryPath } from '../utils/category'
import { fetchProducts } from '../store/actions/productActions'
import ProductCard from '../components/ProductCard'
import brandStrip from '../assets/brand-strip.png'

function ShopPage() {
  const dispatch = useDispatch()
  const categories = useSelector((state) => state.product.categories)
  const productList = useSelector((state) => state.product.productList)
  const total = useSelector((state) => state.product.total)
  const fetchState = useSelector((state) => state.product.fetchState)
  const topCategories = [...categories].sort((a, b) => b.rating - a.rating).slice(0, 5)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  return (
    <div className="flex flex-col w-full">
      {/* Page header / breadcrumb - mobile & desktop shared */}
      <section className="flex flex-col items-center justify-center gap-2 bg-gray-50 px-6 py-10 md:py-16">
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900">Shop</h1>
        <p className="text-sm text-gray-500">Home &gt; Shop</p>
      </section>

      {/* Category strip */}
      <section className="flex flex-wrap md:flex-nowrap w-full">
        {topCategories.map((category) => (
          <Link
            key={category.id}
            to={categoryPath(category)}
            className="relative w-1/2 md:w-1/5 h-40 md:h-52 overflow-hidden group"
          >
            <img
              src={category.img}
              alt={category.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-end gap-1 pb-4">
              <span className="text-white font-bold text-sm tracking-wide">{category.title.toLocaleUpperCase('tr')}</span>
              <span className="text-white text-xs">{category.gender === 'k' ? 'Kadın' : 'Erkek'}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* Toolbar */}
      <section className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-gray-100">
        <span className="text-sm text-gray-500">Showing all {total} results</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 hidden sm:inline">Views:</span>
          <div className="flex items-center gap-2 text-gray-400">
            <span className="flex items-center justify-center w-8 h-8 border border-gray-200 text-slate-900">
              <LayoutGrid size={16} />
            </span>
            <span className="flex items-center justify-center w-8 h-8 border border-gray-200">
              <List size={16} />
            </span>
          </div>
          <select className="border border-gray-200 text-sm text-gray-500 px-3 py-2">
            <option>Popularity</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
          <button className="bg-sky-500 text-white text-sm font-bold px-6 py-2">
            Filter
          </button>
        </div>
      </section>

      {/* Product grid - 2 cols mobile, 4 cols desktop (3 rows of 4) */}
      <section className="flex flex-col items-center gap-8 px-6 py-10 md:py-16">
        {fetchState === 'FETCHING' && (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-gray-500">
            <Loader2 size={40} className="animate-spin text-sky-500" />
            <span className="text-sm">Ürünler yükleniyor...</span>
          </div>
        )}

        {fetchState === 'FAILED' && (
          <p className="py-20 text-sm text-red-500">Ürünler yüklenemedi. Lütfen sayfayı yenileyin.</p>
        )}

        {fetchState === 'FETCHED' && (
          <div className="flex flex-wrap justify-center w-full">
            {productList.map((product) => (
              <div key={product.id} className="w-1/2 md:w-1/4 px-3 mb-6">
                <ProductCard
                  id={product.id}
                  image={product.images[0]?.url}
                  title={product.name}
                  subtitle={product.description}
                  newPrice={product.price}
                />
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center gap-2 text-sm">
          <button className="px-3 py-2 text-gray-300" disabled>First</button>
          <button className="w-9 h-9 flex items-center justify-center border border-gray-200 text-slate-900">1</button>
          <button className="w-9 h-9 flex items-center justify-center bg-sky-500 text-white">2</button>
          <button className="w-9 h-9 flex items-center justify-center border border-gray-200 text-slate-900">3</button>
          <button className="px-3 py-2 text-sky-500 font-semibold">Next</button>
        </div>
      </section>

      {/* Brand Strip */}
      <section className="flex items-center justify-center px-6 py-6 border-t border-gray-100">
        <img
          src={brandStrip}
          alt="Hooli, Lyft, Stripe, AWS, Reddit"
          className="w-full max-w-4xl object-contain"
        />
      </section>
    </div>
  )
}

export default ShopPage
