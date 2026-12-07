
const API_URL = "https://fakestoreapi.com";

// Fetch all products
export const getProducts = async () => {
  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Something went wrong");
  }
};

// Fetch a single product
export const getProductById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/products/${id}`);

    if (!response.ok) {
      throw new Error("Product not found");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Unable to load product");
  }
};

// Fetch all categories
export const getCategories = async () => {
  try {
    const response = await fetch(`${API_URL}/products/categories`);

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Unable to load categories");
  }
};

