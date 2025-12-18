import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Mic, Video, MonitorPlay } from 'lucide-react';
import Header from '../../components/common/Header'; // Updated path

const InstructionsPage = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [cameraAccess, setCameraAccess] = useState(false);
  const [micAccess, setMicAccess] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);

  useEffect(() => {
    startSystemCheck();
    return () => stopMediaTracks();
  }, []);

  const startSystemCheck = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraAccess(true);
      }
      setMicAccess(true);
      // Audio Level Logic ikkada add cheyochu
    } catch (err) {
      setCameraAccess(false);
      setMicAccess(false);
    }
  };

  const stopMediaTracks = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      <div className="flex-grow container mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-center mb-8">System Compatibility Check</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-lg">
             <video ref={videoRef} autoPlay muted className="w-full h-64 bg-black rounded-lg transform scale-x-[-1]"></video>
             <div className="mt-4 space-y-2">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                   <span>Camera Access</span>
                   {cameraAccess ? <CheckCircle className="text-green-500" /> : <XCircle className="text-red-500" />}
                </div>
             </div>
          </div>
          <button 
            onClick={() => navigate('/exam/aptitude')}
            disabled={!cameraAccess || !micAccess}
            className="bg-blue-600 text-white p-4 rounded-lg font-bold disabled:bg-gray-300"
          >
            Start Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionsPage;