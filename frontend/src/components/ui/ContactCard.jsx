import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ContactCard = ({icon, mainHeading, info, info2}) => {
    return (
        <div className="bg-[#ffffff] rounded-2xl w-[600px] h-[110px] flex items-start justify-start gap-5 pt-4 shadow-xl shadow-black/4 transition-all duration-300 hover:shadow-xl hover:shadow-[#CE4B61]/10 hover:-translate-y-0.3">
            <div className="bg-[#fce4ed] w-[50px] h-[50px] rounded-lg flex items-center justify-center text-[#CE4B61] text-2xl ml-8">
                <FontAwesomeIcon icon={icon} />
            </div>
            <div className="flex flex-col">
                <h2 className="text-brown font-serif text-lg font-medium tracking-tight">{mainHeading}</h2>
                <p className="text-brown font-light tracking-wide text-base">{info}</p>
                <p className="text-brown font-light tracking-wide text-base">{info2}</p>
            </div>
        </div>
    );
};

export default ContactCard;