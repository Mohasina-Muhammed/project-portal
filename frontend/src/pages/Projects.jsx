import { useEffect, useState } from "react";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

export default function Projects() {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    api
      .get("/submissions")
      .then(res => setSubs(res.data))
      .catch(err => console.error(err));
  }, []);

  const uploadPdf = async (id, file) => {
    const fd = new FormData();
    fd.append("pdf", file);
    await api.post(`/submissions/${id}/uploadPdf`, fd);
    setSubs(prev =>
      prev.map(p =>
        p._id === id ? { ...p, pdfFile: "uploaded" } : p
      )
    );
  };

  const handlePdfClick = (id) => {
    document.getElementById(`pdf-${id}`).click();
  };
  const deleteProject = async (id) => {
  await api.delete(`/submissions/${id}`);
  setSubs(prev => prev.filter(p => p._id !== id));
};

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-8 w-full">
        <h2 className="text-xl mb-6">My Projects</h2>

        {subs.length === 0 && <p>No projects uploaded yet.</p>}

        {subs.map(s => {
          const isOverdue = new Date(s.deadline) < new Date();

          return (
            <div key={s._id} className="border p-4 mb-4 rounded">
              <p className="font-semibold">{s.projectName}</p>

              <p className="text-sm text-gray-600">
                Deadline: {new Date(s.deadline).toLocaleDateString()}
                <span
                  className={`ml-2 font-semibold ${
                    isOverdue ? "text-red-600" : "text-green-600"
                  }`}
                >
                  {isOverdue ? "Overdue" : "Active"}
                </span>
              </p>

              <a
                href={`/uploads/zips/${s.zipFile}`}
                className="text-blue-600 block mt-2"
              >
                Download ZIP
              </a>

              {/* PDF section */}
              {s.pdfFile ? (
                <a
                  href={`http://localhost:5000/uploads/pdfs/${s.pdfFile}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 mt-2 inline-block"
                >
                  View PDF
                </a>
              ) : !isOverdue ? (
                <>
                  <button
                    onClick={() => handlePdfClick(s._id)}
                    className="bg-blue-600 text-white px-3 py-1 rounded mt-2"
                  >
                    Upload PDF
                  </button>

                  <input
                    type="file"
                    accept=".pdf"
                    hidden
                    id={`pdf-${s._id}`}
                    onChange={(e) => uploadPdf(s._id, e.target.files[0])}
                  />
                </>
              ) : (
                <p className="text-red-500 mt-2">
                  Deadline passed — PDF upload disabled
                </p>
              )}
              <button
              onClick={() => deleteProject(s._id)}
              className="text-red-600 ml-4"
            >
              Delete
            </button>

            </div>
          );
        })}
      </div>
    </div>
  );
}
