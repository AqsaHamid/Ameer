import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope, faPalette} from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import {faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { social_icon_styles } from '../ui/iconStyles';

// 1. Define your Style Constants at the top
const STYLES = {
  container: "w-full bg-[#2D1B1E] text-black h-[45vh] flex items-center justify-center flex-col gap-5",
  socialIcon: "text-xl cursor-pointer w-10 h10 rounded-full bg-[#CE4B61]/20 flex items-center justify-center p-2.5 text-white transition-all duration-300 hover:bg-[#CE4B61] hover:text-white",
  heading: "text-lg font-bold text-white font-serif",
  contactText: "w-60 text-gray-200 text-sm",
  contactDiv: "flex flex-row gap-2 justify-center mt-4",
};

const footerLinks = {
    quickLinks: [
        {name: "Home", href: "/"},
        {name: "About Us", href: "/"},
        {name: "Gallery", href: "/"},
        {name: "Contact", href: "/"},
    ],
    services: [
        {name: "Painting Courses", href: "/"},
        {name: "Fashion Design", href: "/"},
        {name: "Bridal Makeup", href: "/"},
        {name: "Hair Styling", href: "/"},
    ]
}

const Footer = () => {
  return (
    <footer className={STYLES.container}>
      <div className='w-340 h-60 flex flex-row justify-between mt-4'>
        <div>
        <div className='flex flex-col'>
            <div className='flex flex-row items-center gap-1'>
            <FontAwesomeIcon icon={faPalette} className= "text-3xl text-[#CE4B61]" />
        <div className='text-white flex-col items-center gap-[0]'>
            <h2 className="text-xl font-bold text-white font-serif">Ameer's</h2>
            <p className='text-xs text-gray-300 leading-tight -mt-0.5'>Beauty Lounge | Creative Studio</p>
        </div>
        
        </div>
        <p className='text-gray-200 text-sm w-[300px] mt-4 leading-[1.6]'>
            Empowering women through creative arts, professional beauty services, and skill development. Join our community of inspired, independent women.
        </p>
        </div>
        <div className="flex gap-5 mt-5 ">
          <FontAwesomeIcon icon={faInstagram} className= {STYLES.socialIcon} />
          <FontAwesomeIcon icon={faFacebookF} className={STYLES.socialIcon} />
        </div>
      </div>

      <div>
        <h4 className={STYLES.heading}>Quick Links</h4>
        <ul className='space-y-3 mt-4'>
            {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                    <Link to={link.href} className="text-sm opacity-80 text-gray-200 hover:text-[#CE4B61] transition-all duration-200">{link.name}</Link>
                </li>
            ))}
        </ul>
      </div>

      <div>
        <h4 className={STYLES.heading}>Our Services</h4>
        <ul className='space-y-3 mt-4'>
            {footerLinks.services.map((link) => (
                <li key={link.name}>
                    <Link to={link.href} className="text-sm opacity-80 text-gray-200 hover:text-[#CE4B61] transition-all duration-200">{link.name}</Link>
                </li>
            ))}
        </ul>
      </div>

      <div className='flex flex-col gap-1'>
        <h4 className={STYLES.heading}>Contact Us</h4>
        <div className={STYLES.contactDiv}>
            <FontAwesomeIcon 
    icon={faLocationDot} 
    className="text-[#CE4B61] text-xl" 
  />
  <p className={STYLES.contactText}>19 Pine Ave, Eden Lane Villas 2 Lahore, Pakistan.</p>
        </div>

        <div className={STYLES.contactDiv}>
            <FontAwesomeIcon 
    icon={faPhone} 
    className="text-[#CE4B61] text-xl" 
  />
  <p className={STYLES.contactText}>+92 310 4426070</p>
        </div>

        <div className={STYLES.contactDiv}>
            <FontAwesomeIcon 
    icon={faEnvelope} 
    className="text-[#CE4B61] text-xl" 
  />
  <p className={STYLES.contactText}>ameersfashion@gmail.com</p>
        </div>
      </div>
      </div>
      <div className="border-t border-gray-500 w-full mt-8 pt-4 h-1">
 <div className='flex justify-center w-full items-center'>
     <div className='w-340 flex flex-row justify-between'>
   <p className="text-sm text-gray-400 font-['Inter',_sans-serif] tracking-normal opacity-80">
  © 2026 Ameer's Studio. All rights reserved.
</p>
    <p className="text-sm text-gray-400 font-['Inter',_sans-serif] tracking-normal opacity-80">Empowering Women Through Art & Beauty</p>
  </div>
 </div>
</div>
    
    </footer>
  );
};

export default Footer;