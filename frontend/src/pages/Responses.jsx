import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Responses() {
    const { id } = useParams();
    const [responses, setResponses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResponses = async () => {
            try {
                const res = await axios.get(
                    `http://localhost:5000/api/responses/${id}`
                );
                setResponses(res.data);
            } catch {
                alert("Failed to load responses");
            } finally {
                setLoading(false);
            }
        };

        fetchResponses();
    }, [id]);

    // Extract dynamic headers
    const headers =
        responses.length > 0
            ? Object.keys(responses[0].answers)
            : [];

    if (loading) {
        return (
            <div className="d-flex justify-content-center mt-5">
                <div className="spinner-border text-primary" />
            </div>
        );
    }

    return (
        <div className="container py-4">
            {/* Header */}
            <div className="mb-4">
                <h3 className="fw-bold">Form Responses</h3>
                <p className="text-muted">
                    View and analyse submitted data
                </p>
            </div>

            {/* Empty State */}
            {responses.length === 0 ? (
                <div className="alert alert-secondary">
                    No responses submitted yet.
                </div>
            ) : (
                <div className="card shadow-sm">
                    <div className="card-body">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                <tr>
                                    {headers.map((header) => (
                                        <th key={header}>
                                            {header}
                                        </th>
                                    ))}
                                    <th>Submitted At</th>
                                </tr>
                                </thead>

                                <tbody>
                                {responses.map((res) => (
                                    <tr key={res._id}>
                                        {headers.map((header) => (
                                            <td key={header}>
                                                {String(res.answers[header])}
                                            </td>
                                        ))}
                                        <td className="text-muted">
                                            {new Date(res.createdAt).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
