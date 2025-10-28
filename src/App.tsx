import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AddProduct } from './components/AddProduct';
import { Product } from './types/product';
import { productApi, ApiError } from './services/api';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'add-product'>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load products on component mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedProducts = await productApi.getAll();
      setProducts(fetchedProducts);
    } catch (err) {
      console.error('Failed to load products:', err);
      setError(err instanceof ApiError ? err.message : 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (newProduct: Omit<Product, 'id'>) => {
    try {
      setError(null);
      const createdProduct = await productApi.create(newProduct);
      setProducts([...products, createdProduct]);
    } catch (err) {
      console.error('Failed to add product:', err);
      setError(err instanceof ApiError ? err.message : 'Failed to add product');
      throw err; // Re-throw so AddProduct component can handle it
    }
  };

  const handleUpdateProduct = async (updatedProduct: Product) => {
    try {
      setError(null);
      const updated = await productApi.update(updatedProduct.id, updatedProduct);
      setProducts(
        products.map((product) =>
          product.id === updatedProduct.id ? updated : product
        )
      );
    } catch (err) {
      console.error('Failed to update product:', err);
      setError(err instanceof ApiError ? err.message : 'Failed to update product');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      setError(null);
      await productApi.delete(id);
      setProducts(products.filter((product) => product.id !== id));
    } catch (err) {
      console.error('Failed to delete product:', err);
      setError(err instanceof ApiError ? err.message : 'Failed to delete product');
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      {error && (
        <div className="fixed top-4 right-4 bg-red-50 border border-red-200 text-red-800 px-4 py-2 rounded-lg shadow-lg z-50">
          {error}
        </div>
      )}
      
      {currentPage === 'dashboard' ? (
        <Dashboard
          products={products}
          loading={loading}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onRefresh={loadProducts}
        />
      ) : (
        <AddProduct
          onAddProduct={handleAddProduct}
          onNavigate={setCurrentPage}
        />
      )}
    </div>
  );
}
