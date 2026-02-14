import React from 'react';
import { Facebook, Instagram, Smartphone } from 'lucide-react';
export const Footer = () => {
  return (<footer className="bg-[#D9D9D9]/20 pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">

        <div className="max-w-xs space-y-6">
          <h1 className="text-4xl font-black text-secondary tracking-tighter">
            Order<span className="text-primary">.uk</span>
          </h1>
          <div className="flex gap-2">
            <button className="bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
              <div className="text-xs text-left">
                <div className="text-[10px]">Download on the</div>
                <div className="font-bold text-sm leading-none">App Store</div>
              </div>
            </button>
            <button className="bg-secondary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
              <div className="text-xs text-left">
                <div className="text-[10px]">GET IT ON</div>
                <div className="font-bold text-sm leading-none">Google Play</div>
              </div>
            </button>
          </div>
          <p className="text-xs text-gray-500">
            Company # 490039-445, Registered with<br />House of companies.
          </p>
        </div>

        <div className="flex-1 max-w-md">
          <h4 className="font-bold text-secondary mb-4">Get Exclusive Deals in your Inbox</h4>
          <div className="flex bg-[#D9D9D9]/50 rounded-full p-1 pl-4 relative">
            <input type="email" placeholder="youremail@gmail.com" className="bg-transparent w-full text-sm outline-none placeholder:text-gray-500" />
            <button className="bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-primary/90 transition-colors">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            we wont spam, read our <a href="#" className="underline">email policy</a>
          </p>

          <div className="flex gap-4 mt-6">
            <a href="#" className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/80"><Facebook size={18} /></a>
            <a href="#" className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/80"><Instagram size={18} /></a>
            <a href="#" className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/80"><div className="font-bold text-xs w-[18px] text-center">Tik</div></a>
            <a href="#" className="bg-secondary text-white p-2 rounded-full hover:bg-secondary/80"><Smartphone size={18} /></a>
          </div>
        </div>

        <div className="flex gap-16">
          <div>
            <h4 className="font-bold text-secondary mb-4">Legal Pages</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:underline">Terms and conditions</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
              <li><a href="#" className="hover:underline">Cookies</a></li>
              <li><a href="#" className="hover:underline">Modern Slavery Statement</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-secondary mb-4">Important Links</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:underline">Get help</a></li>
              <li><a href="#" className="hover:underline">Add your restaurant</a></li>
              <li><a href="#" className="hover:underline">Sign up to deliver</a></li>
              <li><a href="#" className="hover:underline">Create a business account</a></li>
            </ul>
          </div>
        </div>
      </div>

    </div>

    <div className="bg-secondary py-4">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-white/80">
        <div>Order.uk Copyright 2024, All Rights Reserved.</div>
        <div className="flex gap-6 mt-2 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Pricing</a>
          <a href="#" className="hover:text-white">Do not sell or share my personal information</a>
        </div>
      </div>
    </div>
  </footer>);
};
