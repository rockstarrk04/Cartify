import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams , useNavigate } from 'react-router-dom';
import '../assets/style/Viewmore.css'
import { toast } from 'react-toastify';

const ViewMore = ({ isAdmin = false }) => {
    let params = useParams()
    let productId = params.id
    // console.log(productId);
    const navigate = useNavigate();
    const productsPath = isAdmin ? '/adminportal/products' : '/usersportal/products'

    let [oneProduct , setoneProduct] = useState({})
    let fetchSingleProduct = async () => {
      let singleData = await
      axios.get(`http://localhost:4000/products/${productId}`)
      setoneProduct(singleData.data);  
    }
    useEffect(() => {
      fetchSingleProduct()
    },[])


    let handleDelete = async () => {
      let bool = window.confirm('Do you want to delete this product ?')
      if (bool) {
        await axios.delete(`http://localhost:4000/products/${productId}`)
        toast.info('Product is deleted')
        navigate(productsPath)
      } else {
        toast.info("Product is not deleted")
      }
    }
    let {id, title , price , description , category , image , rating} = oneProduct
  return (
    <>
      <div className="viewmore">
        <div className="card">
          <div className="close">
            <button onClick={() => navigate(productsPath)}>❌</button>
          </div>
          <div className="left">
            <div className="category">{category}</div>
            <div className="image">
              <img src={image} alt="Not Found" />
            </div>  
          </div>
          <div className="right">
            <div className="title">{title}</div>
            <div className="description">{description}</div>
            <div className="box">
              <div className="rating">
                <div className="rate">{rating?.rate}</div>
                <div className="count">{rating?.count}</div>
              </div>
            </div>
            <div className="price">Rs.{price}.00/-</div>
            {isAdmin && <button onClick={handleDelete}>Delete Product</button>}
          </div>
        </div>
      </div>
    </>
  )
}

export default ViewMore