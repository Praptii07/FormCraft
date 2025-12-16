import { useState } from "react";
import axios from "axios";

export default function CreateForm() {
    const [title, setTitle] = useState("");
    const [fields, setFields] = useState([]);
    const [style, setStyle] = useState({
        backgroundColor: "#ffffff",
        textColor: "#000000",
        fontFamily: "Arial, sans-serif",
        fieldAlignment: "left",
        buttonColor: "#0d6efd",
    });

    const [savedFormId, setSavedFormId] = useState(null); // store saved form ID for link modal
    const [showModal, setShowModal] = useState(false);

    // =========================
    // FIELD MANAGEMENT
    // =========================
    const addField = (type) => {
        const newField = {
            type,
            label: "",
            required: false,
            options:
                type === "dropdown" || type === "radio"
                    ? [{ value: "", required: false }]
                    : [],
        };
        setFields([...fields, newField]);
    };

    const updateLabel = (index, value) => {
        const updated = [...fields];
        updated[index].label = value;
        setFields(updated);
    };

    const toggleRequired = (index) => {
        const updated = [...fields];
        updated[index].required = !updated[index].required;
        setFields(updated);
    };

    const updateOption = (fIndex, oIndex, value) => {
        const updated = [...fields];
        updated[fIndex].options[oIndex].value = value;
        setFields(updated);
    };

    const addOption = (fIndex) => {
        const updated = [...fields];
        updated[fIndex].options.push({ value: "", required: false });
        setFields(updated);
    };

    const removeOption = (fIndex, oIndex) => {
        const updated = [...fields];
        updated[fIndex].options.splice(oIndex, 1);
        setFields(updated);
    };

    const removeField = (index) => {
        const updated = [...fields];
        updated.splice(index, 1);
        setFields(updated);
    };

    // =========================
    // SAVE FORM
    // =========================
    const saveForm = async () => {
        if (!title.trim()) return alert("Form title is required");
        if (fields.length === 0) return alert("Add at least one field");

        for (const field of fields) {
            if (!field.label.trim())
                return alert("Each field must have a label");
            if ((field.type === "radio" || field.type === "dropdown") && field.options.length === 0)
                return alert(`"${field.label}" needs at least one option`);
        }

        try {
            const res = await axios.post("http://localhost:5000/api/forms", { title, fields, style });
            const formId = res.data._id; // assuming backend returns saved form _id
            setSavedFormId(formId);
            setShowModal(true); // show modal with link
            setTitle("");
            setFields([]);
        } catch (err) {
            console.error(err);
            alert("Failed to save form");
        }
    };

    const copyLink = () => {
        const link = `${window.location.origin}/form/${savedFormId}`;
        navigator.clipboard.writeText(link);
        alert("Link copied to clipboard!");
    };

    return (
        <>
            {/* HEADER */}
            <div className="container-fluid bg-dark text-white py-4 px-4">
                <h3 className="fw-bold mb-1">Create New Form</h3>
                <p className="mb-0 text-light">Build your form with no-code controls</p>
            </div>

            <div className="container py-5">
                {/* FORM TITLE */}
                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                        <label className="form-label fw-semibold">Form Title</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="e.g. Job Application Form"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                </div>

                {/* ADD FIELD BUTTONS */}
                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                        <h5 className="fw-semibold mb-3">Add Fields</h5>
                        <div className="d-flex gap-2 flex-wrap">
                            {["text", "textarea", "checkbox", "radio", "dropdown"].map((type) => (
                                <button
                                    key={type}
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => addField(type)}
                                >
                                    {type.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* FIELDS LIST */}
                <div className="card shadow-sm mb-4">
                    <div className="card-body">
                        <h5 className="fw-semibold mb-3">Form Fields</h5>
                        {fields.map((field, index) => (
                            <div className="border rounded p-3 mb-3 bg-light position-relative" key={index}>
                                <button className="btn-close position-absolute top-0 end-0 m-2" onClick={() => removeField(index)} />
                                <input
                                    type="text"
                                    className="form-control mb-2"
                                    placeholder="Field label"
                                    value={field.label}
                                    onChange={(e) => updateLabel(index, e.target.value)}
                                />
                                <div className="form-check mb-2">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={field.required}
                                        onChange={() => toggleRequired(index)}
                                    />
                                    <label className="form-check-label">Required</label>
                                </div>
                                {(field.type === "radio" || field.type === "dropdown") && (
                                    <>
                                        <label className="fw-semibold">Options</label>
                                        {field.options.map((opt, oIndex) => (
                                            <div className="input-group mb-2" key={oIndex}>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder={`Option ${oIndex + 1}`}
                                                    value={opt.value}
                                                    onChange={(e) => updateOption(index, oIndex, e.target.value)}
                                                />
                                                <button className="btn btn-outline-danger" onClick={() => removeOption(index, oIndex)}>×</button>
                                            </div>
                                        ))}
                                        <button className="btn btn-outline-secondary btn-sm" onClick={() => addOption(index)}>+ Add Option</button>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* SAVE */}
                <div className="text-center">
                    <button className="btn btn-primary px-5" onClick={saveForm}>Save Form</button>
                </div>
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Form Saved!</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>Your form has been saved successfully. You can share it using the link below:</p>
                                <div className="input-group mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        readOnly
                                        value={`${window.location.origin}/form/${savedFormId}`}
                                    />
                                    <button className="btn btn-outline-primary" onClick={copyLink}>Copy Link</button>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
