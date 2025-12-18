import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Mic, Video, AlertTriangle, MonitorPlay } from 'lucide-react';
import Header from '../components/Header'; // Ippudu idi work avthundi

const InstructionsPage = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  
  // States for permissions
  const [cameraAccess, setCameraAccess] = useState(false);
  const [micAccess, setMicAccess] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    startSystemCheck();
    return () => stopMediaTracks(); // Cleanup on unmount
  }, []);

  const startSystemCheck = async () => {
    try {
      // Asking for Camera & Mic permissions
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      
      // 1. Video Setup
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraAccess(true);
      }

      // 2. Audio Analysis (Mic Testing)
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      const javascriptNode = audioContext.createScriptProcessor(2048, 1, 1);

      analyser.smoothingTimeConstant = 0.8;
      analyser.fftSize = 1024;

      microphone.connect(analyser);
      analyser.connect(javascriptNode);
      javascriptNode.connect(audioContext.destination);

      javascriptNode.onaudioprocess = () => {
        const array = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(array);
        
        let values = 0;
        const length = array.length;
        for (let i = 0; i < length; i++) {
          values += (array[i]);
        }
        const average = values / length;
        setAudioLevel(average * 2); // Increasing sensitivity for visual
      };

      setMicAccess(true);

    } catch (err) {
      console.error("Permission Denied:", err);
      setError("Camera or Microphone blocked. Please allow permissions in browser settings.");
      setCameraAccess(false);
      setMicAccess(false);
    }
  };

  const stopMediaTracks = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
    }
  };

  const startExam = () => {
    // 1. Force Full Screen
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen().catch(err => {
        console.log("Full screen denied", err);
      });
    }

    // 2. Navigate to Exam
    navigate('/exam/aptitude');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Branding Header */}
      <Header />

      <div className="flex-grow container mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">System Compatibility Check</h1>
        <p className="text-center text-gray-500 mb-8">Please ensure your camera and microphone are working correctly.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* LEFT SIDE: SYSTEM CHECK */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MonitorPlay className="text-blue-600" /> Live System Feed
            </h2>

            {/* Camera Preview */}
            <div className="relative w-full h-64 bg-black rounded-lg overflow-hidden mb-4 border-2 border-gray-100">
              <video 
                ref={videoRef} 
                autoPlay 
                muted 
                className="w-full h-full object-cover transform scale-x-[-1]" // Mirror effect
              ></video>
              
              {/* Status Badge */}
              <div className="absolute top-3 right-3 bg-black/60 px-3 py-1 rounded-full flex items-center gap-2 backdrop-blur-sm">
                 <div className={`w-3 h-3 rounded-full ${cameraAccess ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                 <span className="text-white text-xs font-medium">REC</span>
              </div>
            </div>

            {/* Mic Visualizer */}
            <div className="mb-4">
               <div className="flex justify-between text-sm text-gray-600 mb-1">
                 <span className="flex items-center gap-2"><Mic size={16}/> Microphone Level</span>
                 <span className={audioLevel > 10 ? "text-green-600 font-bold" : "text-gray-400"}>
                    {audioLevel > 10 ? "Detecting Audio..." : "Silent"}
                 </span>
               </div>
               {/* Sound Bar */}
               <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                 <div 
                    className="bg-green-500 h-full transition-all duration-100 ease-out" 
                    style={{ width: `${Math.min(audioLevel, 100)}%` }}
                 ></div>
               </div>
            </div>

            {/* Status Checklist */}
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                 <span className="flex items-center gap-2 text-gray-700 font-medium"><Video size={18} className="text-blue-500"/> Camera Access</span>
                 {cameraAccess ? <CheckCircle className="text-green-500" size={20}/> : <XCircle className="text-red-500" size={20}/>}
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                 <span className="flex items-center gap-2 text-gray-700 font-medium"><Mic size={18} className="text-blue-500"/> Microphone Access</span>
                 {micAccess ? <CheckCircle className="text-green-500" size={20}/> : <XCircle className="text-red-500" size={20}/>}
              </div>
            </div>

            {error && <p className="text-red-500 text-sm mt-4 text-center bg-red-50 p-2 rounded">{error}</p>}
          </div>

          {/* RIGHT SIDE: INSTRUCTIONS */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Exam Instructions</h2>
              <ul className="space-y-4 text-gray-600 text-sm">
                <li className="flex gap-3">
                  <div className="min-w-[6px] h-[6px] rounded-full bg-blue-500 mt-2"></div>
                  <p><strong>Full Screen Mode:</strong> The exam will run in full-screen mode. Do not exit full screen.</p>
                </li>
                <li className="flex gap-3">
                  <div className="min-w-[6px] h-[6px] rounded-full bg-blue-500 mt-2"></div>
                  <p><strong>No Tab Switching:</strong> Do not switch tabs or open other windows. Doing so will trigger a warning.</p>
                </li>
                <li className="flex gap-3">
                  <div className="min-w-[6px] h-[6px] rounded-full bg-blue-500 mt-2"></div>
                  <p><strong>Proctoring Active:</strong> Your camera and microphone will remain on. Multiple faces or voices will lead to disqualification.</p>
                </li>
                <li className="flex gap-3">
                  <div className="min-w-[6px] h-[6px] rounded-full bg-blue-500 mt-2"></div>
                  <p><strong>Warning Limit:</strong> 3 Warnings will result in automatic termination of the exam.</p>
                </li>
              </ul>
            </div>

            {/* Start Button */}
            <div className="mt-8">
              <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg flex gap-3 mb-4">
                <AlertTriangle className="text-yellow-600 flex-shrink-0" size={20} />
                <p className="text-xs text-yellow-700">
                  By clicking "Start Exam", you agree to be monitored via webcam and microphone for the duration of the test.
                </p>
              </div>

              <button 
                onClick={startExam}
                disabled={!cameraAccess || !micAccess}
                className={`w-full py-4 rounded-lg font-bold text-lg transition shadow-lg flex items-center justify-center gap-2 ${
                  cameraAccess && micAccess 
                  ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/30 cursor-pointer' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {cameraAccess && micAccess ? "Start Assessment" : "Waiting for Permissions..."}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default InstructionsPage;