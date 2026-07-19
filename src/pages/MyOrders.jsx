import React, { useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import WhyChooseUs from '../components/homepage/WhyChooseUs';
import { useCheckout } from '../hooks/useCheckout';
import { getImageUrl } from '../utils/getImageUrl';
import { Loader, Package, Calendar, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyOrders = () => {
  const { orders, loadingOrders, fetchOrders } = useCheckout();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const getStatusColor = (status) => {
    const s = (status || '').toUpperCase();
    if (s === 'DELIVERED') return 'bg-success';
    if (s === 'PENDING') return 'bg-warning text-dark';
    if (s === 'CANCELLED') return 'bg-danger';
    return 'bg-primary';
  };

  return (
    <div className="min-vh-100 bg-light pb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      {/* Header Banner Section */}
      <div
        className="w-100 py-4 px-4 px-md-5 position-relative bg-white shadow-sm mb-4 border-bottom"
      >
        <div className="container position-relative">
          <div className="small fw-medium mb-2" style={{ letterSpacing: '0.5px' }}>
            <Link 
                to="/"
                className="text-decoration-none text-muted hover-primary transition-colors" 
            >
              Home
            </Link>
            <span className="text-muted mx-2">›</span>
            <span className="text-dark fw-semibold">My Orders</span>
          </div>
          <h1
            className="h3 fw-bold text-dark mb-0 d-flex align-items-center gap-2"
          >
            <Package className="text-success" size={28} />
            My Orders
          </h1>
        </div>
      </div>

      {/* Orders List Container */}
      <div className="container mt-4 d-flex flex-column gap-4 min-vh-50">
        {loadingOrders ? (
          <div className="d-flex flex-column justify-content-center align-items-center py-5">
            <Loader className="animate-spin text-success mb-3" size={40} />
            <span className="fw-medium text-muted">Fetching your orders...</span>
          </div>
        ) : orders && orders.length > 0 ? (
          orders.map((order) => {
            const items = order.items || [];
            
            return (
              <div key={order._id} className="card shadow-sm border-0 rounded-4 overflow-hidden mb-2 transition-hover">
                <div className="card-header bg-white border-bottom p-4 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
                  <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <span className="fw-bold text-dark h6 mb-0">Order ID: {order.orderId || order._id}</span>
                      <span className={`badge rounded-pill px-3 py-2 fw-medium ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus || 'PENDING'}
                      </span>
                    </div>
                    <div className="text-muted small d-flex align-items-center gap-2">
                      <Calendar size={14} />
                      Ordered on: {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric', month: 'long', day: 'numeric',
                        hour: '2-digit', minute:'2-digit'
                      })}
                    </div>
                  </div>
                  <div className="text-md-end">
                    <p className="text-muted small fw-medium mb-1">Total Amount</p>
                    <p className="fw-bold h4 mb-0 text-success">
                      ₹ {order.totalAmount ? order.totalAmount.toFixed(2) : '0.00'}
                    </p>
                  </div>
                </div>

                <div className="card-body p-0">
                  {items.map((item, index) => {
                    const product = item.product || {};
                    const imageSrc = product.images && product.images.length > 0
                      ? getImageUrl(product.images[0])
                      : 'https://placehold.co/80';
                    
                    return (
                      <div
                        key={item._id || index}
                        className="d-flex flex-column flex-md-row align-items-start align-items-md-center p-4 border-bottom bg-white"
                      >
                        {/* Product Image & Details */}
                        <div className="d-flex align-items-center gap-4 w-100 flex-grow-1">
                          <div
                            className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 bg-light border p-2"
                            style={{ width: '90px', height: '90px', overflow: 'hidden' }}
                          >
                            <img
                              src={imageSrc}
                              alt={product.name || 'Product'}
                              className="img-fluid"
                              style={{ maxHeight: '100%', objectFit: 'contain' }}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/80';
                              }}
                            />
                          </div>
                          <div className="d-flex flex-column gap-1">
                            <h2
                              className="h5 fw-bold text-dark mb-0 text-capitalize"
                            >
                              {product.name || 'Unknown Product'}
                            </h2>
                            <p className="text-muted small fw-medium mb-0">
                              <span className="text-secondary">Category:</span> <span className="text-dark text-capitalize">{product.category || 'N/A'}</span>
                              {product.grams && (
                                <>
                                  <span className="mx-2 text-light">|</span>
                                  <span className="text-secondary">Weight:</span> <span className="text-dark">{product.grams >= 1000 ? `${product.grams / 1000} kg` : `${product.grams} g`}</span>
                                </>
                              )}
                            </p>
                            <div className="d-flex align-items-center gap-3 mt-2">
                              <span className="badge bg-light text-dark border px-3 py-2 fw-medium">
                                Qty: {item.quantity || 1}
                              </span>
                            </div>
                          </div>
                        </div>

                      </div>
                    )
                  })}
                </div>
                <div className="card-footer bg-light border-top p-4 d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                        <CheckCircle2 size={18} className="text-success" />
                        <span className="fw-medium text-dark small">Payment Mode: <span className="fw-bold">{order.paymentType || 'COD'}</span></span>
                    </div>
                    {/* Placeholder for future actions like track order */}
                    <button className="btn btn-outline-success btn-sm fw-medium px-4 py-2 rounded-pill d-none d-md-block">
                        View Details
                    </button>
                </div>
              </div>
            )
          })
        ) : (
          <div className="card shadow-sm border-0 rounded-4 text-center py-5 px-3">
            <div className="mb-4">
              <Package size={64} className="text-muted mx-auto opacity-50" />
            </div>
            <h4 className="fw-bold text-dark mb-2">No orders found</h4>
            <p className="text-muted mb-4">Looks like you haven't placed any orders yet.</p>
            <Link to="/products" className="btn btn-success px-5 py-2 fw-medium rounded-pill shadow-sm">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
      <div className="mt-5">
        <WhyChooseUs />
      </div>
      <Footer />

      <style>{`
        .transition-hover {
          transition: all 0.3s ease;
        }
        .transition-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important;
        }
        .hover-primary:hover {
          color: #198754 !important;
        }
        .transition-colors {
          transition: color 0.2s ease;
        }
      `}</style>
    </div>
  );
};

export default MyOrders;