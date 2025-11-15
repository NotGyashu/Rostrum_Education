import { Link } from 'react-router-dom'
import Logo from '../assets/Logo.svg'

function Header() {
  const menuItems = [
    { name: 'Services', hasArrow: true },
    { name: 'Resources', hasArrow: true },
    { name: 'Who we are', hasArrow: true },
    { name: 'Regions', hasArrow: false }
  ];
  
  return (
    <header className='py-4 px-8 bg-white border'>
      <div className='max-w-7xl mx-auto flex justify-between items-center'>
        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="Rostrum Education Logo" className='h-12'/>
        </Link>
        
        {/* Navigation */}
        <nav className='flex items-center gap-8 '>
          {/* Menu Items */}
          <div className='flex items-center gap-6'>
  {menuItems.map((item) => (
    <Link 
      key={item.name} 
      to={`/${item.name.toLowerCase().replace(/\s+/g, '-')}`} 
      className="group font-bold flex items-center gap-1 text-[#000000A8] hover:text-white text-sm px-3 py-1 rounded-sm hover:bg-[#283969] transition-colors"
    >
      {item.name}
      {item.hasArrow && (
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 16 16" 
          fill="none" 
          className="text-gray-600 group-hover:text-white transition-colors transform transition-transform duration-500 ease-in-out group-hover:rotate-90"

        >
          <path 
            d="M6 4L10 8L6 12" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      )}
    </Link>
  ))}
</div>

          
         <Link to="/contact">
  <button className='contact-gradient-button text-white font-semibold py-1 px-6 rounded-full flex items-center cursor-pointer'>
    <span>Contact Us</span>
  </button>
</Link>



        </nav>
      </div>
    </header>
  )
}

export default Header
