// import React from 'react';

// function Navbar() {
//   return (
//     <>
//       <header className=' border grig grid-cols-[1fr_4fr] bg-bgblack text-white'>
//         <div className='border'>
//           <div className='border'>logo</div>
//           <div className='border'>
//             <ul>
//               <li>dashborad</li>
//               <li>task</li>
//               <li>report</li>
//               <li>calendar</li>
//               <li>profile</li>
//             </ul>
//           </div>
//         </div>
//         <div className='border'>
//           <div className='border'><h1>Home</h1></div>
//         </div>

//       </header>
//     </>
//   )
// }

// export default Navbar;

import React from 'react';
import ProfileIcon from '../../icon/SignupIcon';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    // <header className=' flex border w-full bg-bgblack text-white px-20 py-2 font-sans'>
    //   <div className='w-1/5'>
    //   <h1 className='font-bold text-4xl text-primaryblue'>Tatt</h1>
    //   </div>
    //   <div className='w-3/5 flex justify-between items-center'>
    //     <ul className='w-2/4 flex justify-between'>
        
    //       <li><Link to="/">Home</Link></li>
    //       <li>About</li>
    //       <li>Benefits</li>
    //     </ul>
    //     <span className='flex'>
    //     <ProfileIcon /><p>Signup/Login</p>
    //   </span>
    //   </div>
  
    // </header>
      <header className='flex border w-full bg-bgblack text-white px-20 py-2 font-sans'>
      <div className='w-1/5'>
        <h1 className='font-bold text-4xl text-primaryblue'>Tatt</h1>
      </div>
      <div className='w-3/5 flex justify-between items-center'>
        <ul className='w-2/4 flex justify-between'>
          <Link to="/"><li></li></Link>
          <li><Link to="/about"><a href="#about"></a></Link></li>
          <li><Link to="/outcome"><a href="#benefits"></a></Link></li>
        </ul>
        <span className='flex items-center gap-2'>
          <Link to="/signup"><ProfileIcon /><p>Signup/Login</p></Link>
        
        </span>
        
      </div>
    </header>
  )
}

export default Navbar;

