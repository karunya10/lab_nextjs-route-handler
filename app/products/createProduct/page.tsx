"use client";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

function CreateProduct() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [productId, setProductId] = useState<string>("");
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      setIsEdit(true);
      setProductId(id);
      fetchProductData(id);
    }
  }, [searchParams]);

  const fetchProductData = async (id: string) => {
    try {
      const response = await axios.get(`http://localhost:3000/api/products/${id}`);
      const productData = response.data;
      setProduct({
        name: productData.name,
        description: productData.description,
        price: productData.price.toString(),
      });
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        ...product,
        price: parseFloat(product.price),
      };

      if (isNaN(productData.price)) {
        alert("Please enter a valid price");
        return;
      }

      if (isEdit) {
       
        await axios.patch(`http://localhost:3000/api/products/${productId}`, productData);
      } else {
       
        await axios.post("http://localhost:3000/api/products", productData);
      }
      
      setProduct({ name: "", description: "", price: "" });
      router.push("/products");
    } catch (error) {
      console.error(`Error ${isEdit ? 'updating' : 'creating'} product:`, error);
    }
  };
  return (
    <div className="flex justify-center items-center pt-6">
      <div className="flex flex-col gap-5 text-center">
        <h1 className="text-2xl font-bold mb-4">
          {isEdit ? 'Edit Product' : 'Create Product'}
        </h1>
        <form className="flex flex-col gap-5 text-center">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={product.name}
          onChange={handleChange}
          className="border-2 rounded-lg"
        />
        <label>Description</label>
        <input
          type="text"
          name="description"
          value={product.description}
          onChange={handleChange}
          className="border-2 rounded-lg"
        />
        <label>Price</label>
        <input
          type="number"
          name="price"
          value={product.price}
          onChange={handleChange}
          className="border-2 rounded-lg"
          step="0.01"
          min="0"
        />
        <button
          type="submit"
          className="border-amber-50  hover:scale-120 cursor-pointer"
          onClick={handleSubmit}
        >
          {isEdit ? 'Update Product' : 'Create Product'}
        </button>
        </form>
      </div>
    </div>
  );
}

export default CreateProduct;
