import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {

  const [products,setProducts] = useState([]);
  const [allProducts,setAllProducts] = useState([]);
  const [categories,setCategories] = useState([]);
  const [search,setSearch] = useState("");
  const [cart,setCart] = useState([]);

  // fetch products
  const getProducts = async () => {

    const res = await axios.get(
      "https://dummyjson.com/products?limit=194"
    );

    setProducts(res.data.products);
    setAllProducts(res.data.products);
  };

  // categories
  const getCategories = async () => {

    const res = await axios.get(
      "https://dummyjson.com/products/category-list"
    );

    setCategories(res.data);
  };

  // search
  const handleSearch = (value) => {

    setSearch(value);

    const filtered = allProducts.filter((item)=>
      item.title.toLowerCase().includes(value.toLowerCase())
    );

    setProducts(filtered);
  };

  // category filter
  const filterCategory = async (category) => {

    const res = await axios.get(
      `https://dummyjson.com/products/category/${category}`
    );

    setProducts(res.data.products);
  };

  // cart
  const addToCart = (product) => {
    setCart([...cart,product]);
  };

  useEffect(()=>{
    getProducts();
    getCategories();
  },[])

  return (

    <div style={{padding:"40px"}}>

      {/* header */}
      <div style={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center"
      }}>

        <h1>E-commerce Store</h1>

        <h3>Cart 🛒 {cart.length}</h3>

      </div>


      {/* search */}
      <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e)=>handleSearch(e.target.value)}
      style={{
        padding:"10px",
        width:"300px",
        margin:"20px 0",
        border:"1px solid gray"
      }}
      />


      {/* categories */}
      <div style={{marginBottom:"20px"}}>

        <button onClick={()=>setProducts(allProducts)}>
          All
        </button>

        {categories.map((cat,index)=>(
          <button
          key={index}
          onClick={()=>filterCategory(cat)}
          style={{margin:"5px"}}
          >
            {cat}
          </button>
        ))}

      </div>


      {/* product grid */}
      <div
      style={{
        display:"grid",
        gridTemplateColumns:"repeat(4,1fr)",
        gap:"20px"
      }}
      >

        {products.map((item)=>(
          <div
          key={item.id}
          style={{
            border:"1px solid #ddd",
            padding:"15px",
            borderRadius:"10px"
          }}
          >

            <img
            src={item.thumbnail}
            width="100%"
            />

            <h3>{item.title}</h3>

            <p>${item.price}</p>

            <button
            onClick={()=>addToCart(item)}
            style={{
              padding:"8px 15px",
              background:"black",
              color:"white",
              border:"none",
              cursor:"pointer"
            }}
            >
              Add To Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};

export default App;