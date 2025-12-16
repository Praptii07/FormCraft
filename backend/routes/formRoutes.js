const express = require("express");
const Form = require("../models/Form");
const router = express.Router();
const PDFDocument = require("pdfkit");
const Response = require("../models/Response");


// Create form
router.post("/", async (req, res) => {
    const form = await Form.create(req.body);
    res.json(form);
});

// Get all forms
router.get("/", async (req, res) => {
    const forms = await Form.find();
    res.json(forms);
});

// Get single form
router.get("/:id", async (req, res) => {
    const form = await Form.findById(req.params.id);
    res.json(form);
});

// Delete form
router.delete("/:id", async (req, res) => {
    await Form.findByIdAndDelete(req.params.id);
    res.json({ message: "Form deleted" });
});


// DOWNLOAD RESPONSES AS CSV
router.get("/:id/responses/download", async (req, res) => {
    try {
        const responses = await Response.find({ formId: req.params.id });

        if (!responses.length) {
            return res.status(404).send("No responses found");
        }

        const doc = new PDFDocument({ margin: 40, size: "A4" });

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename=form-${req.params.id}-responses.pdf`
        );

        doc.pipe(res);

        doc.fontSize(18).text("Form Responses", { align: "center" });
        doc.moveDown();

        responses.forEach((r, index) => {
            doc
                .fontSize(14)
                .text(`Response ${index + 1}`, { underline: true });
            doc.moveDown(0.5);

            r.answers.forEach((ans) => {
                doc
                    .fontSize(11)
                    .text(`${ans.label}: ${ans.value}`);
            });

            doc.moveDown();
            doc.moveTo(40, doc.y).lineTo(550, doc.y).stroke();
            doc.moveDown();
        });

        doc.end();
    } catch (err) {
        console.error(err);
        res.status(500).send("PDF generation failed");
    }
});

module.exports = router;
