import { useNavigate } from "react-router-dom";

function Aptitude() {
  const navigate = useNavigate();

  const aptitudeConcepts = [
    { id: 1, conceptName: "Percentages" },
    { id: 2, conceptName: "Ratio & Proportion" },
    { id: 3, conceptName: "Time & Work" },
    { id: 4, conceptName: "Time, Speed & Distance" },
    { id: 5, conceptName: "Profit & Loss" },
    { id: 6, conceptName: "Simple & Compound Interest" },
    { id: 7, conceptName: "Averages" },
    { id: 8, conceptName: "Number System" },
    { id: 9, conceptName: "Permutations & Combinations" },
    { id: 10, conceptName: "Probability" }
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
        Aptitude Concepts
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {aptitudeConcepts.map((concept) => (
          <div
            key={concept.id} // Use the unique ID as the key
            onClick={() => 
              // You can navigate by ID or by a slug version of the name
              navigate(`/concept/${concept.id}`)
            }
            className="bg-white rounded-xl shadow-md p-6 text-center cursor-pointer 
                       hover:bg-blue-600 hover:text-white 
                       transition-all duration-300 ease-in-out 
                       hover:-translate-y-1"
          >
            <p className="text-lg font-medium">{concept.conceptName}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Aptitude;