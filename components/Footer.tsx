import React from 'react';

interface FooterProps {
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAbout, onOpenContact }) => {
  return (
    <footer className="bg-white dark:bg-brand-surface border-t border-gray-200 dark:border-brand-primary p-4 text-center text-sm md:text-base shadow-inner mt-auto transition-colors duration-300">
      <div className="flex flex-wrap justify-center items-center gap-x-2 text-gray-500 dark:text-brand-subtle">
        <span>Powered by</span>
        <a
          href="https://ai.google.dev/gemini-api"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 font-heading border-b-2 border-transparent transition-all duration-300 hover:border-red-500"
        >
          Google Gemini API
        </a>
        <span className="text-gray-300 dark:text-gray-700">|</span>
        <button
          onClick={onOpenAbout}
          className="hover:text-red-600 dark:hover:text-brand-secondary transition-colors duration-200 focus:outline-none focus:underline"
        >
          About Us
        </button>
        <span className="text-gray-300 dark:text-gray-700">|</span>
        <button
          onClick={onOpenContact}
          className="hover:text-red-600 dark:hover:text-brand-secondary transition-colors duration-200 focus:outline-none focus:underline"
        >
          Contact Us
        </button>
      </div>
    </footer>
  );
};