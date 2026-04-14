# SpendLens — AI-Powered Expense Tracker

SpendLens is a modern, privacy-focused personal finance application that leverages **NVIDIA NIM (Llama 3.1 70B)** to provide intelligent transaction parsing, automatic categorization, and a financial AI assistant.

![SpendLens Interface](https://img.shields.io/badge/AI-NVIDIA_Powered-76b900?style=for-the-badge&logo=nvidia)
![Tech Stack](https://img.shields.io/badge/Tech_Stack-Node.js_|_Express_|_Chart.js-blue?style=for-the-badge)

## ✦ Key Features

- **AI Transaction Parsing**: Simply drop a PDF bank statement (even password-protected ones), and our AI extracts transactions with high accuracy.
- **CSV Support**: Import historical data from standard CSV files.
- **AI Auto-Categorization**: Intelligently groups your spending into Food, Transport, Shopping, Health, and more.
- **Financial Assistant**: Chat with an AI analyst to get insights into your spending habits or tips on saving.
- **Light & Dark Mode**: Seamlessly switch between themes with a single toggle.
- **Visual Analytics**: Dynamic charts (Timeline, Donut, Bar) powered by Chart.js.
- **Privacy First**: Your bank statements are processed through a local Node.js bridge to NVIDIA's secure endpoints.

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- An [NVIDIA NIM API Key](https://build.nvidia.com/meta/llama-3_1-70b-instruct)

### 2. Setup
Clone the repository and install dependencies:
```bash
git clone https://github.com/Crystal-Flower/Expense_Tracker.git
cd Expense_Tracker
npm install
```

### 3. Configuration
Create a `.env` file in the root directory:
```env
NVIDIA_API_KEY=nvapi-your-key-here
PORT=3000
```

### 4. Run
Start the backend server:
```bash
npm start
```
Then, simply open `expense-tracker.html` in your web browser.

## ▤ Project Structure

- `expense-tracker.html`: The main frontend application (Single Page App).
- `server.js`: Node.js/Express backend for secure NVIDIA API handling.
- `transactions.csv`: Sample data format for CSV imports.
- `.env`: (Ignored) Your sensitive API keys.

## ⚖ License
MIT License.

---
*Built with ❤️ by anandhappriya*
