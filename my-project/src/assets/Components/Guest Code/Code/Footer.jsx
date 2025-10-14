function Footer() {
  return (
    <div className="bg-slate-900 text-white p-8">

        <div>
            <div className=" flex space-x-20 justify-center">
                
                <div>
                      <h2 className="text-lg font-semibold mb-3">Address</h2>
                    <ul>
                      
                        <li>📍 123 Travel Road, Makati City, Philippines</li>
                         <li>📞 +63 912 345 6789</li>
                        <li>✉️ Stay link@.com</li>
                    </ul>
                </div>
                
                <div>
                    <h2 className="text-lg font-semibold mb-3">Information</h2>
                    <ul>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">About us</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Privacy Policy</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Terms & Condition</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Contact</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">FAQs</li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-lg font-semibold mb-3">Quick Link</h2>
                    <ul>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Home</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Promotion</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Experience</li>
                        <li className="cursor-pointer hover:underline hover:text-amber-100">Services</li>
                    </ul>
                </div>


            <div className="flex justify-center items-center ">
                <div className="h-30 w-[2px] bg-gray-400"></div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-3">Feed Back</h2>
              <p>Your suggestions help us improve <br/> tell us what you think!</p>
                <div className="space-x-2 pt-5">
               <input type="text" className="w-50 h-10 bg-white text-black p-3 outline-none rounded-2xl"></input>
               <button className="w-20 h-10 bg-red-500 rounded-2xl cursor-pointer hover:bg-red-800">Send</button>
                </div>
            </div>


            </div>

            <div><p className="text-center text-gray-400 mt-6 text-sm pt-1">
        © 2025 StayLink Rentals. All rights reserved.
      </p></div>
            </div>
    </div>
  );
}

export default Footer;
