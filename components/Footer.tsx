import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-12 py-8 text-center text-gray-500 text-sm">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="h-px w-12 bg-gray-300"></div>
        <span className="font-display text-gray-400">Powered by Gemini AI</span>
        <div className="h-px w-12 bg-gray-300"></div>
      </div>
      <p>© {new Date().getFullYear()} AdGen. All rights reserved.</p>
    </footer>
  );
};

export default Footer;