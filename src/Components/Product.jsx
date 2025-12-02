import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

const Product = () => {

  const [productData, setProductData] = useState({});
  const [loader, setLoader] = useState(false);
  const param = useParams();
  
  let fetchData = async () => {
    try {
      setLoader(true);
      let res = await fetch(`https://fakestoreapi.com/products/${param.id}`);
      let data = await res.json();
      setProductData(data);
      console.log(productData);
      setLoader(false);
    }
    catch (error) {
      console.error("Data fetching mein galti:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div>
       {loader && <h1 className='text-white text-4xl'>Loading...</h1>}
     {
      !loader &&  <div className='flex items-center justify-around [&>div]:my-5 p-10 flex-wrap gap-3'>
      
        <div className='group w-[400px] mx-auto bg-[#a38346e8] cursor-pointer rounded'>
      <img src={productData?.image} alt="product img" className='aspect-square group-hover:scale-90 duration-500 object-contain p-5' />
      <div className='p-5 text-white'>
        <h1 className='group-hover:text-blue-200 duration-500 text-2xl'>{productData?.title}</h1>
        <p className='text-xl bg-gray-700 w-25 p-1 my-1 rounded-2xl'>⭐ {productData?.rating?.rate}</p>
        <h2 className='text-lg text-white/70 font-medium line-clamp-2'>{productData?.price} Rs</h2>
        <p className='text-xl p-1 my-1 rounded-2xl'> {productData?.description}</p>
      </div>
      </div>
      
    </div>
     }
    </div>
  )
}



export default Product




