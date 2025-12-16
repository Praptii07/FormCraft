import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import FieldRenderer from "../components/FieldRenderer";

export default function FillForm() {
    const { id } = useParams();
    const [form, setForm] = useState(null);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchForm = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/forms/${id}`);
                setForm(res.data);

                // Initialize answers
                const init = {};
                res.data.fields.forEach((f) => {
                    init[f.label] = f.type === "checkbox" ? false : "";
                });
                setAnswers(init);
            } catch {
                alert("Form not found");
            } finally {
                setLoading(false);
            }
        };
        fetchForm();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // ✅ Check required fields
        const emptyRequired = form.fields.filter(
            (f) => f.required && (answers[f.label] === "" || answers[f.label] === false)
        );

        if (emptyRequired.length > 0) {
            alert(`Please fill all required fields: ${emptyRequired.map(f => f.label).join(", ")}`);
            return;
        }

        try {
            await axios.post(`http://localhost:5000/api/responses/${id}`, answers);
            setSubmitted(true);
        } catch {
            alert("Submission failed");
        }
    };

    if (loading)
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="text-center">
                    <div className="spinner-border text-secondary" role="status"></div>
                    <p className="mt-3 fw-bold text-secondary">Loading Form...</p>
                </div>
            </div>
        );

    if (!form)
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="alert alert-danger text-center fw-bold shadow-sm rounded">
                    Form not available
                </div>
            </div>
        );

    if (submitted)
        return (
            <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
                <div className="card shadow p-5 text-center rounded-4" style={{ maxWidth: "500px" }}>
                    <h2 className="text-success mb-3">✅ Thank you!</h2>
                    <p className="text-muted">Your response has been submitted successfully.</p>
                </div>
            </div>
        );

    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center py-5 bg-light">
            <div className="card shadow p-5 rounded-4" style={{ maxWidth: "600px", width: "100%" }}>
                {/* Dark heading */}
                <h2 className="mb-5 text-center fw-bold text-dark" style={{ fontSize: "2rem", letterSpacing: "0.5px" }}>
                    {form.title}
                </h2>

                <form onSubmit={handleSubmit}>
                    {form.fields.map((field, index) => (
                        <div className="mb-4" key={index}>
                            {/* Label above input */}
                            <label className="form-label fw-semibold">
                                {field.label}
                                {field.required && <span className="text-danger"> *</span>}
                            </label>

                            <FieldRenderer
                                field={field}
                                value={answers[field.label]}
                                onChange={(value) =>
                                    setAnswers((prev) => ({
                                        ...prev,
                                        [field.label]: value,
                                    }))
                                }
                            />
                        </div>
                    ))}

                    <button
                        type="submit"
                        className="btn btn-dark w-100 py-3 fw-semibold shadow"
                        style={{ fontSize: "1.1rem", borderRadius: "10px" }}
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}
