import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NewsLetter from "@/components/NewsLetter";
import SocialLinks from "@/components/SocialLinks";
import Title from "@/components/Title";
import { HeadsetIcon, ShieldCheckIcon, VerifiedIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ContactUs = () => {
  return (
    <div>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32">
        <div className="flex flex-col gap-16 mt-10">
          <Title
            text1="Contact"
            text2="Us"
            desc="We are dedicated to providing the best service to our clients."
          />

          <div className="flex items-center gap-10 lg:gap-20 flex-col lg:flex-row">
            <div className="flex-[1] xl:flex-[.7] 2xl:flex-[.6] w-full pointer-events-none">
              <Image
                src={assets.contact_img}
                alt="contact_img"
                className="max-h-96 w-full object-cover lg:max-h-max"
              />
            </div>

            <div className="flex-[1] w-full flex flex-col gap-5">
              <h2 className="text-lg underline underline-offset-[5px] font-semibold">
                Contact Us
              </h2>
              <form className="flex flex-col gap-5">
                <input
                  type="text"
                  placeholder="Name"
                  name="name"
                  className="border border-gray-300 p-2 outline-none capitalize"
                />
                <input
                  type="email"
                  placeholder="Email"
                  name="email"
                  className="border border-gray-300 p-2 outline-none"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  name="subject"
                  className="border border-gray-300 p-2 outline-none"
                />
                <textarea
                  placeholder="Message"
                  name="message"
                  className="border border-gray-300 p-2 outline-none resize-none"
                ></textarea>

                <button className="bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-10 disabled:opacity-80 disabled:cursor-not-allowed">
                  Send Message
                </button>
              </form>

              <h2
                className="text-lg underline underline-offset-[5px] font-semibold"
                id="contact-form"
              >
                Address
              </h2>

              <p className="text-base">1234 Main Street, Anytown, USA 12345</p>

              <div>
                <Link href="tel:+923444170400">
                  <p className="text-base">+92 344 4170400</p>
                </Link>

                <Link href="mailto:devnaseemkhan@gmail.com">
                  <p className="text-base">devnaseemkhan@gmail.com</p>
                </Link>
              </div>

              <SocialLinks additionalClasses="border rounded-full text-3xl p-1 hover:!text-white hover:bg-emerald-600" />
            </div>
          </div>

          <div className="flex-[1] w-full flex flex-col lg:flex-row items-center justify-center">
            <div className="px-5 py-12 md:px-12">
              <VerifiedIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />
              <h2 className="text-lg font-semibold text-center">
                Easy Exchange Policy
              </h2>
              <p className="text-base text-center mt-2">
                We offer hassle free exchange policy
              </p>
            </div>

            <div className="p-10">
              <ShieldCheckIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />

              <h2 className="text-lg font-semibold text-center">
                7 Days Return Policy
              </h2>
              <p className="text-base text-center mt-2">
                We provide 7 days free return policy
              </p>
            </div>

            <div className=" p-12">
              <HeadsetIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />
              <h2 className="text-lg font-semibold text-center">
                Best customer support
              </h2>
              <p className="text-base text-center mt-2">
                We provide 24/7 customer support
              </p>
            </div>
          </div>
          <NewsLetter />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactUs;
