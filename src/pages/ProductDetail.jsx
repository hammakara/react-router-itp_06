import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function ProductDetail() {
  // useParams
  const { ProductID } = useParams()
  console.log(ProductID)
  const [product, setProduct] = useState({})
  const fetchProduct = async () => {
    const res = await fetch(`https://fakestoreapi.com/products/${ProductID}`)
    const data = await res.json()
    setProduct(data)
  }
  useEffect(() => {
    fetchProduct()
  }, [])
  console.log(product)
  return (
    <div>
      <img src={product.image} alt="" />
    </div>
  )
}

export default ProductDetail
