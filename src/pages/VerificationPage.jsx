import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam'; // Camera Library
import { ShieldCheck, User, Camera, RefreshCcw, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png'; // Importing your Logo

const VerificationPage = () => {
  const [step, setStep] = useState(1); // 1: PAN Entry, 2: Camera Capture
  const [panNumber, setPanNumber] = useState('');
  const [image, setImage] = useState(null);
  const webcamRef = useRef(null);
  const navigate = useNavigate();

  // Step 1: Validate PAN
  const handlePanSubmit = (e) => {
    e.preventDefault();
    if (panNumber.length === 10) {
      setStep(2); // Move to Camera Step
    } else {
      alert("Please enter a valid 10-digit PAN number");
    }
  };

  // Step 2: Capture Photo
  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImage(imageSrc);
  };

  // Step 3: Final Verify
  const handleFinalSubmit = () => {
    if (image && panNumber) {
      // Save data locally (Mock Backend)
      localStorage.setItem('candidatePan', panNumber);
      localStorage.setItem('candidatePhoto', image);
      navigate('/instructions');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      
      {/* --- BRANDING SECTION --- */}
      <div className="mb-8 text-center flex flex-col items-center">
        {/* Displaying Uploaded Logo */}
        <img src={logo} alt="Anasol Logo" className="h-16 mb-2 drop-shadow-md" />
        <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">ANASOL</h1>
        <p className="text-gray-500 tracking-widest text-xs font-medium uppercase">Consultancy Services Pvt Ltd</p>
      </div>

      {/* --- MAIN CARD --- */}
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        
        {/* STEP 1: PAN ENTRY */}
        {step === 1 && (
          <form onSubmit={handlePanSubmit} className="space-y-5 animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Identity Check</h2>
                <p className="text-gray-500 text-sm">Step 1: Enter PAN Details</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">PAN Card Number</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Ex: ABCDE1234F" 
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none uppercase font-mono"
                  value={panNumber}
                  maxLength={10}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex justify-center items-center gap-2">
              Next Step <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* STEP 2: CAMERA CAPTURE */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <Camera size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Photo Verification</h2>
                <p className="text-gray-500 text-xs">Hold your PAN Card near your face</p>
              </div>
            </div>

            {/* Camera View / Captured View */}
            <div className="relative w-full h-64 bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center border-2 border-dashed border-gray-300">
              {image ? (
                <img src={image} alt="Captured" className="w-full h-full object-cover" />
              ) : (
                <Webcam
                  audio={false}
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  className="w-full h-full object-cover"
                  videoConstraints={{ facingMode: "user" }}
                />
              )}
            </div>

            {/* Buttons */}
            {image ? (
              <div className="flex gap-2">
                <button onClick={() => setImage(null)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 flex justify-center items-center gap-2">
                  <RefreshCcw size={16} /> Retake
                </button>
                <button onClick={handleFinalSubmit} className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700">
                  Submit & Start
                </button>
              </div>
            ) : (
              <button onClick={capture} className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
                Capture Photo
              </button>
            )}
            
            <button onClick={() => setStep(1)} className="w-full text-sm text-gray-500 hover:text-gray-700 mt-2">
              Back to PAN Entry
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;