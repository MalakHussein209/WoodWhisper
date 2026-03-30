import React, { useEffect, useState } from 'react';
import { useLiked } from '../Context/LikedContext';
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/UsePageTitle';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faHeart } from '@fortawesome/free-solid-svg-icons';
import LoadingSpinner from './LoadingSpinner';

const Liked = () => {
  usePageTitle("Liked Products");
  const [loading, setLoading] = useState(true);
  const { likedItems, removeFromLiked, toggleLiked } = useLiked();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = (id) => {
    Swal.fire({
      title: 'Remove from Liked?',
      text: 'Are you sure you want to remove this item from liked?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#2b3e34',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, remove it!'
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromLiked(id);
        Swal.fire({
                title: 'Removed!',
                text: 'Item removed from cart.',
                icon: 'success',
                confirmButtonColor: '#2b3e34' 
              });
        }
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (likedItems.length === 0) {
    return (
      <section className="container py-5">
        <div className="text-center">
          <h1 className="mb-4" style={{ color: '#2b3e34' }}>Liked Products</h1>
          <p className="text-muted mb-4">You haven't liked any products yet</p>
          <Link to="/Products" className="btn rounded-5 px-4" style={{ backgroundColor: '#2b3e34', color: 'white' }}>
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container py-5">
      <h1 className="mb-5 text-center" style={{ color: '#2b3e34' }}>Liked Products</h1>

      <div className="row">
        {likedItems.map(product => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 mb-4">
            <div className="card h-100 position-relative" style={{ transition: 'transform 0.3s' }}>
              <div style={{ position: 'relative' }}>
                <img 
                  src={product.image} 
                  className="card-img-top" 
                  style={{ height: '500px', objectFit: 'cover', width: '100%' }} 
                  alt={product.title}
                />
                <button
                  className="btn position-absolute top-0 end-0 m-2"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', color: '#540606', zIndex: 10 }}
                  onClick={() => toggleLiked(product)}
                  title="Unlike"
                >
                  <FontAwesomeIcon icon={faHeart} size="lg" style={{ color: '#d32f2f' }} />
                </button>
              </div>

              <div className="card-body d-flex flex-column">
                <h5>{product.title}</h5>
                <span 
                  className='badge mb-3 align-self-start' 
                  style={{ backgroundColor: '#540606' }}
                >
                  {product.category}
                </span>

                <p className="flex-grow-1 text-muted">{product.description}</p>
                <h6 className="fw-bold mb-3">${product.price}</h6>

                <div className="d-flex gap-2">
                  <Link 
                    to={`/Products/${product.id}`} 
                    className='btn btn-sm rounded-5 px-3'
                    style={{ backgroundColor: '#2b3e34', color: 'white', flex: 1 }}
                  >
                    View Details
                  </Link>
                  <button 
                    className="btn btn-sm text-danger"
                    onClick={() => handleRemove(product.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Liked;
