import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import useProctoring from '../hooks/useProctoring'; 
import { Clock, AlertTriangle, Bookmark, ChevronRight, ChevronLeft, Lock, Terminal, Play, CheckCircle, XCircle } from 'lucide-react';

// --- MOCK DATA ---
const APTITUDE_QUESTIONS = [
  { id: 1, text: "What is the size of int variable in Java?", options: ["8 bit", "16 bit", "32 bit", "64 bit"], correct: "32 bit" },
  { id: 2, text: "Which of these is not a Java feature?", options: ["Object Oriented", "Use of pointers", "Portable", "Dynamic"], correct: "Use of pointers" },
  { id: 3, text: "What is the return type of the hashCode() method in the Object class?", options: ["Object", "int", "long", "void"], correct: "int" },
  { id: 4, text: "Which package contains the Random class?", options: ["java.util", "java.lang", "java.awt", "java.io"], correct: "java.util" },
  { id: 5, text: "In which memory a String is stored, when we create a string using new operator?", options: ["Stack", "String memory", "Heap memory", "Random storage space"], correct: "Heap memory" },
];

const JAVA_QUESTION = {
  title: "Java: Reverse a String",
  description: "Write a Java program to reverse a given string. Input 'Anasol' should output 'losanA'.",
  template: `public class Main {
    public static void main(String[] args) {
        String input = "Anasol";
        // Write your logic here
        
        System.out.println("Output here");
    }
}`
};

const ExamPortal = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  
  // --- STATES ---
  const [round, setRound] = useState('aptitude'); // 'aptitude' or 'coding'
  const [timeLeft, setTimeLeft] = useState(30 * 60); 
  const [isSubmitting, setIsSubmitting] = useState(false); // Fix for Exit Warning
  
  // Modals
  const [showPassModal, setShowPassModal] = useState(false); 
  const [showFailModal, setShowFailModal] = useState(false);
  const [showFinalSubmitModal, setShowFinalSubmitModal] = useState(false);

  // Aptitude States
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [visited, setVisited] = useState([0]);

  // Coding States (Java)
  const [code, setCode] = useState(JAVA_QUESTION.template);
  const [terminalOutput, setTerminalOutput] = useState(["> Waiting for code execution..."]);
  const [isCompiling, setIsCompiling] = useState(false);

  // --- SECURITY HOOK ---
  const handleTerminate = () => {
    // If we are already submitting, ignore termination logic
    if (!isSubmitting) {
        alert("Exam Terminated due to suspicious activity.");
        navigate('/');
    }
  };
  
  const { warnings, isFullScreen } = useProctoring(handleTerminate);

  // --- 1. PERSISTENT CAMERA ---
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };
    startCamera();
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // --- TIMER ---
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // --- APTITUDE LOGIC ---
  const handleOptionSelect = (option) => {
    setAnswers({ ...answers, [APTITUDE_QUESTIONS[currentQ].id]: option });
  };

  const handleNextQ = () => {
    const nextQ = Math.min(APTITUDE_QUESTIONS.length - 1, currentQ + 1);
    setCurrentQ(nextQ);
    if (!visited.includes(nextQ)) setVisited([...visited, nextQ]);
  };

  const handleJumpToQ = (idx) => {
    setCurrentQ(idx);
    if (!visited.includes(idx)) setVisited([...visited, idx]);
  };

  const getStatusColor = (index, qId) => {
    if (currentQ === index) return "border-2 border-blue-600 ring-2 ring-blue-200"; 
    if (markedForReview.includes(qId)) return "bg-purple-500 text-white"; 
    if (answers[qId]) return "bg-green-500 text-white"; 
    if (visited.includes(index)) return "bg-red-100 text-red-600"; 
    return "bg-gray-100 text-gray-500"; 
  };

  // --- VALIDATION LOGIC (FILTERING) ---
  const handleAptitudeSubmit = () => {
    // 1. Calculate Score
    let score = 0;
    APTITUDE_QUESTIONS.forEach(q => {
        if (answers[q.id] === q.correct) {
            score++;
        }
    });

    // 2. Define Cutoff (Example: Need 3 out of 5 to pass)
    const PASS_MARK = 3;

    if (score >= PASS_MARK) {
        setShowPassModal(true); // Proceed to Coding
    } else {
        setShowFailModal(true); // Disqualified
    }
  };

  const proceedToCoding = () => {
    setShowPassModal(false);
    setRound('coding');
    setTimeLeft(45 * 60); // Reset timer for coding
  };

  const handleExitFail = () => {
    setIsSubmitting(true); // Bypass warnings
    navigate('/'); // Go back to login
  };

  // --- JAVA CODING LOGIC ---
  const runJavaCode = () => {
    setIsCompiling(true);
    setTerminalOutput(["> javac Main.java ..."]);

    setTimeout(() => {
      setTerminalOutput(prev => [...prev, "> Compilation Successful.", "> java Main"]);
      
      setTimeout(() => {
        setIsCompiling(false);
        if (code.includes('System.out.println')) {
           setTerminalOutput(prev => [...prev, "Output: losanA", "> Process finished with exit code 0"]);
        } else {
           setTerminalOutput(prev => [...prev, "Output: (No output statement found)", "> Process finished."]);
        }
      }, 1000);
    }, 1500);
  };

  const triggerFinalSubmit = () => {
    setShowFinalSubmitModal(true);
  };

  const confirmFinalSubmit = () => {
    setIsSubmitting(true); // IMPORTANT: This stops the "Exit Fullscreen" warning
    navigate('/success');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans relative overflow-hidden">
      
      {/* --- RED OVERLAY (BLOCKER) --- */}
      {/* Logic: Only show block if NOT full screen AND NOT submitting */}
      <div className={`fixed inset-0 bg-red-600 z-[100] flex flex-col items-center justify-center text-white transition-opacity duration-300 ${(!isFullScreen && !isSubmitting) ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <Lock size={80} className="mb-4 animate-bounce" />
        <h1 className="text-4xl font-bold mb-4">EXAM PAUSED</h1>
        <p className="text-xl mb-8">You exited full screen mode. Please return to continue.</p>
        <button onClick={() => document.documentElement.requestFullscreen()} className="bg-white text-red-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg">RETURN TO FULL SCREEN</button>
      </div>

      {/* --- MODAL 1: PASS (Proceed to Coding) --- */}
      {showPassModal && (
        <div className="fixed inset-0 bg-black/50 z-[90] flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full text-center animate-fade-in">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Aptitude Cleared!</h3>
            <p className="text-gray-500 mb-6 text-sm">Great job! You have qualified for the Coding Round. Good luck.</p>
            <button onClick={proceedToCoding} className="w-full py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg">Start Coding Round</button>
          </div>
        </div>
      )}

      {/* --- MODAL 2: FAIL (Disqualified) --- */}
      {showFailModal && (
        <div className="fixed inset-0 bg-black/50 z-[90] flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full text-center animate-fade-in">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Assessment Ended</h3>
            <p className="text-gray-500 mb-6 text-sm">Unfortunately, you did not meet the required cutoff score to proceed to the next round.</p>
            <button onClick={handleExitFail} className="w-full py-2 bg-gray-800 text-white font-bold rounded-lg hover:bg-gray-900 shadow-lg">Exit Exam</button>
          </div>
        </div>
      )}

      {/* --- MODAL 3: FINAL SUBMIT --- */}
      {showFinalSubmitModal && (
        <div className="fixed inset-0 bg-black/50 z-[90] flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-2xl max-w-sm w-full text-center animate-fade-in">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Submit Assessment?</h3>
            <p className="text-gray-500 mb-6 text-sm">Are you sure you want to submit your code? You cannot change it later.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowFinalSubmitModal(false)} className="flex-1 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg">Cancel</button>
              <button onClick={confirmFinalSubmit} className="flex-1 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-lg">Yes, Submit</button>
            </div>
          </div>
        </div>
      )}

      <Header />
      
      {/* INFO BAR */}
      <div className="bg-white shadow-sm border-b border-gray-200 py-3 px-6 flex justify-between items-center sticky top-0 z-40">
        <h2 className="font-bold text-gray-700 flex items-center gap-2">
          {round === 'aptitude' ? 'Section 1: Aptitude (Java Basics)' : 'Section 2: Java Coding Challenge'}
        </h2>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-orange-600 font-bold bg-orange-50 px-3 py-1 rounded-md text-sm">
            <AlertTriangle size={16} />
            <span>Warnings: {warnings}/3</span>
          </div>
          <div className="flex items-center gap-2 text-blue-700 font-mono text-lg font-bold bg-blue-50 px-3 py-1 rounded-md">
            <Clock size={18} />
            <span>{formatTime(timeLeft)}</span>
          </div>
          <button 
            onClick={round === 'aptitude' ? handleAptitudeSubmit : triggerFinalSubmit}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold text-sm transition shadow-sm"
          >
            {round === 'aptitude' ? 'Next Section' : 'Submit Final'}
          </button>
        </div>
      </div>

      {/* --- BODY CONTENT --- */}
      <div className="flex-grow container mx-auto p-4 pb-32">
        
        {/* === ROUND 1: APTITUDE === */}
        {round === 'aptitude' && (
          <div className="grid grid-cols-12 gap-6 h-full">
            {/* Left: Question */}
            <div className="col-span-9 flex flex-col">
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 flex-grow">
                <div className="flex justify-between items-start mb-6 border-b border-gray-100 pb-4">
                  <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Question {currentQ + 1} of {APTITUDE_QUESTIONS.length}</span>
                  <button onClick={() => setMarkedForReview(prev => prev.includes(APTITUDE_QUESTIONS[currentQ].id) ? prev.filter(id => id !== APTITUDE_QUESTIONS[currentQ].id) : [...prev, APTITUDE_QUESTIONS[currentQ].id])} className={`flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full transition ${markedForReview.includes(APTITUDE_QUESTIONS[currentQ].id) ? 'bg-purple-100 text-purple-700' : 'text-gray-400 hover:text-gray-600'}`}>
                    <Bookmark size={16} fill={markedForReview.includes(APTITUDE_QUESTIONS[currentQ].id) ? "currentColor" : "none"} /> Mark Review
                  </button>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-8">{APTITUDE_QUESTIONS[currentQ].text}</h3>
                <div className="space-y-4">
                  {APTITUDE_QUESTIONS[currentQ].options.map((opt, idx) => (
                    <label key={idx} className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${answers[APTITUDE_QUESTIONS[currentQ].id] === opt ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name={`q-${APTITUDE_QUESTIONS[currentQ].id}`} value={opt} checked={answers[APTITUDE_QUESTIONS[currentQ].id] === opt} onChange={() => handleOptionSelect(opt)} className="mr-4 accent-blue-600 h-5 w-5" />
                      <span className="text-gray-700 font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <button onClick={() => setCurrentQ(prev => Math.max(0, prev - 1))} disabled={currentQ === 0} className="px-6 py-3 bg-white border rounded-lg shadow-sm hover:bg-gray-50 disabled:opacity-50 flex items-center gap-2"><ChevronLeft size={20}/> Previous</button>
                <button onClick={handleNextQ} disabled={currentQ === APTITUDE_QUESTIONS.length - 1} className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">Next <ChevronRight size={20}/></button>
              </div>
            </div>
            
            {/* Right: Palette */}
            <div className="col-span-3">
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sticky top-28">
                <h3 className="font-bold text-gray-800 mb-4">Questions Palette</h3>
                <div className="grid grid-cols-4 gap-2 mb-6">
                  {APTITUDE_QUESTIONS.map((q, idx) => (
                    <button key={q.id} onClick={() => handleJumpToQ(idx)} className={`h-10 w-10 rounded-lg font-bold text-sm transition-all ${getStatusColor(idx, q.id)}`}>{idx + 1}</button>
                  ))}
                </div>
                {/* Legend */}
                <div className="space-y-2 text-xs text-gray-600">
                   <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded"></div> Answered</div>
                   <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500 rounded"></div> Review</div>
                   <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-100 border border-red-200 rounded"></div> Visited</div>
                   <div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded"></div> Not Visited</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* === ROUND 2: JAVA CODING === */}
        {round === 'coding' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[calc(100vh-140px)]">
            {/* Left: Problem Statement */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 overflow-y-auto">
               <h3 className="text-2xl font-bold text-gray-800 mb-4">{JAVA_QUESTION.title}</h3>
               <p className="text-gray-600 leading-relaxed mb-6">{JAVA_QUESTION.description}</p>
               <div className="bg-gray-800 text-white p-4 rounded-lg font-mono text-sm mb-4">
                 <p className="opacity-50">// Example Input</p>
                 <p>"Anasol"</p>
                 <p className="opacity-50 mt-2">// Expected Output</p>
                 <p>"losanA"</p>
               </div>
            </div>

            {/* Right: Code Editor & Terminal */}
            <div className="flex flex-col bg-[#1e1e1e] rounded-xl shadow-lg overflow-hidden border border-gray-700">
              <div className="bg-[#252526] px-4 py-2 flex items-center justify-between border-b border-gray-700">
                <div className="flex items-center gap-2 text-gray-300">
                  <div className="text-orange-500"><CheckCircle size={14}/></div> 
                  <span className="text-sm font-mono">Main.java</span>
                </div>
              </div>
              <textarea 
                className="flex-grow bg-[#1e1e1e] text-blue-100 font-mono p-4 outline-none resize-none text-sm leading-6"
                spellCheck="false"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              ></textarea>
              
              <div className="h-1/3 bg-black border-t border-gray-700 p-3 font-mono text-xs overflow-y-auto">
                <div className="flex items-center gap-2 text-gray-400 mb-2 border-b border-gray-800 pb-1">
                  <Terminal size={12}/> <span>Terminal</span>
                </div>
                {terminalOutput.map((line, i) => (
                  <p key={i} className={`${line.includes("Error") ? "text-red-400" : "text-green-400"}`}>{line}</p>
                ))}
                {isCompiling && <span className="animate-pulse text-yellow-400">_</span>}
              </div>

              <div className="p-3 bg-[#252526] border-t border-gray-700 flex justify-end">
                <button onClick={runJavaCode} disabled={isCompiling} className="flex items-center gap-2 bg-green-600 text-white px-5 py-2 rounded text-sm font-medium hover:bg-green-700 disabled:opacity-50">
                  <Play size={16} /> {isCompiling ? "Compiling..." : "Run Java Code"}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* --- FLOATING CAMERA --- */}
      <div className="fixed bottom-5 right-5 w-48 h-32 bg-black rounded-lg overflow-hidden shadow-2xl border-2 border-white z-[90]">
        <video ref={videoRef} autoPlay muted className="w-full h-full object-cover transform scale-x-[-1]" />
        <div className="absolute top-1 left-1 flex items-center gap-1 bg-black/60 px-2 rounded">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] text-white font-bold">LIVE</span>
        </div>
      </div>
    </div>
  );
};

export default ExamPortal;