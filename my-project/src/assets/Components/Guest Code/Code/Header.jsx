
import Logo from '../Images/Logo.png'
function Header(){

 return(

    <div className='text-slate-900'>
        <div className='flex justify-between items-center p-10 h-20'>

            <div className='flex justify-center items-center space-x-5'>
            <img src={Logo} className='w-15 h-15 bg-amber-50 rounded-full'></img>
            <h1 className='text-3xl font-semibold text-slate-600'>Stay Link</h1>
            </div>

            <div className="flex items-center space-x-20">

            <nav>
            <ul className="flex space-x-20 text-lg font-medium">

            <li className="relative group cursor-pointer  text-slate-200 ">
                Home
                <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gray-300 transition-all duration-300 group-hover:w-[100%]"></span>
            </li>

            <li className="relative group cursor-pointer  text-slate-200 ">
                Amenities
                <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gray-300 transition-all duration-300 group-hover:w-[100%]"></span>
            </li>

            <li className="relative group cursor-pointer  text-slate-200">
                Services
                <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gray-300 transition-all duration-300 group-hover:w-[100%]"></span>
            </li>

            <li className="relative group cursor-pointere text-slate-200">
                Experience
                <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gray-300 transition-all duration-300 group-hover:w-[100%]"></span>
            </li>

            </ul>
            </nav>

            <button className="bg-amber-100 hover:bg-amber-200 h-12 w-40 rounded-2xl text-lg font-semibold transition">
                Sign in
            </button>
            </div>

            

        </div>

    </div>
 )
} 
export default Header