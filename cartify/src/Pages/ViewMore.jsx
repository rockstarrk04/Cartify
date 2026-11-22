import React from 'react'
import { useParams } from 'react-router-dom';

const ViewMore = () => {
    let params = useParams()
    let productId = params.id
    alert(productId);
    
  return (
    <div>ViewMore</div>
  )
}

export default ViewMore