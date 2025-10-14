
import Bg from "../Images/Bg4.png";
import Header from "./Header";
import "../CSS/static.css";
import Footer from "./Footer";

function Registration(){

     return (
    <div className="registration-page ">
      <div
        className="relative min-h-screen bg-cover bg-center rounded-2xl"
        style={{ backgroundImage: `url(${Bg})` }}
      >
        <Header />

        <div className="flex justify-center  min-h-screen pt-10">
            
          <div className="backdrop-blur-lg bg-amber-100/10 h-160 w-250   rounded-3xl flex justify-between p-10 shadow-[0_0_20px_rgba(0,0,0,0.6)]">

         <div className="px-10 text-center flex flex-col items-center">
  <h1 className="font-semibold text-slate-200 pt-20 text-[45px]">Welcome Back!</h1>
  <p className="font-light text-slate-200 pt-10 text-10 text-1xl">Ready to book your next travel journey  </p>
  <div className="flex justify-center pt-10">
    <button className="w-40 bg-amber-200 h-10 rounded-2xl cursor-pointer hover:bg-amber-400 hover:text-slate-100">
      Sign In
    </button>
  </div>


          
           </div>

            <div className="flex justify-center w-120 h-145 backdrop-blur-lg bg-amber-950/85 rounded-2xl  ">

            <div className="">

                <h1 className="text-center pt-10 text-amber-50 font-bold text-4xl">Sign up</h1>

                 <div className="pt-10">
                <input type="Email" placeholder="Email" className="w-70 h-10 outline-1
                 outline-amber-50 p-3 rounded-[10px] placeholder-white text-white "></input>
                </div>

                 <div className="pt-8">
                <input type="text" placeholder="FullName" className="w-70 h-10 outline-1
                 outline-amber-50 p-3 rounded-[10px] placeholder-white text-white "></input>
                </div>


                <div className="pt-8">
                <input type="number" placeholder="Phone Number" className="w-70 h-10 outline-1
                 outline-amber-50 p-3 rounded-[10px] placeholder-white text-white "></input>
                </div>

                <div className="pt-8">
                <input type="password" placeholder="Password" className="w-70 h-10 outline-1
                 outline-amber-50 p-3 rounded-[10px] placeholder-white text-white "></input>
                </div>
                
                    <div className="pt-8">
                <input type="password" placeholder=" Confirm Password" className="w-70 h-10 outline-1
                 outline-amber-50 p-3 rounded-[10px] placeholder-white text-white "></input>
                </div>

                  <div className="pt-5 flex items-center space-x-2">
                <input type="checkbox" className="w-5 h-4"></input>
                <p className="text-gray-200 text-[12px]">I agree to the Terms and Conditions</p>
                </div>

                <div className="pt-6 flex justify-center">
                <button className="bg-amber-700 text-white px-6 py-2 rounded-lg hover:bg-amber-800 w-50">
                    Sign Up
                </button>
                </div>
                

              
            </div>

          

            </div>
           
          </div>

        </div>

      </div>

      <div className="mt-5 rounded-2xl">
  <Footer />
</div>

    </div>
  );
} 

export default Registration