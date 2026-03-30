import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useSearchParams } from 'react-router-dom';
import '../css/product.css'
import usePageTitle from '../hooks/UsePageTitle';
import LoadingSpinner from './LoadingSpinner';


const Products = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  usePageTitle(categoryParam ? `${categoryParam.replace(/_/g, ' ')} - Products` : "Products");

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        let filtered = res.data.data;
        
        // If category parameter exists, filter products
        if (categoryParam) {
          const categoryName = categoryParam.replace(/_/g, ' ');
          filtered = filtered.filter(product => 
            product.category.toLowerCase() === categoryName.toLowerCase()
          );
        }
        
        setProducts(filtered);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  }, [categoryParam]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container">
  <div className="row">
    <h1 className='fw-bold text-center my-5' style={{color:'#2b3e34'}}>
      {categoryParam ? categoryParam.replace(/_/g, ' ').toUpperCase() : 'All Products'}
    </h1>

    {products.length === 0 ? (
      <div className="col-12 text-center py-5">
        <p className="text-muted fs-5">No products found in this category.</p>
        <Link to="/Products" className="btn rounded-5 px-4" style={{backgroundColor:'#2b3e34', color:'white'}}>
          View All Products
        </Link>
      </div>
    ) : (
      products.map(product => (
        <div key={product.id} className="col-12 col-sm-6 col-md-4 mb-4">
          <div className="card h-100">
            <img src={product.image} className="card-img-top" style={{ height: '500px', objectFit: 'cover', width: '100%' }} alt={product.title}/>
            
            <div className="card-body d-flex flex-column">
              <h5>{product.title}</h5>
          <span className='badge mb-3 align-self-start' style={{backgroundColor:'#540606'}}>{product.category}</span>

              <p className="flex-grow-1">{product.description}</p>
              <h6>${product.price}</h6>

              <Link to={`/Products/${product.id}`} className='align-self-start btn my-3 rounded-5 px-4'style={{ backgroundColor:'#2b3e34', color:'white' }}>View details</Link>
            </div>
          </div>
        </div>
      ))
    )}
  </div>
</div>
  );
};

export default Products;