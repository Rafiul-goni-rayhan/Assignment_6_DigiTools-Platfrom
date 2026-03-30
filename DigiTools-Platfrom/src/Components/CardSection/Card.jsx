import React from "react";
import productsData from "../../../public/data.json"; // আপনার পাথ অনুযায়ী
import { toast } from "react-toastify";
import Header from "../../Components/mainHeader/Header";
import ProductList from "./ProductList";
import CartContainer from "../Cart/CartContainer";

const Card = ({ cartItems, setCartItems, selectProduct, setSelectProduct }) => {

  // কার্টের মোট দাম
  const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

  // কার্টে যোগ করার ফাংশন
  const handleAddToCart = (product) => {
    const isExist = cartItems.find((item) => item.id === product.id);
    if (!isExist) {
      setCartItems([...cartItems, product]);
      toast.success(`${product.name} added to cart!`);
    } else {
      toast.warning("This product is already in your cart");
    }
  };

  // রিমুভ করার ফাংশন
  const handleRemove = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
    toast.error("Product removed from cart!");
  };

  // চেকআউট ফাংশন
  const handleCheckout = () => {
    setCartItems([]);
    toast.success("Order Placed Successfully!");
    setSelectProduct("product");
  };

  return (
    <div className="my-20 flex flex-col items-center px-4">
      {/* আপনার Header এখানে বহাল আছে এবং এটিও এখন ডাইনামিক */}
      <Header
        setSelectProduct={setSelectProduct}
        selectProduct={selectProduct}
        cartItems={cartItems}
      />

      <div className="w-full max-w-7xl mt-10">
        {selectProduct === "product" ? (
          <ProductList 
            productsData={productsData} 
            handleAddToCart={handleAddToCart} 
          />
        ) : (
          <CartContainer 
            cartItems={cartItems}
            handleRemove={handleRemove}
            totalPrice={totalPrice}
            handleCheckout={handleCheckout}
            setSelectProduct={setSelectProduct}
          />
        )}
      </div>
    </div>
  );
};

export default Card;
// import React, { useState } from "react";
// import productsData from "../../../public/data.json";
// import { toast } from "react-toastify";
// import Header from "../../Components/mainHeader/Header";
// import ProductList from "./ProductList";
// import CartContainer from "./CartContainer";

// const Card = () => {
//   const [selectProduct, setSelectProduct] = useState("product");
//   const [cartItems, setCartItems] = useState([]);

//   // কার্টের মোট দাম ক্যালকুলেশন
//   const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

//   // কার্টে প্রোডাক্ট যোগ করার ফাংশন
//   const handleAddToCart = (product) => {
//     const isExist = cartItems.find((item) => item.id === product.id);
//     if (!isExist) {
//       setCartItems([...cartItems, product]);
//       toast.success(`${product.name} added to cart!`);
//     } else {
//       toast.warning("This product is already in your cart");
//     }
//   };

//   // কার্ট থেকে প্রোডাক্ট রিমুভ করার ফাংশন
//   const handleRemove = (id) => {
//     setCartItems(cartItems.filter((item) => item.id !== id));
//     toast.error("Product removed from cart!");
//   };

//   // চেকআউট করার ফাংশন
//   const handleCheckout = () => {
//     setCartItems([]);
//     toast.success("Order Placed Successfully!");
//     setSelectProduct("product");
//   };

//   return (
//     <div className="`my-120` flex flex-col items-center px-4">
//       {/* এখান থেকে cartItems পাঠানো হচ্ছে যেন 
//           Navbar এর কার্ট আইকনে সংখ্যাটি আপডেট হতে পারে 
//       */}
//       <Header
//         setSelectProduct={setSelectProduct}
//         selectProduct={selectProduct}
//         cartItems={cartItems}
//       />

//       <div className="w-full max-w-7xl mt-10">
//         {selectProduct === "product" ? (
//           <ProductList 
//             productsData={productsData} 
//             handleAddToCart={handleAddToCart} 
//           />
//         ) : (
//           <CartContainer 
//             cartItems={cartItems}
//             handleRemove={handleRemove}
//             totalPrice={totalPrice}
//             handleCheckout={handleCheckout}
//             setSelectProduct={setSelectProduct}
//           />
//         )}
//       </div>
//     </div>
//   );
// };

// export default Card;