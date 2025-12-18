import { useParams, useNavigate } from "react-router-dom";

function ExamScreen() {
  const { conceptId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-4">
        Concept: {conceptId.replace(/-/g, " ")}
      </h1>

      <p className="text-lg mb-4">
        Here you can show formulas, solved examples, shortcut tricks, and mini practice questions.
      </p>

      <div className="bg-white p-6 rounded shadow-md">
        <h2 className="text-xl font-semibold mb-2">Formulas:</h2>
        <ul className="list-disc list-inside">
          <li>Example formula 1</li>
          <li>Example formula 2</li>
          <li>Example formula 3</li>
        </ul>
      </div>
    </div>
  );
}

export default ExamScreen;