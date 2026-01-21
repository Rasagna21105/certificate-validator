const mongoose = require("mongoose");

const CredentialSchema = new mongoose.Schema({
  rollNo: { type: String, required: true },
  studentEmail: { type: String, required: true },
  collegeName: String,
  degree: String,
  pdfUrl: String,
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Credential", CredentialSchema);
