# 💰 Expense Tracker

A beautiful, feature-rich expense tracker web application for managing your personal finances. Track income and expenses, filter transactions, view analytics, and export your data - all with a stunning dark mode interface.

![Expense Tracker](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 💳 Transaction Management
- **Add Transactions**: Record credit (income) and debit (expense) transactions
- **Edit Transactions**: Modify existing entries with inline editing
- **Delete Transactions**: Remove transactions with confirmation
- **Real-time Updates**: Instant UI updates and balance calculations

### 🔍 Advanced Filtering
- **Search**: Find transactions by description or category
- **Type Filter**: View all, credits only, or debits only
- **Category Filter**: Filter by specific expense/income categories
- **Date Range**: Filter by today, week, month, year, or all time

### 📊 Analytics & Insights
- **Balance Dashboard**: Real-time total balance, income, and expense tracking
- **Visual Charts**: Bar chart showing expense breakdown by category
- **Transaction Statistics**: Count and totals for all transaction types

### 📁 Data Management
- **Auto-save**: Automatic persistence using browser localStorage
- **Export Data**: Download transactions as JSON backup
- **Import Data**: Restore from previously exported JSON files
- **Clear All**: Reset all data with double confirmation

### 🎨 Premium Design
- **Dark Mode**: Beautiful dark theme with glassmorphism effects
- **Vibrant Gradients**: Modern color palette with smooth animations
- **Responsive**: Fully optimized for mobile, tablet, and desktop
- **Micro-interactions**: Smooth transitions and hover effects
- **Premium Typography**: Google Fonts (Inter) for a polished look

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build process required!

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (with http-server)
     npx http-server
     ```

3. **Start tracking!**
   - Navigate to `http://localhost:8000` (if using a server)
   - Or just double-click `index.html`

## 📖 Usage Guide

### Adding a Transaction

1. Select transaction type (Credit or Debit)
2. Enter a description (e.g., "Monthly Salary", "Grocery Shopping")
3. Enter the amount in rupees (₹)
4. Choose a category from the dropdown
5. Select the date (defaults to today)
6. Click "Add Transaction"

### Editing a Transaction

1. Click the edit button (✏️) on any transaction
2. Modify the fields as needed
3. Click "Update Transaction" to save changes
4. Click "Cancel" to discard changes

### Filtering & Searching

- Use the **search box** to find specific transactions
- Select **type filter** to show only credits or debits
- Choose a **category** to view transactions in that category
- Pick a **date range** to filter by time period

### Managing Your Data

- **Export**: Download all your transactions as a JSON file for backup
- **Import**: Upload a previously exported JSON file to restore data
- **Clear All**: Remove all transactions (requires double confirmation)

## 🗂️ Project Structure

```
expense-tracker/
├── index.html          # Main HTML structure
├── styles.css          # Complete design system and styling
├── app.js             # Application logic and functionality
├── README.md          # This file
├── LICENSE            # MIT License
└── .gitignore         # Git ignore rules
```

## 🎯 Categories

### Income Categories
- 💼 Salary
- 💻 Freelance
- 📈 Investment

### Expense Categories
- 🍔 Food & Dining
- 🚗 Transport
- 🎬 Entertainment
- 🛍️ Shopping
- ⚕️ Health
- 📄 Bills & Utilities
- 📦 Other

## 💾 Data Storage

All transaction data is stored locally in your browser using **localStorage**. This means:
- ✅ Your data stays private on your device
- ✅ No server or database required
- ✅ Works offline
- ⚠️ Data is browser-specific (not synced across devices)
- ⚠️ Clearing browser data will delete transactions (use export to backup!)

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom properties, flexbox, grid, animations
- **Vanilla JavaScript**: ES6+ features, OOP design
- **localStorage API**: Client-side data persistence
- **Canvas API**: Chart rendering

## 🌟 Key Highlights

- **Zero Dependencies**: Pure vanilla JavaScript, no frameworks
- **Lightweight**: Fast loading and minimal footprint
- **Accessible**: Semantic HTML and keyboard navigation
- **SEO Optimized**: Proper meta tags and structure
- **Modern Design**: Glassmorphism, gradients, and animations

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern fintech applications
- Icons: Emoji-based for universal compatibility
- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ for better financial tracking**
