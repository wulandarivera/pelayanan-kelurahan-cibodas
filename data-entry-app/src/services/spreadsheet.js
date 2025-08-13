import { os, filesystem } from '@neutralinojs/lib';
import * as XLSX from 'xlsx';

const FILE_NAME = 'data.xlsx';
const SHEET_NAME = 'Entries';
const HEADERS = ['id', 'date', 'description', 'category', 'amount', 'type'];

let documentsPath = '';
let filePath = '';

const getFilePath = async () => {
  if (!filePath) {
    documentsPath = await os.getPath('documents');
    filePath = `${documentsPath}/${FILE_NAME}`;
  }
  return filePath;
};

const initFile = async () => {
  const dataFilePath = await getFilePath();
  try {
    await filesystem.getInfo(dataFilePath);
  } catch (err) {
    // File does not exist, create it with headers
    const ws = XLSX.utils.aoa_to_sheet([HEADERS]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);
    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    await filesystem.writeBinaryFile(dataFilePath, wbout);
  }
};

const readData = async () => {
  const dataFilePath = await getFilePath();
  try {
    const fileData = await filesystem.readBinaryFile(dataFilePath);
    const workbook = XLSX.read(fileData, { type: 'array' });
    const worksheet = workbook.Sheets[SHEET_NAME];
    if (!worksheet) {
      return []; // Return empty if sheet is missing
    }
    const data = XLSX.utils.sheet_to_json(worksheet);
    return data;
  } catch (err) {
    // If file doesn't exist or is corrupted, return empty array
    return [];
  }
};

const writeData = async (data) => {
  const dataFilePath = await getFilePath();
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, SHEET_NAME);
  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  await filesystem.writeBinaryFile(dataFilePath, wbout);
};

export const spreadsheetService = {
  initFile,
  readData,
  writeData,
};
