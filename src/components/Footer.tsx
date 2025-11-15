import { FaYoutube, FaLinkedinIn, FaInstagram, FaFacebookF } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="w-full footer-gradient text-white pt-16 pb-10 px-3 md:px-0">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Social/Brand */}
        <div className="flex gap-3 items-center mb-6">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-2">
            {/* You can replace this with the real logo */}
            <span className="text-xl font-bold text-[#191c24]">@</span>
          </div>
          <span className="text-lg md:text-xl  text-center">
            <span className="font-light">@rostrum</span>
            <span className="font-semibold text-white">edu</span>
          </span>
        </div>

        {/* Description */}
        <p className="max-w-xl text-center text-base md:text-lg  mb-12 ">
          Rostrum provides unparalleled services towards supporting students academically through the course along with assistance for admissions into students' dream universities.
        </p>

        {/* Grid Section */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm mb-12">
          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-2">Quick Links</h3>
            <ul className="space-y-1 ">
              <li>Ivy League &amp; US Admissions</li>
              <li>Oxbridge &amp; UK Admissions</li>
              <li>SAT/ACT Tutoring</li>
              <li>Business Schools</li>
              <li>PG Medical Schools</li>
              <li>Graduate Courses</li>
              <li>Fashion, Design, &amp; Architecture</li>
            </ul>
          </div>
          {/* Blogs */}
          <div>
            <h3 className="font-bold mb-2">Blogs</h3>
            <ul className="space-y-1 ">
              <li>How to get into Yale University</li>
              <li>How to get an internship</li>
              <li>What is Rolling Admission?</li>
              <li>Common App 2024-2025</li>
              <li>AP Exams: tips and tricks</li>
              <li>Supplemental Essay</li>
              <li>What is the point of an MBA</li>
              <li>What to do with your MBA</li>
              <li>How to get a job</li>
            </ul>
          </div>
          {/* Addresses */}
          <div>
            <h3 className="font-bold mb-2">Adresses</h3>
            <div className="space-y-1 ">
              <div>
                <span className="font-bold text-white">LONDON</span><br />
                71-75 Shelton St, London, WC2H 9JQ, United Kingdom
              </div>
              <div className="mt-3">
                <span className="font-bold text-white">DUBAI</span><br />
                902, Citadel Tower, Business Bay, Dubai.
              </div>
              <div className="mt-3">
                <span className="font-bold text-white">INDIA</span><br />
                Saira Tower, Ground Floor, Gulmohar Commercial Complex, Green Park, New Delhi
              </div>
            </div>
          </div>
          {/* Contact Us */}
          <div>
            <h3 className="font-bold mb-2">Contact Us</h3>
            <div className="flex space-x-3 mb-3">
              <FaYoutube className="text-xl hover:text-red-500 transition" />
              <FaLinkedinIn className="text-xl hover:text-blue-400 transition" />
              <FaInstagram className="text-xl hover:text-pink-400 transition" />
              <FaFacebookF className="text-xl hover:text-blue-500 transition" />
            </div>
            <div className="mb-2">
              <span className="font-bold">Phone</span>
              <div className="">
                UK: +44 20 3978 4582<br />
                UAE: +971 50 975 0320<br />
                IND: +91 9899960777
              </div>
            </div>
            <div>
              <span className="font-bold">Email</span>
              <div className="">
                info@rostrumedu.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
