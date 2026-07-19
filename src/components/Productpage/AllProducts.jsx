import React, { useState, useEffect } from 'react';
import { useProducts } from '../../hooks/useProducts';
import ProductGrid from './ProductGrid';
import ProductSkeleton from './ProductSkeleton';
import ProductPagination from './ProductPagination';
import EmptyProducts from './EmptyProducts';

const AllProducts = () => {
  const { products, filteredProducts, loading, error, fetchProducts } = useProducts();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; 

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [fetchProducts, products.length]);

  const totalItems = filteredProducts ? filteredProducts.length : 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts ? filteredProducts.slice(indexOfFirstItem, indexOfLastItem) : [];

  return (
    <div className="position-relative w-100 pb-5" style={{ backgroundColor: '#fcfcfc', overflow: 'hidden' }}>
      <div className="position-absolute top-0 start-0 w-100 overflow-hidden" style={{ pointerEvents: 'none', zIndex: 0 }}>
        <h1 className="fw-black text-muted opacity-25 m-0 pt-4" style={{ fontSize: '10rem', whiteSpace: 'nowrap', marginLeft: '-1rem', letterSpacing: '-5px' }}>
          FLAVORS OF MR RUC
        </h1>
      </div>

      <div className="container position-relative pt-5" style={{ zIndex: 10 }}>
        <div className="mb-4">
          <p className="text-secondary mb-2 text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '2px' }}>Products</p>
          <h2 className="text-uppercase fw-bolder mb-4 display-6">
            <span style={{ color: '#c1121f' }}>FLAVORS OF </span>
            <span style={{ color: '#2b7a3b' }}>MR RUCHI</span>
          </h2>

          {!loading && !error && (
            <p className="text-muted small border-top pt-3">
              We found <span className="fw-bold" style={{ color: '#c1121f' }}>{totalItems}</span> items for you!
            </p>
          )}
        </div>

        {loading ? (
          <ProductSkeleton />
        ) : error ? (
          <div className="alert alert-danger text-center">Failed to load products. Please try again.</div>
        ) : currentProducts.length > 0 ? (
          <>
            <ProductGrid products={currentProducts} />
            <ProductPagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={setCurrentPage} 
            />
          </>
        ) : (
          <EmptyProducts />
        )}
      </div>
    </div>
  );
};

export default AllProducts;