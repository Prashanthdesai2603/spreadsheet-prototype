import React, { useEffect } from 'react';
import { SpreadsheetComponent, SheetsDirective, SheetDirective } from '@syncfusion/ej2-react-spreadsheet';

const SpreadsheetEditor = ({ data, forwardedRef }) => {
    useEffect(() => {
        if (data && forwardedRef.current && data.workbook_json) {
            forwardedRef.current.openFromJson({ file: data.workbook_json });
        }
    }, [data, forwardedRef]);

    return (
        <div className="spreadsheet-wrapper">
            <SpreadsheetComponent
                ref={forwardedRef}
                allowOpen={true}
                allowSave={true}
                showRibbon={true}
                showFormulaBar={true}
                height="100%"
            >
                <SheetsDirective>
                    <SheetDirective name="Sheet1"></SheetDirective>
                </SheetsDirective>
            </SpreadsheetComponent>
        </div>
    );
};

export default SpreadsheetEditor;
