import React, { useState } from 'react';
import { TextBoxComponent, NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent, ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { GridComponent, ColumnsDirective, ColumnDirective, Edit, Inject, Toolbar } from '@syncfusion/ej2-react-grids';
import axios from 'axios';
import { Plus, Trash2, Save, Eye } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000/api/';

const fieldTypes = [
    { text: 'Text', value: 'text' },
    { text: 'Number', value: 'number' },
    { text: 'Date', value: 'date' },
    { text: 'Dropdown', value: 'dropdown' },
    { text: 'Checkbox', value: 'checkbox' },
    { text: 'Multiline Text', value: 'multiline' },
];

const TemplateDesigner = ({ onTemplateSaved }) => {
    const [templateName, setTemplateName] = useState('');
    const [fields, setFields] = useState([]);
    const [showPreview, setShowPreview] = useState(false);

    const addField = () => {
        const newField = {
            id: Date.now(),
            label: 'New Field',
            field_type: 'text',
            required: false,
            default_value: '',
            options_json: [],
            sort_order: fields.length
        };
        setFields([...fields, newField]);
    };

    const updateField = (id, key, value) => {
        setFields(fields.map(f => f.id === id ? { ...f, [key]: value } : f));
    };

    const removeField = (id) => {
        setFields(fields.filter(f => f.id !== id));
    };

    const handleSaveTemplate = async () => {
        if (!templateName) {
            alert('Please enter a template name');
            return;
        }
        if (fields.length === 0) {
            alert('Please add at least one field');
            return;
        }

        try {
            // 1. Create Template
            const templateRes = await axios.post(`${API_URL}templates/`, { name: templateName });
            const templateId = templateRes.data.id;

            // 2. Create Fields
            const fieldPromises = fields.map(field => {
                return axios.post(`${API_URL}fields/`, {
                    template: templateId,
                    label: field.label,
                    field_type: field.field_type,
                    required: field.required,
                    default_value: field.default_value,
                    options_json: field.options_json,
                    sort_order: field.sort_order
                });
            });

            await Promise.all(fieldPromises);
            alert('Template saved successfully!');
            setTemplateName('');
            setFields([]);
            if (onTemplateSaved) onTemplateSaved();
        } catch (error) {
            console.error('Error saving template:', error);
            alert('Failed to save template');
        }
    };

    return (
        <div className="main-content" style={{ padding: '24px', overflowY: 'auto' }}>
            <div className="top-bar" style={{ marginBottom: '24px' }}>
                <div style={{ flex: 1 }}>
                    <TextBoxComponent 
                        placeholder="Template Name (e.g. Customer Intake)" 
                        floatLabelType="Auto"
                        value={templateName}
                        change={(e) => setTemplateName(e.value)}
                    />
                </div>
                <div style={{ display: 'flex', gap: '12px', marginLeft: '24px' }}>
                    <ButtonComponent cssClass="e-primary" onClick={addField}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Plus size={16} /> Add Field
                        </div>
                    </ButtonComponent>
                    <ButtonComponent cssClass="e-success" onClick={handleSaveTemplate}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Save size={16} /> Save Template
                        </div>
                    </ButtonComponent>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '24px' }}>
                {/* Field Configuration List */}
                <div style={{ flex: 1 }}>
                    <h3 style={{ marginBottom: '16px', fontSize: '1rem', fontWeight: 600 }}>Configure Fields</h3>
                    {fields.length === 0 && (
                        <div style={{ padding: '40px', textAlign: 'center', background: '#f9fafb', borderRadius: '8px', border: '1px dashed #d1d5db' }}>
                            No fields added yet. Click "Add Field" to start building your template.
                        </div>
                    )}
                    {fields.map((field, index) => (
                        <div key={field.id} className="field-card" style={{ 
                            background: '#fff', 
                            border: '1px solid #e5e7eb', 
                            borderRadius: '8px', 
                            padding: '16px', 
                            marginBottom: '16px',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                        }}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', marginBottom: '12px' }}>
                                <div style={{ flex: 2 }}>
                                    <TextBoxComponent 
                                        placeholder="Field Label" 
                                        floatLabelType="Always" 
                                        value={field.label}
                                        change={(e) => updateField(field.id, 'label', e.value)}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <DropDownListComponent 
                                        dataSource={fieldTypes} 
                                        fields={{ text: 'text', value: 'value' }}
                                        placeholder="Type"
                                        floatLabelType="Always"
                                        value={field.field_type}
                                        change={(e) => updateField(field.id, 'field_type', e.value)}
                                    />
                                </div>
                                <div style={{ marginBottom: '8px' }}>
                                    <CheckBoxComponent 
                                        label="Required" 
                                        checked={field.required}
                                        change={(e) => updateField(field.id, 'required', e.checked)}
                                    />
                                </div>
                                <button 
                                    onClick={() => removeField(field.id)}
                                    style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', marginBottom: '8px' }}
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                            
                            {field.field_type === 'dropdown' && (
                                <div style={{ marginTop: '12px' }}>
                                    <TextBoxComponent 
                                        placeholder="Options (comma separated)" 
                                        floatLabelType="Always"
                                        value={field.options_json.join(', ')}
                                        change={(e) => updateField(field.id, 'options_json', e.value.split(',').map(o => o.trim()).filter(o => o))}
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Live Preview Panel */}
                <div style={{ width: '400px', background: '#f9fafb', borderLeft: '1px solid #e5e7eb', padding: '24px', borderRadius: '0 8px 8px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                        <Eye size={18} color="#6b7280" />
                        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#374151' }}>Live Preview</h3>
                    </div>
                    
                    <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #e5e7eb', minHeight: '400px' }}>
                        <h4 style={{ marginBottom: '24px', textAlign: 'center', color: '#111827' }}>{templateName || 'Untitled Template'}</h4>
                        {fields.map(field => (
                            <div key={field.id} style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '4px', color: '#374151' }}>
                                    {field.label} {field.required && <span style={{ color: '#ef4444' }}>*</span>}
                                </label>
                                {renderPreviewInput(field)}
                            </div>
                        ))}
                        {fields.length > 0 && (
                            <ButtonComponent cssClass="e-primary" style={{ width: '100%', marginTop: '12px' }}>
                                Submit Entry
                            </ButtonComponent>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const renderPreviewInput = (field) => {
    switch (field.field_type) {
        case 'number':
            return <NumericTextBoxComponent placeholder="0" enabled={false} />;
        case 'date':
            return <TextBoxComponent placeholder="MM/DD/YYYY" enabled={false} />;
        case 'dropdown':
            return <DropDownListComponent placeholder="Select option" dataSource={field.options_json} enabled={false} />;
        case 'checkbox':
            return <CheckBoxComponent label="Check this" enabled={false} />;
        case 'multiline':
            return <TextBoxComponent multiline={true} placeholder="Type here..." enabled={false} />;
        default:
            return <TextBoxComponent placeholder="Enter text" enabled={false} />;
    }
};

export default TemplateDesigner;
