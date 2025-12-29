
import { useState } from "react";
import Form from "./components/Form";
import jsPDF from "jspdf";
import toast, { Toaster } from "react-hot-toast";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    objective: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    certifications: "",
  });

  const generatePDF = () => {
    // Required fields except Experience
    const required = ["name", "email", "contact", "objective", "education", "skills", "projects", "certifications"];
    const missing = required.filter((field) => !formData[field]?.trim());

    if (missing.length > 0) {
      toast.error("Please fill all required fields.");
      //alert("Please fill all required fields (Experience is optional) before downloading!");
      return;
    }

    const doc = new jsPDF("p", "mm", "a4");
    let y = 20;
    const left = 20;
    const width = 170;
    const pageWidth = doc.internal.pageSize.getWidth();

    // ===== NAME =====
    doc.setFont("cambria", "bold");
    doc.setFontSize(22);
    doc.text(formData.name || "Full Name", pageWidth / 2, y, { align: "center" });
    y += 7;

    // ===== CONTACT =====
    let contactParts = [];
    if (formData.email) contactParts.push(`Email: ${formData.email}`);
    if (formData.contact) contactParts.push(`Contact: ${formData.contact}`);
    const contactLine = contactParts.join(" | ");
    doc.setFont("cambria", "normal");
    doc.setFontSize(12);
    doc.text(contactLine, pageWidth / 2, y, { align: "center" });
    y += 6;
    doc.line(20, y, pageWidth - 20, y);
    y += 6;

    // ===== SECTION FUNCTION =====
    const addSection = (title, content) => {
      if (!content) return;
      doc.setFont("cambria", "bold");
      doc.setFontSize(15);
      doc.text(title, left, y);
      y += 6;
      doc.setFont("cambria", "normal");
      doc.setFontSize(12);
      const text = doc.splitTextToSize(content, width);
      doc.text(text, left, y);
      y += text.length * 5 + 4;
    };

    // ===== SECTIONS =====
    addSection("Objective", formData.objective);
    addSection("Education", formData.education);
    addSection("Skills", formData.skills);
    addSection("Projects", formData.projects);
    addSection("Experience", formData.experience); // optional
    addSection("Certifications", formData.certifications);

    // Dynamic file name
    const fileName =
      (formData.name ? formData.name : "Resume").trim().replace(/\s+/g, "-") + "-Resume.pdf";
    doc.save(fileName);
    toast.success("PDF downloaded successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-teal-900 to-cyan-900 flex items-center justify-center p-6 ">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full max-w-3xl bg-gray-700 shadow-2xl rounded-xl p-8 border border-cyan-500/30">
        <h1 className="text-4xl font-extrabold text-center text-white mb-8">
          Resume Maker
        </h1>

        <Form setFormData={setFormData} />

        <div className="flex flex-col md:flex-row gap-4 mt-6">
          <button
            onClick={generatePDF}
            className="flex-1 bg-gray-500 hover:bg-gray-400 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>
    
  );
}

export default App;