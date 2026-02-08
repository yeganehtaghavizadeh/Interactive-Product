type ProductCardProps = {
    name : string
    price : string
}

export default function ProductCard({name,price}:ProductCardProps){
    return(
          <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl hover:scale-105 transition">
            <div className="h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-500">Image</span>
            </div>

            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-blue-600 font-bold mt-2">{price}</p>
    </div>
    )
}