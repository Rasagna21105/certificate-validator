const AccessCode = require("../models/AccessCode");

exports.generateCode = async (req, res) => {
  try {
    const { credentialId } = req.body;

    const code = Math.random().toString(36).substring(2, 10).toUpperCase();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const access = new AccessCode({
      credentialId,
      code,
      expiresAt
    });

    await access.save();
    res.json(access);

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.verifyCode = async (req, res) => {
  try {
    const { code } = req.body;

    const access = await AccessCode
      .findOne({ code, active: true })
      .populate("credentialId");

    if (!access) return res.status(400).json({ msg: "Invalid code" });

    if (access.expiresAt < Date.now()) {
      access.active = false;
      await access.save();
      return res.status(400).json({ msg: "Code expired" });
    }

    access.views++;
    await access.save();

    res.json({ valid: true, credential: access.credentialId });

  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
