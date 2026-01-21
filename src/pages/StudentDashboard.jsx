import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { FileText, Key } from 'lucide-react';

const StudentDashboard = () => {
  const [rollNo, setRollNo] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [credential, setCredential] = useState(null);
  const [accessCode, setAccessCode] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCertificate = async () => {
    console.log("TOKEN:", localStorage.getItem("token")); 
    if (!rollNo) {
      alert("Enter Roll Number");
      return;
    }

    const token = localStorage.getItem("token");
    

    if (!token) {
      alert("Login again. Token missing.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/credentials/my", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`   // THIS is the key
        },
        body: JSON.stringify({ rollNo })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.msg || "Failed to fetch certificate");
        return;
      }

      setCredential(data.credential);
      setAccessCode(data.accessCode);

    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">My Certificate</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Roll Number"
          placeholder="e.g. 2021CS01"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
        />
        <Input
          label="College Name"
          placeholder="e.g. Stanford University"
          value={collegeName}
          onChange={(e) => setCollegeName(e.target.value)}
        />
      </div>

      <Button onClick={fetchCertificate} loading={loading}>
        {loading ? "Fetching Certificate..." : "Get My Certificate"}
      </Button>

      {credential && (
        <Card className="mt-6">
          <div className="flex items-center gap-3 mb-4">
            <FileText size={22} />
            <h2 className="text-xl font-semibold">Certificate Details</h2>
          </div>

          <p><b>Roll No:</b> {credential.rollNo}</p>
          <p><b>Email:</b> {credential.studentEmail}</p>
          <p><b>College:</b> {credential.collegeName}</p>
          <p><b>Degree:</b> {credential.degree}</p>

          {credential.pdfUrl && (
            <a
              href={`http://localhost:5000${credential.pdfUrl}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline block mt-2"
            >
              View Certificate PDF
            </a>
          )}
        </Card>
      )}

      {accessCode && (
        <Card className="mt-4 bg-emerald-50 border border-emerald-200">
          <div className="flex items-center gap-2 text-emerald-700">
            <Key size={20} />
            <span className="font-bold">Access Code Generated</span>
          </div>
          <p className="text-lg font-mono mt-2">{accessCode.code}</p>
          <p className="text-sm text-slate-600">
            Expires at: {new Date(accessCode.expiresAt).toLocaleString()}
          </p>
        </Card>
      )}
    </div>
  );
};

export default StudentDashboard;
