const express = require("express");
const Response = require("../models/Response");
const router = express.Router();

// Submit response
router.post("/:formId", async (req, res) => {
    await Response.create({
        formId: req.params.formId,
        answers: req.body
    });
    res.json({ message: "Submitted" });
});

// View responses
router.get("/:formId", async (req, res) => {
    const data = await Response.find({ formId: req.params.formId });
    res.json(data);
});

module.exports = router;
