export default function Header() {
  return (
    <header className="w-full bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-wide">
          Print Shop Dashboard
        </h1>

        <nav>
          <ul className="flex items-center gap-6 list-none">
            <li className="cursor-pointer hover:text-blue-200 transition">
              Home
            </li>
            <li className="cursor-pointer hover:text-blue-200 transition">
              Products
            </li>
            <li className="cursor-pointer hover:text-blue-200 transition">
              Orders
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
