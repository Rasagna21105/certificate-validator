const Credential = require("../models/Credential");
const AccessCode = require("../models/AccessCode");

/*
  UNIVERSITY:
  Upload certificate with
  rollNo, studentEmail, collegeName, degree, PDF
*/
exports.createCredential = async (req, res) => {
    try {
      const { rollNo, studentEmail, collegeName, degree } = req.body;
      console.log("BODY:", req.body);
      console.log("FILE:", req.file);
  
      if (!req.file) {
        return res.status(400).json({ msg: "PDF file is required" });
      }
  
      const pdfUrl = `/uploads/${req.file.filename}`;
  
      const credential = new Credential({
        rollNo,
        studentEmail,
        collegeName,
        degree,
        pdfUrl,
        issuedBy: req.user.id
      });
  
      await credential.save();
  
      res.json({
        msg: "Certificate uploaded successfully",
        credential
      });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ msg: "Server error" });
    }
  };
  

/*
  STUDENT:
  Fetch certificate using
  email (from token) + rollNo
*/
exports.getStudentCredential = async (req, res) => {
  try {
    console.log("------ STUDENT FETCH REQUEST ------");
    console.log("User from token:", req.user);
    console.log("Roll No from frontend:", req.body.rollNo);

    const { rollNo } = req.body;
    const studentEmail = req.user.email;

    const credential = await Credential.findOne({
      rollNo,
      studentEmail
    });

    console.log("Credential found:", credential);

    if (!credential) {
      return res.status(404).json({
        msg: "No certificate found for given Roll No and Email"
      });
    }

    // Generate Access Code
    const code = Math.random().toString(36).substring(2, 10).toUpperCase();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const accessCode = new AccessCode({
      credentialId: credential._id,
      code,
      expiresAt
    });

    await accessCode.save();

    res.json({
      credential,
      accessCode: {
        code,
        expiresAt
      }
    });

  } catch (err) {
    console.error("ERROR IN getStudentCredential:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
