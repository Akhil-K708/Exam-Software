import React from 'react';
import { CheckCircle } from 'lucide-react';
import Header from '../../components/common/Header';

const SuccessPage = () => {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col">
      <Header />
      <div className="flex-grow flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="bg-white p-10 rounded-2xl shadow-xl flex flex-col items-center max-w-lg">
          <div className="bg-green-100 p-4 rounded-full mb-6">
            <CheckCircle size={64} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Assessment Submitted!</h1>
          <p className="text-gray-600 mb-8">
            Congratulations! You have successfully completed both the Aptitude and Coding rounds. 
            Our HR team will review your code and get back to you shortly.
          </p>
          <div className="bg-gray-100 p-4 rounded-lg w-full">
            <p className="text-sm text-gray-500 font-medium">Application ID: ANASOL-{Math.floor(Math.random() * 10000)}</p>
            <p className="text-xs text-gray-400 mt-1">You can close this window now.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;