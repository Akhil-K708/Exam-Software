import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/common/Header'; // Updated path
import useProctoring from '../../hooks/useProctoring'; // Updated path

const ExamPortal = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60);

  const handleTerminate = () => {
    alert("Exam Terminated due to suspicious activity.");
    navigate('/');
  };
  
  const { warnings, isFullScreen } = useProctoring(handleTerminate);

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch (err) { console.error(err); }
    };
    startCamera();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="p-6">
        <h2 className="text-2xl font-bold">Aptitude Round</h2>
        <div className="text-red-600 font-bold">Warnings: {warnings}/3</div>
        {/* Question logic goes here */}
        <button onClick={() => navigate('/success')} className="bg-green-600 text-white p-3 rounded mt-4">Submit Exam</button>
      </div>
      <div className="fixed bottom-5 right-5 w-48 h-32 bg-black rounded-lg border-2 border-white overflow-hidden">
        <video ref={videoRef} autoPlay muted className="w-full h-full object-cover transform scale-x-[-1]" />
      </div>
    </div>
  );
};

export default ExamPortal;