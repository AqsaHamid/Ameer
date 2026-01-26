import React from "react";
import PageHeader from "../components/ui/PageHeader";
import ContactCard from "../components/ui/ContactCard";
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faClock,
  faChevronDown,
  faArrowAltCircleRight,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { social_icon_styles } from "../components/ui/iconStyles";
import Footer from "../components/layout/Footer";

const STYLES = {
  input: "flex flex-col gap-2",
  placeholder:
    "bg-stone-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-[#CE4B61] transition-all",
};
const Contact = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="flex items-center justify-center flex-col w-full">

        {/*PAGE HEADER*/}
        <div className="w-full">
          <PageHeader
            subTitle="Contact us"
            mainTitle="Let's Start a"
            spanText="Conversation"
            description="Have questions about our courses, services, or products? We'd love to hear from you."
          />
        </div>

        {/*MAIN PAGE DIV */}
        <div className="w-full max-w-[1300px] min-h-[800px] flex items-start justify-between py-20 px-10">
            {/*GET IN TOUCH SECTION*/}
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl font-serif font-bold text-[#2D1B18]">
              Get in Touch
            </h2>

            <div className="flex flex-col gap-5">
              <ContactCard
                mainHeading="Visit Us"
                icon={faMapMarkerAlt}
                info="Ameer's Creative Arts Studio and Beauty Lounge"
                info2={
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Ameer%27s+Beauty+Lounge+%26+Creative+Studio+Lahore&query_place_id=ChIJVSq1MZ4BGTkR-sIiLf8DLNU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CE4B61] transition-colors cursor-pointer"
                  >
                    19 Pine Ave, Eden Lane Villas 2 Lahore, Pakistan.
                  </a>
                }
              />
              <ContactCard
                mainHeading="Call Us"
                icon={faPhone}
                info="+92 310 4426070"
                info2=""
              />
              <ContactCard
                mainHeading="Email Us"
                icon={faEnvelope}
                info="ameersfashion@gmail.com"
                info2=""
              />
              <ContactCard
                mainHeading="Working Hours"
                icon={faClock}
                info="Mon - Sun: 10:00 AM - 8:00 PM"
                info2=""
              />
            </div>

            <div className="mt-4">
              <h4 className="font-serif text-[#2D1B18] text-lg font-medium mb-4">
                Follow Us
              </h4>
              <div className="flex gap-5">
                <div className={social_icon_styles}>
                  <FontAwesomeIcon icon={faInstagram} />
                </div>
                <div className={social_icon_styles}>
                  <FontAwesomeIcon icon={faFacebookF} />
                </div>
              </div>
            </div>
          </div>

          {/*CONTACT FORM*/}

          <div className="bg-white rounded-3xl w-[600px] h-[720px] shadow-2xl shadow-black/5 border border-gray-100 transition-all duration-500 hover:shadow-[#CE4B61]/10">
            <div className="p-10 flex flex-col h-full">
              <h3 className="text-2xl font-serif font-bold text-[#2D1B18] mb-8">
                Send us a Message
              </h3>

              <form className="grid grid-cols-2 gap-6">
                <div className={STYLES.input}>
                  <label className="text-sm font-medium text-gray-600 ml-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    required
                    className={STYLES.placeholder}
                  />
                </div>

                <div className={STYLES.input}>
                  <label className="text-sm font-medium text-gray-600 ml-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className={STYLES.placeholder}
                  />
                </div>

                <div className={STYLES.input}>
                  <label className="text-sm font-medium text-gray-600 ml-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone"
                    required
                    className={STYLES.placeholder}
                  />
                </div>

                <div className={STYLES.input}>
                  <label className="text-sm font-medium text-gray-600 ml-1">
                    Subject *
                  </label>
                  <div className="relative">
                    <select
                      required
                      className="w-full bg-stone-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-[#CE4B61] transition-all appearance-none cursor-pointer text-gray-700"
                    >
                      <option value="">Select subject</option>
                      <option value="art-course">General Inquiry</option>
                      <option value="beauty-service">Course Information</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="other">Other</option>
                    </select>

                    <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className="text-[10px]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 col-span-2">
                  <label className="text-sm font-medium text-gray-600 ml-1">
                    Your Message *
                  </label>
                  <textarea
                    rows="4"
                    placeholder="How can we help you?"
                    required
                    className="bg-stone-50 border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-[#CE4B61] transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="col-span-2 mt-4 bg-[#CE4B61] text-white font-bold py-3 rounded-xl shadow-lg shadow-[#CE4B61]/30 hover:bg-[#2D1B18] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/*EMBEDDED MAP*/}
      <div className="w-full h-[450px] rounded-3xl overflow-hidden border border-gray-200 mt-10">
        <iframe
          src="https://www.google.com/maps?q=Ameer's+Creative+Arts+Studio+and+Beauty+Lounge+Lahore&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ameer's Studio Location"
        ></iframe>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
