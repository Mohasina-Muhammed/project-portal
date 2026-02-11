import Sidebar from "../components/Sidebar";
import { useRef, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [projectName, setProjectName] = useState("");
  const [deadline, setDeadline] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const zipRef = useRef();

  const uploadZip = async (file) => {
  if (!projectName || !deadline) {
    alert("Project name and deadline are required");
    return;
  }

  const formData = new FormData();
  formData.append("zip", file);
  formData.append("projectName", projectName);
  formData.append("deadline", deadline);

  await api.post("/submissions/uploadZip", formData);

  alert("Project uploaded successfully");
};

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-8">
        <h1 className="text-2xl mb-6">Hello {user?.name} 👋</h1>
        
        <div className="mb-6 space-y-4">
      <input
        type="text"
        placeholder="Project Name"
        className="border p-2 rounded w-64"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
      />

      <input
        type="date"
        className="border p-2 rounded"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
    </div>

        <button
          onClick={() => zipRef.current.click()}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Upload Project (ZIP)
        </button>

        <input
          type="file"
          accept=".zip"
          hidden
          ref={zipRef}
          onChange={(e) => uploadZip(e.target.files[0])}
        />
      </div>
    </div>
  );
}
