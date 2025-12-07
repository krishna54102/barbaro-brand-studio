import React from "react";
import img1 from "../assets/a1.png";
import img2 from "../assets/a2.png";
import img3 from "../assets/a3.png";
function About() {
  return (
    <>
      <section className="py-38">
        <div className="font-serif">
          <p
            style={{ fontFamily: "serif", fontWeight: 100, fontSize: "40px" }}
            className="  font-serif text-[20px] text-[#000000] pl-34 h-33 w-[57%]   "
          >
            We Specialize in Brand Development, Graphic Design and Visual
            Content Creation
          </p>
          <p className="text-[#000000] text-[18px] font-sans pl-34 h-50 w-[55%]  ">
            I'm a paragraph. Click here to add your own text and edit me. It’s
            easy. Just click “Edit Text” or double click me to add your own
            content and make changes to the font. I’m a great place for you to
            tell a story and let your users know a little more about you.
          </p>
        </div>

        <section className=" bg-[#00000010] mx-auto w-[86%] h-[620px] items-center justify-center px-20 py-22">
          <div class=" ">
            <div class="grid grid-cols-3 h-[500px] gap-35 justify-center">
              <div class=" h-full ">
                <img
                  src={img1}
                  alt="Nicolas Franc"
                  class=" mb-6 w-48 h-48 object-cover bg-black"
                />
                <h3 class="text-[28px] font-serif font-light py-3">
                  Nicolas Franc
                </h3>
                <p class="font-semibold text-gray-800 text-[17px]">
                  Partner and Creative Director
                </p>
                <p class="mt-4 leading-[23px] text-gray-400 text-[15px]  pr-10 py-2 ">
                  I'm a paragraph. Click here to add your own text and edit me.
                  It’s easy. Just click “Edit Text” or double click me to add
                  your own content and make changes to the font.
                </p>
              </div>

              <div class="">
                <img
                  src={img2}
                  alt="Diane Collins"
                  class=" mb-6 w-48 h-48 object-cover bg-black"
                />
                <h3 class="text-[28px] font-serif font-light py-3">
                  Diane Collins
                </h3>
                <p class="font-semibold text-gray-800 text-[17px]">
                  Senior Designer
                </p>
                <p class="mt-4 leading-[23px] text-gray-400 text-[15px]  pr-10 py-2 ">
                  I'm a paragraph. Click here to add your own text and edit me.
                  It’s easy. Just click “Edit Text” or double click me to add
                  your own content and make changes to the font.
                </p>
              </div>

              <div class="">
                <img
                  src={img3}
                  alt="Dan Gomez"
                  class=" mb-6 w-48 h-48 object-cover bg-black"
                />
                <h3 class="text-[28px] font-serif font-light py-3">
                  Dan Gomez
                </h3>
                <p class="font-semibold text-gray-800 text-[17px]">Developer</p>
                <p class="mt-4 leading-[23px] text-gray-400 text-[15px] pr-10 py-2 ">
                  I'm a paragraph. Click here to add your own text and edit me.
                  It’s easy. Just click “Edit Text” or double click me to add
                  your own content and make changes to the font.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="h-[370px] flex flex-col gap-3 items-center  w-[45%] mx-auto">
        <div className="text-xl font-normal">Services</div>
        <div className="text-[40px] text-center font-serif font-extralight">
          Brand Strategy, Identity & Branding, Print, Digital & Web, Art
          Direction, Environmental & Exhibition
        </div>
      </section>

      <section class="bg-black text-white w-[86%] mx-auto py-22">
        <div class="max-w-7xl mx-auto px-4">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-20">
            <div class="md:col-span-1 flex items-center">
              <h2 class="text-3xl  font-serif pl-10">Selected Clients</h2>
            </div>

            <div class="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-[16px] leading-relaxed font-normal font-sans pl-13">
              <ul>
                <li>- Blanco</li>
                <li>- Cider & Milk</li>
                <li>- White & Yellow Cafe</li>
                <li>- D Magazine</li>
                <li>- Base</li>
              </ul>
              <ul>
                <li>- Kitu</li>
                <li>- Hansen Fashion</li>
                <li>- Marcus Berg</li>
                <li>- Adonis Oil</li>
                <li>- Better Bakehouse</li>
              </ul>
              <ul>
                <li>- Vito Coffee</li>
                <li>- Arte Artifacts</li>
                <li>- Seasalt</li>
                <li>- Tune Speaker</li>
                <li>- Alpha Source</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
