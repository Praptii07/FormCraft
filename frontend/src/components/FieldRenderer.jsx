export default function FieldRenderer({ field, value, onChange }) {

    switch (field.type) {

        case "text":
        case "textarea":
            return (

                <input
                    type="text"
                    className="form-control"
                    value={value || ""}
                    onChange={e => onChange(e.target.value)}
                />
            );

        case "checkbox":
            return (
                <div className="form-check">
                    <input
                        type="checkbox"
                        className="form-check-input"
                        checked={!!value}
                        onChange={e => onChange(e.target.checked)}
                    />
                </div>
            );

        case "radio":
            return (
                <>
                    {field.options.map((opt, i) => (
                        <div className="form-check" key={i}>
                            <input
                                type="radio"
                                className="form-check-input"
                                name={field._id}
                                value={opt.value}
                                checked={value === opt.value}
                                onChange={e => onChange(e.target.value)}
                            />
                            <label className="form-check-label">{opt.value}</label>
                        </div>
                    ))}
                </>
            );

        case "dropdown":
            return (
                <select
                    className="form-select"
                    value={value || ""}
                    onChange={e => onChange(e.target.value)}
                >
                    <option value="">Select an option</option>
                    {field.options.map((opt, i) => (
                        <option key={i} value={opt.value}>
                            {opt.value}
                        </option>
                    ))}
                </select>
            );

        default:
            return null;
    }
}
