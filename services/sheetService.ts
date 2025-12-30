
import { OrderDetails } from '../types';
import { GOOGLE_SHEET_API_URL } from '../constants';

/**
 * To use this, you should set up a Google Apps Script with a `doPost` function
 * that appends the incoming data to a spreadsheet.
 * 
 * Example Apps Script:
 * function doPost(e) {
 *   const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
 *   const data = JSON.parse(e.postData.contents);
 *   sheet.appendRow([data.orderDate, data.customerName, data.mobile, data.address, data.productName, data.price]);
 *   return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
 * }
 */

export const submitOrder = async (order: OrderDetails): Promise<boolean> => {
  console.log('Attempting to submit order:', order);

  if (!GOOGLE_SHEET_API_URL) {
    // Fallback simulation for demo purposes
    return new Promise((resolve) => {
      setTimeout(() => {
        console.warn('GOOGLE_SHEET_API_URL is not configured. Order logged to console only.');
        resolve(true);
      }, 1000);
    });
  }

  try {
    const response = await fetch(GOOGLE_SHEET_API_URL, {
      method: 'POST',
      body: JSON.stringify(order),
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'no-cors' // Often required for Google Apps Script Web Apps
    });
    
    // Note: with 'no-cors', we won't get a proper success status, so we assume success if no error
    return true;
  } catch (error) {
    console.error('Failed to submit order:', error);
    return false;
  }
};
