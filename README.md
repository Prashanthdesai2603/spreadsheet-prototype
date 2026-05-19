# SheetsPro - React + Django Spreadsheet Prototype

A professional Excel-like spreadsheet application built with React, Syncfusion Spreadsheet, and Django REST Framework.

## Features
- **Excel Compatibility**: Copy/paste directly from Excel with formatting.
- **Persistence**: Save workbooks to a Django/SQLite backend.
- **Modern UI**: Clean sidebar for document management and a full-featured spreadsheet ribbon.
- **JSON Workflow**: Workbooks are stored as JSON blobs, preserving all formulas and styles.

## Project Structure
- `backend/`: Django REST API with SQLite database.
- `frontend/`: React application using Vite and Syncfusion EJ2.

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Install dependencies:
pip install -r requirements.txt
# Run migrations:
python manage.py makemigrations api
python manage.py migrate
# Start server:
python manage.py runserver
```

### 2. Frontend Setup
```bash
cd frontend
npm install
# Start development server:
npm run dev
```

## Verify Saved Data

Open browser:
http://127.0.0.1:8000/api/spreadsheets/

## Syncfusion License
To remove the evaluation watermark, you need a license key.
1. Get a free community license from [Syncfusion](https://www.syncfusion.com/products/communitylicense).
2. Uncomment and update the `registerLicense` call in `frontend/src/components/SpreadsheetEditor.jsx`.

## API Endpoints
- `GET /api/spreadsheets/`: List all saved spreadsheets.
- `POST /api/spreadsheets/`: Save a new spreadsheet.
- `GET /api/spreadsheets/:id/`: Retrieve a specific spreadsheet.
- `PUT /api/spreadsheets/:id/`: Update an existing spreadsheet.
- `DELETE /api/spreadsheets/:id/`: Delete a spreadsheet.

## Common Issues
- **CORS Errors**: Ensure `django-cors-headers` is correctly configured in `settings.py`.
- **Database Missing**: Ensure you run `python manage.py migrate` before starting the backend.
