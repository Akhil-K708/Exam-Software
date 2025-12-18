import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import VerificationPage from './pages/VerificationPage';
import InstructionsPage from './pages/InstructionsPage';
import ExamPortal from './pages/AptitudeExam'; // Renamed Logic, same filename
import SuccessPage from './pages/SuccessPage'; // New Page

function App() {
  return (
    <BrowserRouter>
      <div className="w-full min-h-screen bg-slate-50">
        <Routes>
          <Route path="/" element={<VerificationPage />} />
          <Route path="/instructions" element={<InstructionsPage />} />
          <Route path="/exam/aptitude" element={<ExamPortal />} />
          <Route path="/success" element={<SuccessPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;