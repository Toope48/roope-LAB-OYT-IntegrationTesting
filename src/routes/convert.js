const express = require("express");
const hexToRgb = require("../utils/hexToRgb");

const router = express.Router();

router.get("/hex-to-rgb", (req, res) => {
  const { hex } = req.query;
  const result = hexToRgb(hex);

  if (!result) {
    return res.status(400).json({
      error: "Invalid hex value"
    });
  }

  res.json({
    hex,
    rgb: result
  });
});

module.exports = router;
