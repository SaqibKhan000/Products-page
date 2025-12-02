import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Products = () => {

  const [productsData, setProductsData] = useState([]);
  const [loader, setLoader] = useState(false);
  
  let fetchData = async () => {
    try {
      setLoader(true);
      let res = await fetch('https://fakestoreapi.com/products');
      let data = await res.json();
      setProductsData(data);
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
      <div className='flex items-center justify-around [&>div]:my-5 p-10 flex-wrap gap-3'>
       {loader && <h1 className='text-white text-4xl'>Loading...</h1>}
        {
          productsData && productsData.map((item) => {
            return <ProductCard key={item.id} item={item} />
          })      
        }
      </div>
    </div>
  )
}


let ProductCard = ({ item }) => {
      const navigate = useNavigate();
  return <>
    <div  onClick={() => navigate(`/product/${item.id}`)} className='group bg-[#a38346e8] cursor-pointer rounded w-[330px]'>
      <img src={item?.image} alt="" className='aspect-square group-hover:scale-90 duration-500 object-contain p-5' />
      <div className='p-5 text-white'>
        <h1 className='group-hover:text-blue-200 duration-500 text-2xl line-clamp-2'>{item?.title}</h1>
        <p className='text-xl bg-gray-700 w-25 p-1 my-1 rounded-2xl'>⭐ {item?.rating?.rate}</p>
        <h2 className='text-lg text-white/70 font-medium line-clamp-2'>{item?.price} Rs</h2>
      </div>
    </div>
  </>
}




export default Products




