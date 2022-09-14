import React from "react";
import { Twitter, Figma } from "react-feather";
import { Link } from "react-router-dom";

const socialLinks = [
  {
    icon: Twitter,
    link: "https://twitter.com/kiranbanstola",
  },
  { icon: Figma, 
    link: "https://www.figma.com/@kiranbanstola" 
  },
];

const Header = () => {
  // Function to handle link visit
  const handleLinkVisit = (link) => {
    window.open(link);
  };
  return (
    <div className="fixed top-0 right-0 px-10 py-4 z-50">
      <div className="flex items-center space-x-5">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <div
              onClick={() => handleLinkVisit(link.link)}
              className="cursor-pointer"
              key={link.link}
            >
              <Icon size={24} />
            </div>
          );
        })}
      </div>
      <div className="Links">
        <ul>
          <li><Link to="/about">About me</Link></li>
          <li><Link to="/">Home</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
