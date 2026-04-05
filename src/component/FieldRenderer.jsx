import React from "react";

const FieldRenderer = ({ field, value, onChange, error }) => {
    switch (field.type) {
        case "text":
        case "email":
        case "password":
        case "number":
        case "date":
            return (
                <div className="form-group">
                    <label>{field.label}</label>
                    <input
                        type={field.type}
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                    />
                    {error && <p className="error">{error}</p>}
                </div>
            )

        case "textarea":
            return (
                <div className="form-group">
                    <label>{field.label}</label>
                    <textarea
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                    />
                </div>
            )

        case "select":
            return (
                <div className="form-group">
                    <label>{field.label}</label>
                    <select
                        value={value || ""}
                        onChange={(e) => onChange(e.target.value)}
                    >
                        <option value="">Select</option>
                        {field.options?.map((o, i) => (
                            <option key={i} value={o}>
                                {o}
                            </option>
                        ))}
                    </select>
                </div>
            )

        case "radio":
            return (
                <div className="form-group">
                    <label>
                        {field.label}
                    </label>
                    {field.options?.map((o, i) => (
                        <label key={i} className="flex! gap-2">
                            <input
                                className="w-auto!"
                                type="radio"
                                checked={value === o}
                                onChange={() => onChange(o)}
                            />
                            {o}
                        </label>
                    ))}
                </div>
            )

        case "checkbox":
            return (
                <div className="form-group">
                    <label className="flex! gap-2">
                        <input
                            className="w-auto!"
                            type="checkbox"
                            checked={!!value}
                            onChange={(e) => onChange(e.target.checked)}
                        />
                        {field.label}
                    </label>
                </div>
            )

        case "file":
            return (
                <div className="form-group">
                    <label>{field.label}</label>
                    <input
                        type="file"
                        onChange={(e) => onChange(e.target.files[0])}
                    />
                </div>
            )

        default:
            return null
    }
}

export default FieldRenderer;