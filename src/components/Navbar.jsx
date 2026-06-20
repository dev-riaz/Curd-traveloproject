import { UserRoundPen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className="navbar sticky top-0 z-50 bg-white backdrop-blur-md shadow-md">
      {/* START */}
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden p-1"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          {/* MOBILE MENU */}
          <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow z-50">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="">Destinations</Link>
            </li>
            <li>
              <Link href="/">My Bookings</Link>
            </li>
             <li>
              <Link href="/add-destinations">Destinations</Link>
            </li>
          </ul>
        </div>

        {/* DESKTOP MENU */}
        <ul className="menu menu-horizontal px-1 hidden lg:flex">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/destination">Destinations</Link>
          </li>
          <li>
            <Link href="/">My Bookings</Link>
          </li>
          <li>
              <Link href="/add-destinations">Add Destinations</Link>
            </li>
        </ul>
      </div>

      {/* CENTER LOGO */}
      <div className="navbar-center">
        <Image
          src="/assets/Wanderlast.png"
          width={150}
          height={150}
          alt="navLogo"
          priority
        />
      </div>

      {/* END */}
      <div className="navbar-end space-x-3">
        <Link href="/">
          <button className="btn1 btn-jump">
            <UserRoundPen size={16} />
            Profile
          </button>
        </Link>

        <Link href="/">
          <button className="btn1 btn-jump">Login</button>
        </Link>

        <Link href="/">
          <button className="btn1 btn-jump">Sign Up</button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
