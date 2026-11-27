import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import '../assets/style/Products.css'

const Products = ({ isAdmin = false }) => {
  const portalBase = isAdmin ? '/adminportal' : '/usersportal'
  let [products,setProducts] = useState([])
  let [selectedCategory, setSelectedCategory] = useState('all')
  let fetchApi = async () => {
    let apidata = await axios.get(`http://localhost:4000/products`)
    setProducts(apidata.data)
  };

  useEffect(()=>{
    fetchApi()

  },[]);

  const navigate = useNavigate()
  let handleViewmorebtn = (id) => {
    navigate(`${portalBase}/viewmore/${id}`)
  }

  let categories = [...new Set(products.map((product) => product.category).filter(Boolean))]
  let filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((product) => product.category === selectedCategory)

  console.log(products)
  return (
    <>
      <div className='products'>
        {isAdmin && (
          <div className="head">
            <button onClick={() => navigate(`${portalBase}/addproduct`)}>
              Add Product
            </button>
          </div>
        )}
        <h1>{selectedCategory === 'all' ? 'All Products' : selectedCategory}</h1>
        <div className="category-filters" aria-label="Filter products by category">
          <button
            type="button"
            className="filter-button"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}  
          >
            All
          </button>
          {categories.map((category) => (
            <button
              type="button"
              className="filter-button"
              aria-pressed={selectedCategory === category}
              key={category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      <div className='container'>
        {filteredProducts.map((elem)=>{
          let {id,title,category,price,rating,image} = elem;
          return(
            <div className='card' key={id}>
              <div className='category'>{category}</div>
              <img src={image}></img>
              <div className="title">{title}</div>
              <div className='box'>
                <div className='rating'>{rating.rate}</div>
                <div className='rating'>{rating.count}</div>
              </div>
              <div className='price'>Rs.{price}.00/-</div>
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


