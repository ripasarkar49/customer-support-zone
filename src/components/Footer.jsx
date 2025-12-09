import { FaSquareXTwitter, FaLinkedin, FaFacebook } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import Container from "./Container";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 px-8 py-12 ">
      <Container>
        <div
          className="bg-black text-white grid lg:grid-cols-5 grid-cols-1
          gap-8  text-center "
        >
          <div>
            <h3 className="text-white font-semibold mb-2">
              CS — Ticket System
            </h3>
            <p className="text-sm ">
              “A Ticket system is a platform that organizes, tracks, and manages
              user issues or requests, converting them into unique ‘tickets’ for
              faster resolution and clear communication.”
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Company</h4>
            <ul className="space-y-1 text-sm">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact Saled</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Services</h4>
            <ul className="space-y-1 text-sm">
              <li>Products & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Information</h4>
            <ul className="space-y-1 text-sm">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div>
            <h1 className="text-white font-semibold mb-2">Social links</h1>
          <ul className="space-y-1 text-sm">
            <li className="flex items-center justify-center gap-2 text-white">
              <FaSquareXTwitter /> @CS — Ticket System
            </li>
            <li className="flex items-center justify-center gap-2 text-white">
              <FaLinkedin /> @CS — Ticket System
            </li>
            <li className="flex items-center justify-center gap-2 text-white">
              <FaFacebook /> @CS — Ticket System
            </li>
            <li className="flex items-center justify-center gap-2 text-white">
              <IoIosMail /> support@cst.com
            </li>
          </ul>
          </div>
        </div>
        <div className="text-center  text-white text-sm mt-8">
          © 2025 Ripa Sarkar. All rights reserved.
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
