import { publicMetadata } from "@/app/public-metadata";
import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NewsLetter from "@/components/NewsLetter";
import Title from "@/components/Title";
import { HeadsetIcon, ShieldCheckIcon, VerifiedIcon } from "lucide-react";
import Image from "next/image";

const AboutPage = () => {
  return (
    <div>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32">
        <div className="flex flex-col gap-16 mt-10">
          <Title
            text1="About"
            text2="Us"
            desc="We are a team of professionals who are dedicated to providing the best service to our clients."
          />

          <div className="flex gap-10 lg:gap-20 flex-col lg:flex-row">
            <div className="flex-[1] xl:flex-[.6] grow w-full pointer-events-none">
              <Image
                src={assets.about_img}
                alt="about_img"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex-[1] w-full flex flex-col gap-5">
              <h2 className="text-lg underline underline-offset-[5px] font-semibold">
                Our Story
              </h2>
              <p className="text-base">
                We are a team of professionals who are dedicated to providing
                the best service to our clients. We have been in the industry
                for over 10 years and have helped many businesses grow and
                succeed. Our team is made up of experts in various fields,
                including marketing, design, and development. We are passionate
                about what we do and are committed to helping our clients
                achieve their goals. Contact us today to learn more about how we
                can help you grow your business.
              </p>

              <p>
                Since our inception, we&apos;ve worked tirelessly to curate a
                diverse selection of high-quality products that cater to every
                taste and preference. From fashion and beauty to electronics and
                home essentials, we offer an extensive collection sourced from
                trusted brands and suppliers.
              </p>

              <h2 className="text-lg underline underline-offset-[5px] font-semibold">
                Our Mission
              </h2>
              <p className="text-base">
                Our mission is to provide our clients with the best service
                possible. We are committed to helping our clients achieve their
                goals and grow their businesses. We believe that by working
                together, we can create a better future for everyone. Contact us
                today to learn more about how we can help you succeed.
              </p>

              <h2 className="text-lg underline underline-offset-[5px] font-semibold">
                Our Vision
              </h2>
              <p className="text-base">
                Our vision is to be the leading provider of marketing, design,
                and development services in the industry. We are committed to
                providing our clients with the best service possible and helping
                them achieve their goals. Contact us today to learn more about
                how we can help you grow your business.
              </p>
            </div>
          </div>

          <Title
            text1="Why"
            text2="Choose Us"
            desc="We are dedicated to providing the best service to our clients."
          />

          <div className="flex-[1] w-full flex flex-col lg:flex-row">
            <div className="border px-5 py-12 md:px-12">
              <VerifiedIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />
              <h2 className="text-lg font-semibold text-center">Expertise:</h2>
              <p className="text-base text-center mt-2">
                We have been in the industry for over 10 years and have helped
                many businesses grow and succeed. Our team is made up of experts
                in various fields, including marketing, design, and development.
                We are passionate about what we do and are committed to helping
                our clients achieve their goals.
              </p>
            </div>

            <div className="border border-y-0 lg:border-y lg:border-x-0 p-10">
              <ShieldCheckIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />

              <h2 className="text-lg font-semibold text-center">Quality:</h2>
              <p className="text-base text-center mt-2">
                We are dedicated to providing the best service to our clients.
                We believe that quality is the key to success and strive to
                deliver the highest quality products and services to our
                clients. Contact us today to learn more about how we can help
                you grow your business.
              </p>
            </div>

            <div className="border p-12">
              <HeadsetIcon className="size-16 text-emerald-600 stroke-1 text-center mx-auto mb-3" />
              <h2 className="text-lg font-semibold text-center">
                Customer Service:
              </h2>
              <p className="text-base text-center mt-2">
                We are committed to providing the best customer service
                possible. We believe that our clients are our most valuable
                asset and strive to provide them with the best service possible.
                Contact us today to learn more about how we can help you
                succeed.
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

export default AboutPage;

export const metadata = publicMetadata(
  "/about",
  "About the SwiftCart store",
  "Learn about the SwiftCart shopping experience and the store’s approach to product selection and service.",
);
