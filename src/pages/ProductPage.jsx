import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function ProductPage() {

  const [products, setProducts] = useState([])
  const fetchProduct = async () => {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    setProducts(data)
  }
  useEffect(() => {
    fetchProduct()
  }, [])
  return (
    <div className="grid grid-cols-5 gap-4 ">
      {
        products.map((p) => (
          <div key={p.id} className="h-80 p-3 border border-gray-300 rounded-md shadow-sm">

            <Link to={`/dashboard/products/${p.id}`}>
              <img src={p.image} alt="" className="w-full h-full p-2" />
            </Link>
          </div>
        ))
      }
    </div>
  )
}

export default ProductPage
