import { useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import Banner from './Components/Banner/Banner';
import StateSection from './Components/StatSection/StateSection';
import Card from './Components/CardSection/Card';
import PricingCard from './Components/pricingCard/PricingCard';
import ThreeStep from './Components/threestep/ThreeStep';
import CallToAction from './Components/Calltoaction/CallToAction';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './Components/Footer/Footer';

function App() {
  // ১. স্টেটগুলো এখানে ডিফাইন করা হয়েছে
  const [selectProduct, setSelectProduct] = useState("product");
  const [cartItems, setCartItems] = useState([]);

  return (
    <>
      <div className="min-h-screen">
        {/* ২. Navbar-এ স্টেট পাঠানো হলো */}
        <Navbar cartItems={cartItems} setSelectProduct={setSelectProduct} />
        
        <main className="pt-20">
          <Banner />
          <StateSection />
          
          {/* ৩. Card-এ সব স্টেট এবং সেট-স্টেট ফাংশন পাঠানো হলো */}
          <Card 
            cartItems={cartItems} 
            setCartItems={setCartItems} 
            selectProduct={selectProduct} 
            setSelectProduct={setSelectProduct} 
          />
          
          <ThreeStep />
          <PricingCard />
          <CallToAction></CallToAction>
        </main>

        <Footer />
      </div>
      <ToastContainer position="bottom-right" autoClose={2000} />
    </>
  )
}

export default App;
// import './App.css'
// import Navbar from './Components/Navbar/Navbar';
// import Banner from './Components/Banner/Banner';
// import StateSection from './Components/StatSection/StateSection';
// import Card from './Components/CardSection/Card';
// import PricingCard from './Components/pricingCard/PricingCard';
// import ThreeStep from '../src/Components/threestep/ThreeStep';
// import { ToastContainer } from 'react-toastify';
// import { User, Box, Rocket } from 'lucide-react';
// import Footer from './Components/Footer/Footer';

// function App() {

//   return (
//     <>
//     <div>

//       <Navbar > </Navbar>
//        <Banner></Banner>
//       <StateSection></StateSection>

     
//       <Card></Card>
//      <ThreeStep></ThreeStep>
//      <PricingCard></PricingCard>

//       <Footer></Footer>

//     </div>
//      <ToastContainer />

//     </>
//   )
// }

// export default App
