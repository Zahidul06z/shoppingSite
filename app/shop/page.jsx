import Image from "next/image"
import fetchProducts from "@/app/utils/GetAllProducts"
import ProductList from "@/componets/productList"


export default async function Shop() {
    const data = await fetchProducts()
    
  return (
    <>
        <ProductList data={data} />
    </>
  )
}
