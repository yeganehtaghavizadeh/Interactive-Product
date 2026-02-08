import Header from './components/Header'
import ProductCard from './components/ProductCard'

export default function Home() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-10 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold mb-6">
          Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <ProductCard name="Business Card" price="$15" />
          <ProductCard name="Flyer" price="$25" />
          <ProductCard name="Poster" price="$40" />
        </div>
      </main>
    </>
  )
}
