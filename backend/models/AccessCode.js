const mongoose = require("mongoose");

const AccessCodeSchema = new mongoose.Schema({
  credentialId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Credential"
  },
  code: String,
  expiresAt: Date,
  views: { type: Number, default: 0 },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model("AccessCode", AccessCodeSchema);
