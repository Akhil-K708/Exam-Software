// src/App.jsx snippet
<Routes>
  {/* --- CANDIDATE ROUTES (Public / Tokenized) --- */}
  <Route path="/verify/:token" element={<VerificationPage />} />
  <Route path="/instructions" element={<InstructionsPage />} />
  <Route path="/exam/aptitude" element={<ExamPortal />} />
  <Route path="/success" element={<SuccessPage />} />

  {/* --- ADMIN ROUTES (Protected) --- */}
  <Route path="/admin-login" element={<AdminLogin />} />
  <Route path="/admin/dashboard" element={<AdminDashboard />} />
  <Route path="/admin/manual-approval" element={<ManualApproval />} />
</Routes>