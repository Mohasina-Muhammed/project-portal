import { useState } from "react";
import api from "../services/api";

export default function UploadSection({ projectId }) {
  const [zip, setZip] = useState(null);
  const [pdf, setPdf] = useState(null);

  const uploadZip = async () => {
    if (!zip) return alert("Select ZIP file");

    const formData = new FormData();
    formData.append("file", zip);

    await api.post(`/projects/${projectId}/upload-zip`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("ZIP uploaded");
  };

  const uploadPdf = async () => {
    if (!pdf) return alert("Select PDF");

    const formData = new FormData();
    formData.append("file", pdf);

    await api.post(`/projects/${projectId}/upload-pdf`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    alert("PDF uploaded");
  };

  return (
    <div className="space-y-4">
      <div>
        <input type="file" accept=".zip" onChange={e => setZip(e.target.files[0])} />
        <button onClick={uploadZip} className="btn">Upload ZIP</button>
      </div>

      <div>
        <input type="file" accept="application/pdf" onChange={e => setPdf(e.target.files[0])} />
        <button onClick={uploadPdf} className="btn">Upload PDF</button>
      </div>
    </div>
  );
}
