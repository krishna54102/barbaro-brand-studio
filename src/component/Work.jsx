import React from "react";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import img6 from "../assets/6.png";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";

function Work() {
  return (
    <>
      <section className="py-38">
        <p
          style={{ fontFamily: "serif", fontWeight: 100, fontSize: "40px" }}
          className=" text-[#00000]  pl-34 h-50 w-[56%]  "
        >
          Barbaro is a creative branding studio founded in San Francisco. We
          come up with strong and distinct brand identities based on research
          and creative innovation.
        </p>
      </section>

      <section className="grid grid-cols-2 mx-auto w-[86%] text-serif ">
        <div>
          <figure className="w-full">
            <div className="h-[520px] w-full overflow-hidden relative z-10">
              <img
                src={img1}
                alt="Kitu Cosmetics"
                className="h-full w-full object-cover transition duration-500 ease-in-out transform hover:scale-105 origin-center"
              />
            </div>
            <figcaption className="py-3">
              <h1 className="custom-serif text-[25px]">• Kitu Cosmetics</h1>
              <p className="text-light">Print, Digital & Web</p>
            </figcaption>
          </figure>
        </div>
        <div>
          <figure className="w-full">
            <div className="h-[520px] w-full overflow-hidden">
              <img
                src={img2}
                alt="Tune Speaker"
                className="h-full w-full object-cover transition duration-500 ease-in-out transform hover:scale-105"
              />
            </div>
            <figcaption className="py-3">
              <h1 className="custom-serif text-[25px]">• Tune Speaker</h1>
              <p className="text-light">Art Direction, Print</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <br />
      <br />
      <br />
      <br />
      <br />

      <section className=" bg-[#00000010] ">
        <br />
        <br />
        <br />
        <br />
        <figure className=" mx-auto w-[86%] ">
          <div className="h-[670px] w-full overflow-hidden">
            <img
              src={img3}
              alt="Kitu Cosmetics"
              className="h-[670px] w-full object-cover transition duration-500 ease-in-out transform hover:scale-105 origin-center"
            />
          </div>
          <figcaption className="py-3">
            <h1 className="custom-serif text-[28px]">• Kitu Cosmetics</h1>
            <p className="text-light">Print, Digital & Web</p>
          </figcaption>
        </figure>

        <br />
        <br />
        <br />
        <br />

        <div className="grid grid-cols-3 mx-auto w-[86%] gap-10">

            
          <figure className="">
            <div className="h-[420px] w-full overflow-hidden">
            <img
              src={img4}
              alt=""
              className=" h-[420px] w-full object-cover transition duration-500 ease-in-out transform hover:scale-105"
            />
            </div>
            <figcaption className=" py-3">
              <h1 className="custom-serif text-[24px] ">• Cider & Milk</h1>
              <p className="text-light">
                Identity & Branding, Print, Digital & Web
              </p>
            </figcaption>
          </figure>
         
         
          <figure className=" ">
            <div className="h-[420px] w-full overflow-hidden">
            <img src={img5} alt=""  className=" h-[420px] w-full object-cover transition duration-500 ease-in-out transform hover:scale-105" />
            </div>
            <figcaption className=" py-3">
              <h1 className="custom-serif text-[24px] ">• Arte Artifacts</h1>
              <p className="text-light">Environmental & Exhibition, Print</p>
            </figcaption>
          </figure>
     
          
          <figure className=" ">
             <div className="h-[420px] w-full overflow-hidden">
            <img src={img6} alt=""  className=" h-[420px] w-full object-cover transition duration-500 ease-in-out transform hover:scale-105"/>
            </div>
            <figcaption className=" py-3">
              <h1 className="custom-serif text-[24px] ">• Seasalt</h1>
              <p className="text-light">Identity & Branding</p>
            </figcaption>
          </figure>
        
        </div>
        <br />
        <br />
        <br />
        <br />
        <div className="mx-auto w-[86%] grid grid-cols-2 gap-13">
            
          <figure className=" ">
             <div className="h-[500px] w-full overflow-hidden">
            <img src={img7} alt="" className=" h-[500px] w-full object-cover transition duration-500 ease-in-out transform hover:scale-105" />
           </div> <figcaption className=" py-3">
              <h1 className="custom-serif text-[27px] ">• Vito Coffee</h1>
              <p className="text-light">Print, Art Direction</p>
            </figcaption>
          </figure>
          
            
          <figure className=" ">
            <div className="h-[500px] w-full overflow-hidden">
            <img src={img8} alt="" className=" h-[500px] w-full object-cover transition duration-500 ease-in-out transform hover:scale-105" />
           </div> <figcaption className=" py-3">
              <h1 className="custom-serif text-[27px] ">• Alpha Source</h1>
              <p className="text-light">Environmental & Exhibition, Print</p>
            </figcaption>
          </figure>
        
        </div>
        <br /><br /><br />
      </section>
    </>
  );
}

export default Work;
