import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam'; 
import { ShieldCheck, User, Camera, RefreshCcw, ArrowRight } from 'lucide-react';
import logo from '../../assets/logo.png'; 

const VerificationPage = () => {
  const [step, setStep] = useState(1); 
  const [panNumber, setPanNumber] = useState('');
  const [image, setImage] = useState(null);
  const webcamRef = useRef(null);
  const navigate = useNavigate();

  const handlePanSubmit = (e) => {
    e.preventDefault();
    if (panNumber.length === 10) {
      setStep(2); 
    } else {
      alert("Please enter a valid 10-digit PAN number");
    }
  };

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImage(imageSrc);
  };

  const handleFinalSubmit = () => {
    if (image && panNumber) {
      localStorage.setItem('candidatePan', panNumber);
      localStorage.setItem('candidatePhoto', image);
      navigate('/instructions');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="mb-8 text-center flex flex-col items-center">
        <img src={logo} alt="Anasol Logo" className="h-16 mb-2 drop-shadow-md" />
        <h1 className="text-3xl font-extrabold text-blue-900 tracking-tight">ANASOL</h1>
        <p className="text-gray-500 tracking-widest text-xs font-medium uppercase">Consultancy Services Pvt Ltd</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        {step === 1 && (
          <form onSubmit={handlePanSubmit} className="space-y-5">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <ShieldCheck size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Identity Check</h2>
            </div>
            <input 
              type="text" 
              placeholder="Ex: ABCDE1234F" 
              className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg outline-none uppercase font-mono"
              value={panNumber}
              maxLength={10}
              onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
            />
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold flex justify-center items-center gap-2">
              Next Step <ArrowRight size={18} />
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-center h-64 bg-gray-900 rounded-lg overflow-hidden border-2 border-dashed border-gray-300">
              {image ? (
                <img src={image} alt="Captured" className="w-full h-full object-cover" />
              ) : (
                <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-full object-cover" />
              )}
            </div>
            {image ? (
              <div className="flex gap-2">
                <button onClick={() => setImage(null)} className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg flex justify-center items-center gap-2">
                  <RefreshCcw size={16} /> Retake
                </button>
                <button onClick={handleFinalSubmit} className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium">
                  Submit & Start
                </button>
              </div>
            ) : (
              <button onClick={capture} className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold">
                Capture Photo
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerificationPage;