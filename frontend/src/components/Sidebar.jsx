import React from 'react';
import { FileSpreadsheet, Plus, Clock, Layout, FileText } from 'lucide-react';

const Sidebar = ({ items, templates, onSelect, onSelectTemplate, onNew, onNewTemplate, selectedId, selectedTemplateId, mode, setMode }) => {
    return (
        <div className="sidebar">
            <div style={{ padding: '24px' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#1a1a1a' }}>Nautilus Pro</h1>
                <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>Dynamic Workflow System</p>
            </div>

            <div style={{ padding: '0 16px 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button 
                    onClick={() => { setMode('spreadsheet'); onNew(); }}
                    className="btn-sidebar-action"
                    style={{ background: mode === 'spreadsheet' && !selectedId ? '#eff6ff' : '#f3f4f6' }}
                >
                    <Plus size={16} /> New Spreadsheet
                </button>
                <button 
                    onClick={() => { setMode('template-designer'); }}
                    className="btn-sidebar-action"
                    style={{ background: mode === 'template-designer' ? '#eff6ff' : '#f3f4f6' }}
                >
                    <Layout size={16} /> Create Template
                </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '0 16px' }}>
                {/* Spreadsheets Section */}
                <div className="sidebar-section-label">
                    <FileSpreadsheet size={14} />
                    <span>Spreadsheets</span>
                </div>
                {items.map(item => (
                    <div 
                        key={item.id}
                        onClick={() => { setMode('spreadsheet'); onSelect(item.id); }}
                        className={`sidebar-item ${mode === 'spreadsheet' && selectedId === item.id ? 'active' : ''}`}
                    >
                        <FileSpreadsheet size={16} />
                        <span className="sidebar-item-text">{item.name}</span>
                    </div>
                ))}

                {/* Templates Section */}
                <div className="sidebar-section-label" style={{ marginTop: '24px' }}>
                    <Layout size={14} />
                    <span>Active Templates</span>
                </div>
                {templates.map(template => (
                    <div 
                        key={template.id}
                        onClick={() => { setMode('dynamic-form'); onSelectTemplate(template.id); }}
                        className={`sidebar-item ${mode === 'dynamic-form' && selectedTemplateId === template.id ? 'active' : ''}`}
                    >
                        <FileText size={16} />
                        <span className="sidebar-item-text">{template.name}</span>
                    </div>
                ))}
            </div>
            
        </div>
    );
};

export default Sidebar;
