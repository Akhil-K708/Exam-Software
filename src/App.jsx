import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import VerificationPage from './pages/candidate/VerificationPage';
import InstructionsPage from './pages/candidate/InstructionsPage';
import AptitudeExam from './pages/candidate/AptitudeExam';
import SuccessPage from './pages/candidate/SuccessPage';
import Aptitude from './aptitude/Aptitude';
import ExamScreen from './aptitude/ExamScreen';

// Admin Placeholder Components
const AdminDashboard = () => <div className="p-10 text-2xl font-bold">Admin Dashboard: 50,000 Candidates List Here</div>;
const ManualApproval = () => <div className="p-10 text-2xl font-bold">Manual Approval Page: Review Face Mismatches</div>;

const App = () => {
  return (
    <Router>
      <Routes>
        {/* --- Candidate Routes --- */}
        {/* ఈ టోకెన్ ఏదైనా అవ్వచ్చు ప్రస్తుతానికి */}
        <Route path="/verify/:token" element={<VerificationPage />} />
        <Route path="/instructions" element={<InstructionsPage />} />
        <Route path="/exam/aptitude" element={<AptitudeExam />} />
        <Route path="/success" element={<SuccessPage />} />

        {/* --- Admin Routes --- */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manual-approval" element={<ManualApproval />} />
        
        {/* Default Route */}
        <Route path="/" element={<VerificationPage />} />

      {/* Aptitude Route */}
        <Route path="/aptitude" element={<Aptitude />} />
          <Route path="/concept/:conceptId" element={<ExamScreen />} />
      </Routes>
    </Router>
  );
};

export default App;