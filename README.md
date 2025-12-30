# LuxeCommerce - Premium E-Shop

A high-end, modern e-commerce platform built with React, Tailwind CSS, and Google Sheets as a serverless backend.

## ✨ Features

- **Luxury UI/UX**: Minimalist design with high-quality animations and typography.
- **Dynamic Catalog**: Search and filter products in real-time.
- **Advanced Product Gallery**: Smooth horizontal image sliders with circular navigation.
- **Shopping Bag System**: Persistent cart management with real-time updates.
- **Secure COD Ordering**:
  - **Form Memory**: Remembers customer details for faster checkout using local storage.
  - **Phone Integrity**: Built-in validation for mobile numbers.
  - **OTP Verification**: Simulated 2-factor authentication for high-quality lead generation.
- **Google Sheets Integration**: Automatically captures every order into a Google Sheet for easy management.

## 🚀 Quick Start

### 1. Setup the Database (Google Sheets)
1. Create a Google Sheet named "Orders".
2. Go to **Extensions > Apps Script** and paste the following:
   ```javascript
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     const data = JSON.parse(e.postData.contents);
     const itemsList = data.items.map(i => `${i.name} (x${i.quantity})`).join(", ");
     sheet.appendRow([data.orderDate, data.customerName, data.mobile, data.address, itemsList, data.totalPrice]);
     return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
   }
   ```
3. Click **Deploy > New Deployment**. Select **Web App**, set access to **Anyone**, and copy the URL.
4. Paste the URL into `constants.ts` under `GOOGLE_SHEET_API_URL`.

### 2. Local Development
Simply open `index.html` in your browser using a local server (like Live Server in VS Code) to see the app in action.

## 📦 Deployment

This project is optimized for static hosting. You can deploy it instantly on:
- **GitHub Pages**: Follow the steps in the Settings tab of your repository.
- **Vercel**: Connect your GitHub repo for automatic deployments.
- **Netlify**: Drag and drop the folder onto Netlify Drop.

## 🛠️ Tech Stack

- **Framework**: React 19 (via esm.sh)
- **Styling**: Tailwind CSS
- **Icons**: Heroicons (SVG)
- **Backend**: Google Apps Script
- **Storage**: Browser LocalStorage
