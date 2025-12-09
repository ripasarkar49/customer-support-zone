import Container from "./Container";
import { GoPlus } from "react-icons/go";

const Navbar = () => {
  return (
    <div className=" bg-white shadow-md border-b-[0.5px] border-gray-300">
      <Container>
        <div className="navbar justify-between h-[78px] xl:px-10">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {" "}
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />{" "}
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <a href="">Home</a>
                </li>
                <li>
                  <a href="">FAQ</a>
                </li>
                <li>
                  <a href="">ChangeLog</a>
                </li>
                <li>
                  <a href="">Download</a>
                </li>
                <li>
                  <a href="">Contact</a>
                </li>
              </ul>
            </div>
            <h1 className="bg-gradient-to-br from-[#632EE3] to-[#54CF68] bg-clip-text text-transparent lg:font-bold text-lg lg:text-2xl ">
              CS — Ticket System
            </h1>
          </div>
          <div className="navbar-center hidden lg:flex"></div>
          <div className="flex justify-between gap-5">
            <ul className="hidden lg:flex justify-between items-center gap-10 ">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">FAQ</a>
              </li>
              <li>
                <a href="">ChangeLog</a>
              </li>
              <li>
                <a href="">Download</a>
              </li>
              <li>
                <a href="">Contact</a>
              </li>
            </ul>
            <div className="flex">
              <button className="flex items-center   bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-lg hover:cursor-pointer">
                <GoPlus />
                New Ticket
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
