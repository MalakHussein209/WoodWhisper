import React, { useEffect, useState } from 'react';
import { useCart } from '../Context/CartContext';
import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/UsePageTitle';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import LoadingSpinner from './LoadingSpinner';
import axios from 'axios';

const ShoppingCart = () => {
  usePageTitle("Shopping Cart");
  const [loading, setLoading] = useState(true);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    phone: '',
  });
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleIncrease = (id) => {
    const item = cartItems.find(item => item.id === id);
    updateQuantity(id, item.quantity + 1);
  };

  const handleDecrease = (id) => {
    const item = cartItems.find(item => item.id === id);
    if (item.quantity > 1) {
      updateQuantity(id, item.quantity - 1);
    }
  };

  const handleRemove = (id) => {
    Swal.fire({
      title: 'Remove Item?',
      text: 'Are you sure you want to remove this item from cart?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#2b3e34',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, remove it!'
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromCart(id);
       Swal.fire({
        title: 'Removed!',
        text: 'Item removed from cart.',
        icon: 'success',
        confirmButtonColor: '#2b3e34' 
      });
      }
    });
  };

  const handleAddressChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    // Validation
    if (!shippingAddress.fullName.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter full name', confirmButtonColor: '#2b3e34' });
      return;
    }
    if (!shippingAddress.address.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter address', confirmButtonColor: '#2b3e34' });
      return;
    }
    if (!shippingAddress.city.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter city', confirmButtonColor: '#2b3e34' });
      return;
    }
    if (!shippingAddress.state.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter state/province', confirmButtonColor: '#2b3e34' });
      return;
    }
    if (!shippingAddress.postalCode.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter postal code', confirmButtonColor: '#2b3e34' });
      return;
    }
    if (!shippingAddress.country.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter country', confirmButtonColor: '#2b3e34' });
      return;
    }
    if (!shippingAddress.phone.trim()) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Please enter phone number', confirmButtonColor: '#2b3e34' });
      return;
    }

    try {
      // Send order to backend
      const orderData = {
        items: cartItems,
        totalPrice: getTotalPrice(),
        shippingAddress: shippingAddress,
      };

      await axios.post('http://localhost:5000/api/orders/create', orderData);

      Swal.fire({
        icon: 'success',
        title: 'Order Placed!',
        text: `Total: $${getTotalPrice()}. Your order has been confirmed!`,
        confirmButtonColor: '#2b3e34',
      }).then(() => {
        setShippingAddress({ fullName: '', address: '', city: '', state: '', postalCode: '', country: '', phone: '' });
        clearCart();
      });
    } catch (error) {
      console.error('Order submission error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to place order. Please try again.',
        confirmButtonColor: '#2b3e34',
      });
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (cartItems.length === 0) {
    return (
      <section className="container py-5">
        <div className="text-center">
          <h1 className="mb-4" style={{ color: '#2b3e34' }}>Shopping Cart</h1>
          <p className="text-muted mb-4">Your cart is empty</p>
          <Link to="/Products" className="btn rounded-5 px-4" style={{ backgroundColor: '#2b3e34', color: 'white' }}>
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
    
    <section className="container py-5" >
      <h1 className="mb-5 text-center" style={{ color: '#2b3e34' }}>Shopping Cart</h1>

      <div className="row">
        <div >
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #2b3e34' }}>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px' }} />
                      <div>
                        <p className="mb-0 fw-bold">{item.title}</p>
                        <small className="text-muted">{item.category}</small>
                      </div>
                    </td>
                    <td>${item.price}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <button 
                          className="btn btn-sm rounded-circle" 
                          style={{ backgroundColor: '#2b3e34', color: 'white', width: '30px', height: '30px', padding: '0' }}
                          onClick={() => handleDecrease(item.id)}
                        >
                          -
                        </button>
                        <span className="mx-2 fw-bold">{item.quantity}</span>
                        <button 
                          className="btn btn-sm rounded-circle" 
                          style={{ backgroundColor: '#2b3e34', color: 'white', width: '30px', height: '30px', padding: '0' }}
                          onClick={() => handleIncrease(item.id)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="fw-bold">${(item.price * item.quantity).toFixed(2)}</td>
                    <td>
                      <button 
                        className="btn btn-sm text-danger"
                        onClick={() => handleRemove(item.id)}
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

       

      </div>
    </section>

    <section>
        <div className="container">
            <div className="row">

                <div className="col-lg-6 mb-5">
                    <h2 className="mt-3 mb-5" style={{ color: '#2b3e34' }}>
                    Shipping Address
                    </h2>

                    <form className="fw-bold" style={{ color: '#2b3e34' }} onSubmit={(e) => { e.preventDefault(); handlePlaceOrder(); }}>

                        <div className="mb-3">
                            <label className="mb-2">Full Name</label>
                            <input 
                            type="text" 
                            className="form-control" 
                            name="fullName"
                            value={shippingAddress.fullName}
                            onChange={handleAddressChange}
                            placeholder="Enter your full name"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="mb-2">Address</label>
                            <input 
                            type="text" 
                            className="form-control" 
                            name="address"
                            value={shippingAddress.address}
                            onChange={handleAddressChange}
                            placeholder="Street address"
                            />
                        </div>

                        <div className="row mb-3">
                            <div className="col-6">
                            <label className="mb-2">City</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="city"
                                value={shippingAddress.city}
                                onChange={handleAddressChange}
                            />
                            </div>

                            <div className="col-6">
                            <label className="mb-2">State/Province</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="state"
                                value={shippingAddress.state}
                                onChange={handleAddressChange}
                            />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-6">
                            <label className="mb-2">Postal Code</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="postalCode"
                                value={shippingAddress.postalCode}
                                onChange={handleAddressChange}
                            />
                            </div>

                            <div className="col-6">
                            <label className="mb-2">Country</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                name="country"
                                value={shippingAddress.country}
                                onChange={handleAddressChange}
                            />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="mb-2">Phone Number</label>
                            <input 
                            type="tel" 
                            className="form-control" 
                            name="phone"
                            value={shippingAddress.phone}
                            onChange={handleAddressChange}
                            placeholder="Phone number"
                            />
                        </div>

                    </form>
                </div>

                <div className="col-lg-6 mt-5">
                    <div className="card p-4 rounded-5">
                        <h5 className="mb-4" style={{ color: '#2b3e34' }}>
                            Order Summary
                        </h5>

                        <div className="mb-3 d-flex justify-content-between">
                            <span>Subtotal</span>
                            <span>${getTotalPrice()}</span>
                        </div>

                        <div className="mb-3 d-flex justify-content-between">
                            <span>Shipping</span>
                            <span>$0.00</span>
                        </div>

                        <hr />

                        <div className="mb-4 d-flex justify-content-between fw-bold">
                            <span>Total</span>
                            <span>${getTotalPrice()}</span>
                        </div>

                        <button
                            className="btn w-100 rounded-5 mb-3"
                            style={{ backgroundColor: '#2b3e34', color: 'white' }}
                            onClick={() => {
                            if (cartItems.length > 0) {
                                document.querySelector('form.fw-bold').dispatchEvent(new Event('submit', { bubbles: true }));
                            }
                            }}
                        >
                            Place Order
                        </button>

                        <Link to="/Products" className="btn btn-outline-secondary w-100 rounded-5">
                            Continue Shopping
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    </section>
    </>
  );
};

export default ShoppingCart;
