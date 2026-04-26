import React from "react";
import Logo from "./Logo";
import Container from "../Container";
import navData from "@/data/navdata";

const Navbar = () => {
  return (
    <header>
      <nav>
        <Container>
          <div className="flex items-center gap-14">
            <Logo />
            <ul className="flex gap-11.25">
              {navData.navList.map((item, index) => (
                <li key={index}>
                  <a
                    className="font-jost uppercase font-medium text-sm leading-6 after:duration-300 relative after:content-[''] after:w-0 hover:after:w-6.5 after:h-0.5 after:bg-primary after:absolute after:-bottom-0.5 after:left-0 "
                    href={item.url}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex">
              {navData.icons.map((item, index) => (
                <>
                  <li key={index} className="cursor-pointer">
                    <button>{item.search}</button>
                  </li>
                  <li className="cursor-pointer">
                    <button>{item.user}</button>
                  </li>
                </>
              ))}
            </ul>
          </div>
        </Container>
      </nav>
    </header>
  );
};

export default Navbar;
