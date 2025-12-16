import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminDashboard() {
    const [forms, setForms] = useState([]);
    const navigate = useNavigate();

    const fetchForms = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/forms");
            setForms(res.data);
        } catch (err) {
            console.error("Fetch forms error:", err);
        }
    };

    useEffect(() => {
        fetchForms();
    }, []);

    const deleteForm = async (id) => {
        if (!window.confirm("This action cannot be undone. Delete form?")) return;
        await axios.delete(`http://localhost:5000/api/forms/${id}`);
        fetchForms();
    };

    // ✅ DUPLICATE FORM
    const duplicateForm = async (form) => {
        try {
            const duplicatedForm = {
                title: form.title + " (Copy)",
                fields: form.fields.map(({ _id, ...rest }) => rest),
                style: form.style,
            };

            await axios.post("http://localhost:5000/api/forms", duplicatedForm);
            fetchForms();
            alert("Form duplicated successfully");
        } catch (err) {
            console.error("Duplicate error:", err);
            alert("Failed to duplicate form");
        }
    };

    // ✅ COPY LINK
    const copyLink = (id) => {
        const link = `${window.location.origin}/form/${id}`;
        navigator.clipboard.writeText(link);
        alert("Form link copied!");
    };

    // ✅ DOWNLOAD RESPONSES (CSV)
    const downloadResponses = async (formId, title) => {
        try {
            const res = await axios.get(
                `http://localhost:5000/api/forms/${formId}/responses`
            );

            if (res.data.length === 0) {
                alert("No responses available");
                return;
            }

            const csvRows = [];
            const headers = Object.keys(res.data[0].answers);
            csvRows.push(headers.join(","));

            res.data.forEach((r) => {
                csvRows.push(headers.map((h) => `"${r.answers[h] || ""}"`).join(","));
            });

            const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
            const url = window.URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = `${title}-responses.csv`;
            a.click();
        } catch (err) {
            console.error("Download error:", err);
            alert("Failed to download responses");
        }
    };

    return (
        <>
            {/* NAVBAR */}
            <nav className="navbar navbar-dark bg-dark px-4">
                <span className="navbar-brand fw-semibold">FormCraft Admin</span>
            </nav>

            {/* PAGE CONTENT */}
            <div className="container-fluid px-5 py-4 bg-light min-vh-100">
                {/* HEADER */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h3 className="fw-bold mb-0">Forms Dashboard</h3>
                        <small className="text-muted">
                            Create, manage, and analyse your forms
                        </small>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/create")}
                    >
                        + New Form
                    </button>
                </div>

                {/* STATS */}
                <div className="row mb-4">
                    <div className="col-md-4">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h6 className="text-muted">Total Forms</h6>
                                <h3 className="fw-bold">{forms.length}</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* TABLE */}
                <div className="card shadow-sm">
                    <div className="card-body">
                        <h5 className="fw-semibold mb-3">Your Forms</h5>

                        {forms.length === 0 ? (
                            <div className="alert alert-secondary mb-0">
                                No forms created yet.
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead className="table-light">
                                    <tr>
                                        <th>Form Title</th>
                                        <th style={{ width: "420px" }}>Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {forms.map((form) => (
                                        <tr key={form._id}>
                                            <td className="fw-medium">{form.title}</td>
                                            <td>
                                                <div className="btn-group btn-group-sm flex-wrap">
                                                    <button
                                                        className="btn btn-outline-primary"
                                                        onClick={() => navigate(`/form/${form._id}`)}
                                                    >
                                                        Open
                                                    </button>

                                                    <button
                                                        className="btn btn-outline-success"
                                                        onClick={() =>
                                                            navigate(`/responses/${form._id}`)
                                                        }
                                                    >
                                                        Responses
                                                    </button>

                                                    <button
                                                        className="btn btn-outline-info"
                                                        onClick={() => duplicateForm(form)}
                                                    >
                                                        Duplicate
                                                    </button>

                                                    <button
                                                        className="btn btn-outline-secondary"
                                                        onClick={() => copyLink(form._id)}
                                                    >
                                                        Copy Link
                                                    </button>

                                                    <button
                                                        className="btn btn-outline-warning"
                                                        onClick={() =>
                                                            downloadResponses(form._id, form.title)
                                                        }
                                                    >
                                                        Download
                                                    </button>

                                                    <button
                                                        className="btn btn-outline-danger"
                                                        onClick={() => deleteForm(form._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
