import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <div className="page-width">
      <hr />
      <footer className="flex items-center justify-center">
        <p className="text-[0.875rem] text-muted compact:text-[0.75rem]">&copy; {year} Bernard Louie S. Pacanza. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Footer;
