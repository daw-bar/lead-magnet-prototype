import React from 'react';
export const Footer = () => {
  return <footer className="bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex justify-start">
        <div className="flex flex-col">
          <div>
            <img src="/Group_1.svg" alt="Causo Logo" className="h-7" />
          </div>
          <div className="mt-2">
            <p className="text-white/60 text-sm">
              Find buyers while you build. © Causo 2025
            </p>
          </div>
        </div>
      </div>
    </footer>;
};