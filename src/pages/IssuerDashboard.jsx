import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Upload, FileText, CheckCircle, Lock, Database } from 'lucide-react';

const IssuerDashboard = () => {
    const [file, setFile] = useState(null);
    const [rollNo, setRollNo] = useState('');
const [degree, setDegree] = useState('');

    const [collegeName, setCollegeName] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState(null);
    const [studentEmail, setStudentEmail] = useState("");

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleIssue = async () => {
        if (!file || !rollNo || !studentEmail || !collegeName || !degree) {
          alert("Fill all fields and upload PDF");
          return;
        }
      
        try {
          setIsProcessing(true);
      
          const token = localStorage.getItem("token");
          console.log("TOKEN:", token);
      
          const formData = new FormData();
          formData.append("rollNo", rollNo);
          formData.append("studentEmail", studentEmail);
          formData.append("collegeName", collegeName);
          formData.append("degree", degree);
          formData.append("document", file);
      
          const res = await fetch("http://localhost:5000/api/credentials/create", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`   // DO NOT add Content-Type
            },
            body: formData
          });
      
          const data = await res.json();
          console.log("UPLOAD RESPONSE:", data);
      
          if (!res.ok) {
            alert(data.msg || "Upload failed");
            return;
          }
      
          setResult(data.credential);
      
          // Reset fields
          setFile(null);
          setRollNo('');
          setStudentEmail('');
          setCollegeName('');
          setDegree('');
      
          alert("Certificate uploaded and saved in MongoDB!");
      
        } catch (error) {
          console.error(error);
          alert("Server error while uploading");
        } finally {
          setIsProcessing(false);
        }
      };
      

    return (
        <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-gray-200 pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Issuer Portal</h1>
                </div>
            </div>

            <Card className="border-t-4 border-t-primary-500 bg-white">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-primary-50 rounded-lg">
                        <FileText className="text-primary-600" size={24} />
                    </div>
                    <h2 className="text-xl font-semibold text-slate-900">New Credential</h2>
                </div>

                <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <Input
    label="Student Roll No"
    placeholder="e.g. 2021CS01"
    value={rollNo}
    onChange={(e) => setRollNo(e.target.value)}
    className="bg-white text-slate-900"
  />

  <Input
    label="Student Email"
    placeholder="e.g. student@gmail.com"
    value={studentEmail}
    onChange={(e) => setStudentEmail(e.target.value)}
    className="bg-white text-slate-900"
  />

  <Input
    label="College Name"
    placeholder="e.g. Stanford University"
    value={collegeName}
    onChange={(e) => setCollegeName(e.target.value)}
    className="bg-white text-slate-900"
  />

  <Input
    label="Degree Type"
    placeholder="e.g. Master of Science in CS"
    value={degree}
    onChange={(e) => setDegree(e.target.value)}
    className="md:col-span-2 bg-white text-slate-900"
  />
</div>


                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-600 ml-1">Document File</label>
                        <div className="relative group cursor-pointer">
                            <input
                                type="file"
                                accept=".pdf"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                onChange={handleFileChange}
                            />
                            <div className={`
                                border-2 border-dashed rounded-xl p-8 transition-all duration-300 text-center
                                ${file
                                    ? 'border-emerald-500/50 bg-emerald-50'
                                    : 'border-slate-200 hover:border-primary-500/50 hover:bg-slate-50'}
                            `}>
                                <div className="flex flex-col items-center gap-3">
                                    {file ? (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                                <FileText size={24} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900">{file.name}</p>
                                                <p className="text-xs text-slate-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-primary-50 flex items-center justify-center text-slate-400 group-hover:text-primary-600 transition-colors">
                                                <Upload size={24} />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-600 group-hover:text-slate-900 transition-colors">Click to Upload PDF</p>
                                                <p className="text-xs text-slate-400 mt-1">Analyzed locally before IPFS upload</p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <Button
                        className="w-full mt-2"
                        size="lg"
                        onClick={handleIssue}
                        disabled={isProcessing || !file || !rollNo}
                        loading={isProcessing}
                    >
                        {isProcessing ? 'Uploading Certificate...' : 'Upload Certificate'}
                    </Button>

                    {result && (
  <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 animate-slide-up">
    <div className="flex items-center gap-2 text-emerald-700">
      <CheckCircle size={20} />
      <span className="font-bold">Certificate Uploaded Successfully</span>
    </div>

    <div className="mt-3 space-y-1 text-sm text-slate-700">
      <p><b>Roll No:</b> {result.rollNo}</p>
      <p><b>Email:</b> {result.studentEmail}</p>
      <p><b>College:</b> {result.collegeName}</p>
      <p><b>Degree:</b> {result.degree}</p>

      {result.pdfUrl && (
        <a
          href={`http://localhost:5000${result.pdfUrl}`}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 underline"
        >
          View Uploaded PDF
        </a>
      )}
    </div>

    <Button
      variant="ghost"
      size="sm"
      className="w-full mt-3 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100"
      onClick={() => setResult(null)}
    >
      Issue Another
    </Button>
  </div>
)}

                </div>
            </Card>
        </div>
    );
};

export default IssuerDashboard;
