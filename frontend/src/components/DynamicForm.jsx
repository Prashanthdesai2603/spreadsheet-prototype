import React, { useState, useEffect } from 'react';
import { TextBoxComponent, NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent, ButtonComponent } from '@syncfusion/ej2-react-buttons';
import axios from 'axios';
import { Send, ArrowLeft } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000/api/';

const DynamicForm = ({ templateId, onBack }) => {
    const [template, setTemplate] = useState(null);
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTemplate = async () => {
            try {
                const res = await axios.get(`${API_URL}templates/${templateId}/`);
                setTemplate(res.data);
                
                // Initialize form data with defaults
                const initialData = {};
                res.data.fields.forEach(field => {
                    initialData[field.label] = field.default_value || (field.field_type === 'checkbox' ? false : '');
                });
                setFormData(initialData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching template:', error);
            }
        };
        fetchTemplate();
    }, [templateId]);

    const handleInputChange = (label, value) => {
        setFormData({ ...formData, [label]: value });
    };

    const handleSubmit = async () => {
        // Simple validation
        const missing = template.fields.find(f => f.required && !formData[f.label]);
        if (missing) {
            alert(`Field "${missing.label}" is required.`);
            return;
        }

        try {
            await axios.post(`${API_URL}submissions/`, {
                template: templateId,
                submission_json: formData
            });
            alert('Form submitted successfully!');
            onBack();
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Submission failed');
        }
    };

    if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading Template...</div>;

    return (
        <div className="main-content" style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
            <button 
                onClick={onBack}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', cursor: 'pointer', color: '#6b7280', marginBottom: '24px' }}
            >
                <ArrowLeft size={18} /> Back to List
            </button>

            <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '32px', color: '#111827', borderBottom: '2px solid #f3f4f6', paddingBottom: '16px' }}>
                    {template.name}
                </h2>

                <div style={{ display: 'grid', gap: '24px' }}>
                    {template.fields.map(field => (
                        <div key={field.id}>
                            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
                                {field.label} {field.required && <span style={{ color: '#ef4444' }}>*</span>}
                            </label>
                            {renderInput(field, formData, handleInputChange)}
                        </div>
                    ))}
                </div>

                <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #f3f4f6' }}>
                    <ButtonComponent 
                        cssClass="e-primary" 
                        style={{ width: '100%', height: '48px', fontSize: '1rem', fontWeight: 600 }}
                        onClick={handleSubmit}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
                            <Send size={18} /> Submit Data
                        </div>
                    </ButtonComponent>
                </div>
            </div>
        </div>
    );
};

const renderInput = (field, formData, onChange) => {
    switch (field.field_type) {
        case 'number':
            return (
                <NumericTextBoxComponent 
                    value={formData[field.label]} 
                    change={(e) => onChange(field.label, e.value)} 
                />
            );
        case 'date':
            return (
                <DatePickerComponent 
                    value={formData[field.label]} 
                    change={(e) => onChange(field.label, e.value)} 
                />
            );
        case 'dropdown':
            return (
                <DropDownListComponent 
                    dataSource={field.options_json || []} 
                    value={formData[field.label]} 
                    change={(e) => onChange(field.label, e.value)} 
                />
            );
        case 'checkbox':
            return (
                <CheckBoxComponent 
                    label="Yes / No" 
                    checked={formData[field.label]} 
                    change={(e) => onChange(field.label, e.checked)} 
                />
            );
        case 'multiline':
            return (
                <TextBoxComponent 
                    multiline={true} 
                    rows={4}
                    value={formData[field.label]} 
                    change={(e) => onChange(field.label, e.value)} 
                />
            );
        default:
            return (
                <TextBoxComponent 
                    value={formData[field.label]} 
                    change={(e) => onChange(field.label, e.value)} 
                />
            );
    }
};

export default DynamicForm;
