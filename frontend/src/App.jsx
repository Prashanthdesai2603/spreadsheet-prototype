import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';
import SpreadsheetEditor from './components/SpreadsheetEditor';
import TemplateDesigner from './components/TemplateDesigner';
import DynamicForm from './components/DynamicForm';

const API_URL = 'http://127.0.0.1:8000/api/';

function App() {
    const [mode, setMode] = useState('spreadsheet'); // spreadsheet, template-designer, dynamic-form
    const [spreadsheets, setSpreadsheets] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [selectedSheet, setSelectedSheet] = useState(null);
    const [selectedTemplateId, setSelectedTemplateId] = useState(null);
    const spreadsheetRef = useRef(null);

    const loadData = async () => {
        try {
            const ssRes = await axios.get(`${API_URL}spreadsheets/`);
            setSpreadsheets(ssRes.data);
            const tmplRes = await axios.get(`${API_URL}templates/`);
            setTemplates(tmplRes.data);
        } catch (error) {
            console.error("Failed to load data", error);
        }
    };

    useEffect(() => { loadData(); }, []);

    const saveSpreadsheet = async () => {
        if (!spreadsheetRef.current) return;
        try {
            const response = await spreadsheetRef.current.saveAsJson();
            const name = prompt("Enter spreadsheet name:", selectedSheet?.name || "Project Sheet");
            if (!name) return;

            const payload = { name, workbook_json: response.jsonObject };
            if (selectedSheet?.id) {
                await axios.put(`${API_URL}spreadsheets/${selectedSheet.id}/`, payload);
            } else {
                await axios.post(`${API_URL}spreadsheets/`, payload);
            }
            alert("Spreadsheet saved!");
            loadData();
        } catch (error) {
            console.error("Save failed:", error);
        }
    };

    const handleSelectSheet = async (id) => {
        try {
            const res = await axios.get(`${API_URL}spreadsheets/${id}/`);
            setSelectedSheet(res.data);
            setMode('spreadsheet');
        } catch (error) {
            console.error("Failed to load spreadsheet", error);
        }
    };

    const handleSelectTemplate = (id) => {
        setSelectedTemplateId(id);
        setMode('dynamic-form');
    };

    return (
        <div className="app-container">
            <Sidebar 
                items={spreadsheets} 
                templates={templates}
                onSelect={handleSelectSheet} 
                onSelectTemplate={handleSelectTemplate}
                onNew={() => { setSelectedSheet(null); setMode('spreadsheet'); }}
                selectedId={selectedSheet?.id}
                selectedTemplateId={selectedTemplateId}
                mode={mode}
                setMode={setMode}
            />
            
            {mode === 'spreadsheet' && (
                <div className="main-content">
                    <div className="top-bar">
                        <div className="header-info">
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#111827', margin: 0 }}>
                                {selectedSheet?.name || "New Spreadsheet"}
                            </h2>
                        </div>
                        <div className="actions">
                            <button className="btn-primary" onClick={saveSpreadsheet}>
                                Save Spreadsheet
                            </button>
                        </div>
                    </div>
                    <SpreadsheetEditor 
                        key={selectedSheet?.id || 'new'}
                        data={selectedSheet} 
                        forwardedRef={spreadsheetRef}
                    />
                </div>
            )}

            {mode === 'template-designer' && (
                <TemplateDesigner onTemplateSaved={loadData} />
            )}

            {mode === 'dynamic-form' && (
                <DynamicForm 
                    templateId={selectedTemplateId} 
                    onBack={() => setMode('template-designer')} 
                />
            )}
        </div>
    );
}

export default App;
