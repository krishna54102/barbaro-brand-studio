import React from "react";

function Footer() {
  return (
    <>
      <footer className="h-[220px] w-[86%] mx-auto  flex flex-col gap-5 justify-center">
        <div className="flex gap-10 text-[30px] font-thin ">
          <h1>Instagram</h1>
          <h1>Facebook</h1>
          <h1>Behance</h1>
          <h1>Twitter</h1>
          <h1>Vimeo</h1>
        </div>
        <div className="text-[18px] text-sans-serif">© 2035 by Barbaro. Powered and secured by Wix</div>
      </footer>
    </>
  );
}

export default Footer;
