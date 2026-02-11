function PdfViewer({ pdfUrl }) {
  return (
    <iframe
      src={`http://localhost:5000${pdfUrl}`}
      width="100%"
      height="500px"
      title="Project PDF"
    />
  );
}

export default PdfViewer;
