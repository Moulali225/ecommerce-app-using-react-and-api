import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch products from Fake Store API
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Products</h2>

      <div className="flex flex-wrap gap-6 justify-center">
        {products.map((product) => (
          console.log(product), // Log each product to the console
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className="w-full sm:w-[45%] md:w-[30%] lg:w-[22%] border rounded-lg shadow-md p-4 hover:shadow-lg transition duration-300"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 object-contain w-full mb-4"
            />
            <h3 className="font-semibold text-lg mb-2">
              {product.title.substring(0, 40)}...
            </h3>
            <p className="text-gray-700 font-medium">${product.price}</p>
            <button
              onClick={(e) => {
                e.preventDefault(); // Prevent navigation when button is clicked
                alert("Add to Cart - Coming Soon!");
              }}
              className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Add to Cart
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;
