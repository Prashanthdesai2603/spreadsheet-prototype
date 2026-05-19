import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/spreadsheets/';

export const getSpreadsheets = () => axios.get(API_URL);
export const getSpreadsheet = (id) => axios.get(`${API_URL}${id}/`);
export const saveSpreadsheet = (data) => {
    if (data.id) {
        return axios.put(`${API_URL}${data.id}/`, data);
    }
    return axios.post(API_URL, data);
};
export const deleteSpreadsheet = (id) => axios.delete(`${API_URL}${id}/`);
