import React from 'react';

interface AboutModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-brand-surface rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 transform transition-all duration-300 scale-95 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 dark:bg-brand-primary rounded-full">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold font-heading text-blue-600 dark:text-brand-secondary">About Us</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 dark:text-brand-subtle hover:bg-gray-200 dark:hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-brand-surface"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 text-gray-700 dark:text-brand-text">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-brand-text mb-2">Who We Are</h3>
            <p className="text-sm leading-relaxed">
              SyncNet is an innovative project born from the passion to understand human communication through technology. We are a team of developers and data enthusiasts dedicated to making advanced AI accessible and useful for everyone.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-brand-text mb-2">Our Mission</h3>
            <p className="text-sm leading-relaxed">
              In a world flooded with data, understanding the human emotion behind the text is crucial. Our mission is to help businesses and individuals interpret customer sentiment accurately. By providing clear, actionable insights into emotional tone, we empower you to improve services, resolve issues proactively, and foster stronger connections with your audience.
            </p>
          </div>

          <div>
             <h3 className="text-lg font-semibold text-gray-800 dark:text-brand-text mb-2">Powered By</h3>
             <p className="text-sm leading-relaxed mb-4">
                We leverage cutting-edge technologies to deliver real-time, accurate analysis:
             </p>
             <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-100 dark:bg-brand-primary rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700">Google Gemini API</span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-brand-primary rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700">React</span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-brand-primary rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700">TypeScript</span>
                <span className="px-3 py-1 bg-gray-100 dark:bg-brand-primary rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700">Tailwind CSS</span>
             </div>
          </div>

          <div className="pt-4 text-center border-t border-gray-200 dark:border-brand-primary mt-6">
            <p className="text-sm text-gray-500 dark:text-brand-subtle">
              &copy; {new Date().getFullYear()} SyncNet. All rights reserved.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes modal-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-modal-in { animation: modal-in 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};