import React, { useState } from "react";
import { validateField } from "@/util/validation";
import FieldRenderer from "./FieldRenderer";
import { LuTrash2 } from "react-icons/lu";

export default function FormBuilder() {
    const [fields, setFields] = useState([]);
    const [formData, setFormData] = useState({});
    const [errors, setErrors] = useState({});

    const addField = (type) => {
        const id = Date.now()

        const newField = {
            id,
            type,
            label: `${type} field`,
            name: `field_${id}`,
            required: false,
            options:
                type === "select" || type === "radio"
                    ? ["Option 1"]
                    : undefined
        }

        setFields((prev) => [...prev, newField])
    }

    const updateField = (id, data) => {
        setFields((prev) =>
            prev.map((f) => (f.id === id ? { ...f, ...data } : f))
        )
    }

    const removeField = (id) => {
        setFields((prev) => prev.filter((f) => f.id !== id))
    }

    const addOption = (id) => {
        setFields((prev) =>
            prev.map((f) =>
                f.id === id
                    ? { ...f, options: [...f.options, "New Option"] }
                    : f
            )
        );
    };

    // ✏️ Update Option
    const updateOption = (id, index, value) => {
        setFields((prev) =>
            prev.map((f) => {
                if (f.id !== id) return f

                const newOptions = [...f.options]
                newOptions[index] = value;

                return { ...f, options: newOptions }
            })
        )
    }

    const removeOption = (id, index) => {
        setFields((prev) =>
            prev.map((f) => {
                if (f.id !== id) return f

                return {
                    ...f,
                    options: f.options.filter((_, i) => i !== index)
                }
            })
        )
    }

    const handleChange = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const newErrors = {}

        fields.forEach((f) => {
            const error = validateField(
                formData[f.name],
                { required: f.required }
            )
            if (error) newErrors[f.name] = error
        })

        setErrors(newErrors)

        if (Object.keys(newErrors).length === 0) {
            alert('form submitted successfully')
            setFormData({})
        }
    }

    return (
        <div className="container">

            <div className="toolbar">
                {[
                    "text", "email", "password", "number",
                    "textarea", "select", "radio",
                    "checkbox", "date", "file"
                ].map((type) => (
                    <button key={type} onClick={() => addField(type)}>
                        Add {type}
                    </button>
                ))}
            </div>

            <div className="builder">
                {fields.map((field) => (
                    <div key={field.id} className="builder-field">
                        <div className="flex justify-between items-center">
                            <p>
                                <span className="font-bold">Type: </span>
                                {field.type}
                            </p>

                            <button className="delete-btn" onClick={() => removeField(field.id)}>
                                <LuTrash2 size={20} className="text-red-500" />
                            </button>
                        </div>

                        <div className="">
                            <span className="font-bold">Field Label:</span>
                            <input
                                value={field.label}
                                onChange={(e) =>
                                    updateField(field.id, { label: e.target.value })
                                }
                                placeholder="Label"
                            />
                        </div>

                        {(field.type === "select" || field.type === "radio") && (
                            <div className=" flex flex-col  gap-2">
                                {field.options.map((opt, i) => (
                                    <div key={i} className="flex gap-2 items-center">
                                        <input
                                            value={opt}
                                            onChange={(e) =>
                                                updateOption(field.id, i, e.target.value)
                                            }
                                        />
                                        <button className="delete-btn" onClick={() => removeOption(field.id, i)}>
                                            <LuTrash2 size={20} className="text-red-500" />
                                        </button>
                                    </div>
                                ))}
                                <button onClick={() => addOption(field.id)}>
                                    + Option
                                </button>
                            </div>
                        )}

                        <label className="flex! gap-2 mb-0!">
                            <input
                                className="w-auto!"
                                type="checkbox"
                                checked={field.required}
                                onChange={(e) =>
                                    updateField(field.id, {
                                        required: e.target.checked
                                    })
                                }
                            />
                            Required
                        </label>



                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="preview">
                <h3>Preview</h3>

                {fields.map((field) => (
                    <FieldRenderer
                        key={field.id}
                        field={field}
                        value={formData[field.name]}
                        onChange={(val) => handleChange(field.name, val)}
                        error={errors[field.name]}
                    />
                ))}

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}