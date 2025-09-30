"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/products");
        const data = await response.data;
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`);
      router.replace("/products");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleEdit = async (id: string) => {
    router.push(`/products/createProduct?id=${id}`);
  };

  if (loading) {
    return <div className="p-8">Loading products...</div>;
  }

  return (
    <main className="p-8">
      <div className="mt-8 space-y-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="p-4 border rounded-lg shadow-sm flex items-center justify-between"
          >
            <div>
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className="mt-2 text-gray-700">{product.description}</p>
              <div className="mt-2 text-gray-700">{product.price}</div>
            </div>
            <div className="flex flex-col gap-5">
              <button
                onClick={() => handleEdit(product.id)}
                className="cursor-pointer hover:translate-0.5"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className="cursor-pointer hover:translate-0.5"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
