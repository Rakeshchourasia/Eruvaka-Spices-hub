import React, { useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhyChooseUs from '../components/homepage/WhyChooseUs';
import { useCheckout } from '../hooks/useCheckout';
import { getImageUrl } from '../utils/getImageUrl';
import { Loader } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyOrders = () => {
  const { orders, loadingOrders, fetchOrders } = useCheckout();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <div className="min-vh-100 bg-light pb-5">
      <Navbar />
      {/* Header Banner Section */}
      <div
        className="w-100 py-5 px-4 px-md-5 position-relative border-bottom"
        style={{ 
            backgroundColor: '#dcf0e2', 
            borderBottomWidth: '4px !important', 
            borderColor: '#3ca0eb !important' 
        }}
      >
        <div className="container position-relative" style={{ zIndex: 10 }}>
          <h1
            className="h3 fw-bolder text-uppercase mb-2"
            style={{ color: '#287343', letterSpacing: '1px' }}
          >
            My Orders
          </h1>
          <div className="small fw-semibold" style={{ letterSpacing: '0.5px' }}>
            <Link 
                to="/"
                className="text-decoration-none" 
                style={{ color: '#c63737', cursor: 'pointer' }}
                onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
                onMouseOut={(e) => e.target.style.textDecoration = 'none'}
            >
              Home
            </Link>
            <span className="text-secondary mx-2">›</span>
            <span className="text-secondary">My Orders</span>
          </div>
        </div>
      </div>

      {/* Orders List Container */}
      <div className="container mt-4 d-flex flex-column gap-4 min-vh-50">
        {loadingOrders ? (
          <div className="d-flex justify-content-center align-items-center py-5">
            <Loader className="animate-spin text-success" size={32} />
            <span className="ms-2 fw-semibold text-secondary">Loading your orders...</span>
          </div>
        ) : orders && orders.length > 0 ? (
          orders.map((order) => {
            // Some backends return items array, others might differ slightly
            const items = order.items || [];
            
            return (
              <div key={order._id} className="card shadow-sm border-0 rounded-1 p-4 mb-3">
                <div className="d-flex justify-content-between border-bottom pb-3 mb-3">
                  <div>
                    <span className="fw-bold text-muted small">ORDER ID: </span>
                    <span className="fw-semibold small">{order._id}</span>
                  </div>
                  <div>
                    <span className="badge" style={{ backgroundColor: '#287343' }}>
                      {order.status || 'Order Placed'}
                    </span>
                  </div>
                </div>

                {items.map((item, index) => {
                  const product = item.product || {};
                  const imageSrc = product.images && product.images.length > 0
                    ? getImageUrl(product.images[0])
                    : 'https://placehold.co/80';
                  
                  return (
                    <div
                      key={index}
                      className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between mb-3 border-bottom pb-3"
                    >
                      {/* Product Image & Details */}
                      <div className="d-flex align-items-center gap-4 w-100 flex-grow-1" style={{ maxWidth: '50%' }}>
                        <div
                          className="p-2 rounded-1 d-flex align-items-center justify-content-center flex-shrink-0"
                          style={{ backgroundColor: '#f8f9fa', width: '80px', height: '80px' }}
                        >
                          <img
                            src={imageSrc}
                            alt={product.name || 'Product'}
                            className="img-fluid"
                            style={{ maxHeight: '100%', objectFit: 'contain' }}
                          />
                        </div>
                        <div className="d-flex flex-column gap-1">
                          <h2
                            className="h6 fw-bold text-uppercase mb-0"
                            style={{ color: '#287343', letterSpacing: '-0.5px' }}
                          >
                            {product.name || 'Unknown Product'}
                          </h2>
                          <p className="text-secondary small fw-semibold mb-0">
                            Category : {product.category || 'N/A'}
                          </p>
                          <p className="text-secondary small fw-semibold mb-0">
                            Qt : {item.quantity || 1}
                          </p>
                        </div>
                      </div>

                      {/* Price Info */}
                      <div className="w-100 d-flex flex-column mt-3 mt-md-0 align-items-start align-items-md-center" style={{ maxWidth: '25%' }}>
                        <p className="fw-bold h5 mb-0" style={{ color: '#ba3228' }}>
                          RS. {(item.price * (item.quantity || 1)).toFixed(2)}
                        </p>
                      </div>

                      {/* Status Info */}
                      <div className="w-100 d-flex flex-column mt-3 mt-md-0 align-items-start align-items-md-end" style={{ maxWidth: '25%' }}>
                        <p className="text-dark fw-semibold mt-1 mb-0">
                          {order.paymentType || 'ONLINE'}
                        </p>
                      </div>
                    </div>
                  )
                })}
                
                <div className="d-flex justify-content-between pt-2">
                   <div className="text-muted small fw-semibold">
                     Ordered on: {new Date(order.createdAt).toLocaleDateString()}
                   </div>
                   <div className="fw-bold h5 mb-0" style={{ color: '#287343' }}>
                     Total: RS. {order.totalAmount ? order.totalAmount.toFixed(2) : order.items?.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0).toFixed(2)}
                   </div>
                </div>
              </div>
            )
          })
        ) : (
          <div className="text-center py-5">
            <h4 className="text-muted">You have no orders yet.</h4>
            <Link to="/products" className="btn text-white mt-3 px-4" style={{ backgroundColor: '#287343' }}>
              Start Shopping
            </Link>
          </div>
        )}
      </div>
      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default MyOrders;