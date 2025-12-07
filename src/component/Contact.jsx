import React from "react";

function Contact() {
  return (
    <>
      <section class="  h-[1350px] py-38 bg-white text-black ">
        <div class="  w-[60%] px-4 space-y-12 pl-40">
          <div>
            <h2 class="text-[40px] font-serif mb-4">Get in Touch</h2>
            <div class="flex gap-30  text-[16px]">
              <div>
                <p>info@mysite.com</p>
                <p>123-456-7890</p>
              </div>
              <div>
                <p>500 Terry Francine Street</p>
                <p>San Francisco, CA 94158</p>
              </div>
            </div>
          </div>

          <hr class="border-gray-300" />

          <form class="space-y-10">
            <div class=" grid grid-cols-2 gap-8">
              <div>
                <label class="block text-4xl font-serif mb-2">
                  First Name<span class="text-black-500 ">*</span>
                </label>
                <br />
                <input
                  type="text"
                  class="w-full border-b border-black focus:outline-none focus:border-gray-600 py-1"
                />
              </div>

              <div>
                <label class="block text-4xl font-serif mb-2">
                  Last Name<span class="text-black-500">*</span>
                </label>
                <br />
                <input
                  type="text"
                  class="w-full border-b border-black focus:outline-none focus:border-gray-600 py-1"
                />
              </div>

              <div>
                <label class="block text-4xl font-serif mb-2">
                  Email<span class="text-black-500">*</span>
                </label>
                <br />
                <input
                  type="email"
                  class="w-full border-b border-black focus:outline-none focus:border-gray-600 py-1"
                />
              </div>

              <div>
                <label class="block text-4xl font-serif mb-2">Phone</label>
                <br />
                <div class="flex items-center border-b border-black py-1">
                  <span class="mr-2">🌐</span>
                  <input type="tel" class="w-full focus:outline-none" />
                  <span class="ml-2">▼</span>
                </div>
              </div>

              <div className="col-span-2">
                <label class="block text-4xl font-serif ">
                  Type your message here...<span class="text-black-500">*</span>
                </label>
                <br />
                <br />
                <input
                  type="text"
                  class="w-full border-b border-black focus:outline-none focus:border-gray-600 py-1"
                />
              </div>
            </div>

            <button
              type="submit"
              class="bg-black text-white w-[30%] px-6 py-2 rounded hover:bg-gray-800 transition duration-300"
            >
              Submit
            </button>
          </form>
          
        </div>
        <br /><br /><br />





        <section className="w-[86%] mx-auto bg-black text-white h-[370px] flex  flex-col items-center  justify-center font-serif   ">
        <div className=" text-[50px] w-[60%] ">
          Job applications and internships:
        </div>
        <div className="text-[50px] ">work@mail.com</div>
      </section><br /><br />
      <hr class="border-gray-300 w-[86%] mx-auto" />
      </section>
      
    </>
  );
}

export default Contact;
