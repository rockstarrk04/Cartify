import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Products = () => {
  let [products,setProducts] = useState([])
  let fetchApi = async () => {
    let apidata = await axios.get(`http://localhost:4000/products`)
    setProducts(apidata.data)
  };

  useEffect(()=>{
    fetchApi()

  },[]);

  const navigate = useNavigate()
  let handleViewmorebtn = (id) => {
    navigate(`/adminportal/viewmore/${id}`)
  }


  console.log(products)
  return (
    <>
     <div className='products'>
      <h1>All Products</h1>
      <div className='container'>
        {products.map((elem)=>{
          let {id,title,category,price,rating,image} = elem;
          return(
            <div className='card'>
              <div className='category'>{category}</div>
              <img src={image}></img>
              <div className="title">{title}</div>
              <div className='box'>
                <div className='rating'>{rating.rate}</div>
                <div className='rating'>{rating.count}</div>
              </div>
              <div className='price'>{Math.floor(price*92.65)}.00/-</div>
              <div className="btn">
                <button type='submit' onClick={()=>handleViewmorebtn(id)}>
                  View More
                </button>
              </div>

            </div>
          )

        })}
      </div>
     </div>
    </>
  )
}

export default Products


