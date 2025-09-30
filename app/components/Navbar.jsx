import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <div className="flex justify-evenly p-10 bg-blue-900">
      <Link href="/" className="hover: translate-2 cursor-pointer">
        Home
      </Link>
      <Link href="/products" className="hover: translate-2 cursor-pointer">
        Products
      </Link>
      <Link
        href="/products/createProduct"
        className="hover: translate-2 cursor-pointer"
      >
        Create Product
      </Link>
    </div>
  );
}

export default Navbar;
