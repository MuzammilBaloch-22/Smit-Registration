
import React from 'react';
import { FacebookIcon, TwitterIcon, YoutubeIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-6 md:space-y-0">
          <div className="flex items-center space-x-4">
            <img
              src="https://mail.saylaniwelfare.com/static/media/logo_saylaniwelfare.22bf709605809177256c.png"
              alt="Saylani Welfare Logo"
              className="h-14 w-auto"
            />
            <div className="flex flex-col">
              {/* <span className="font-bold text-lg">Saylani Welfare</span> */}
              <span className="text-sm text-gray-400">International Trust</span>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Saylani Welfare International Trust | All Rights Reserved
          </p>

          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <FacebookIcon className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <TwitterIcon className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <YoutubeIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
