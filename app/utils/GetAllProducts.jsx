const fetchProducts = async () => {
  try {
    const res = await fetch(`http://localhost:3000/api/products/getproduct`);

    const data = await res.json();
    if (data.error) {
    //   throw new Error(`Failed to fetch products: ${res.status}`);
    console.log(data.error)
    }

    
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    return { error: error.message };
  }
};

export default fetchProducts;


// (category = "all")