// ===================================
// EXPENSE TRACKER APPLICATION
// ===================================

class ExpenseTracker {
  constructor() {
    this.transactions = [];
    this.editingId = null;
    this.chart = null;
    this.init();
  }

  // Initialize the application
  init() {
    this.loadFromStorage();
    this.setupEventListeners();
    this.setDefaultDate();
    this.render();
  }

  // Set today's date as default
  setDefaultDate() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  }

  // Setup all event listeners
  setupEventListeners() {
    // Form submission
    document.getElementById('transactionForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Cancel edit
    document.getElementById('cancelBtn').addEventListener('click', () => {
      this.cancelEdit();
    });

    // Filters
    document.getElementById('searchInput').addEventListener('input', () => this.render());
    document.getElementById('filterType').addEventListener('change', () => this.render());
    document.getElementById('filterCategory').addEventListener('change', () => this.render());
    document.getElementById('filterDate').addEventListener('change', () => this.render());

    // Data management
    document.getElementById('exportBtn').addEventListener('click', () => this.exportData());
    document.getElementById('importBtn').addEventListener('click', () => {
      document.getElementById('importFile').click();
    });
    document.getElementById('importFile').addEventListener('change', (e) => this.importData(e));
    document.getElementById('clearBtn').addEventListener('click', () => this.clearAllData());
  }

  // Handle form submission (add or edit)
  handleFormSubmit() {
    const type = document.getElementById('type').value;
    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;
    const editId = document.getElementById('editId').value;

    if (!description || !amount || amount <= 0) {
      alert('Please fill in all fields correctly!');
      return;
    }

    const transaction = {
      id: editId || Date.now().toString(),
      type,
      description,
      amount,
      category,
      date,
      timestamp: editId ? this.transactions.find(t => t.id === editId).timestamp : Date.now()
    };

    if (editId) {
      // Update existing transaction
      const index = this.transactions.findIndex(t => t.id === editId);
      this.transactions[index] = transaction;
      this.cancelEdit();
    } else {
      // Add new transaction
      this.transactions.push(transaction);
    }

    this.saveToStorage();
    this.render();
    this.resetForm();
  }

  // Edit a transaction
  editTransaction(id) {
    const transaction = this.transactions.find(t => t.id === id);
    if (!transaction) return;

    document.getElementById('editId').value = transaction.id;
    document.getElementById('type').value = transaction.type;
    document.getElementById('description').value = transaction.description;
    document.getElementById('amount').value = transaction.amount;
    document.getElementById('category').value = transaction.category;
    document.getElementById('date').value = transaction.date;

    document.getElementById('formTitle').textContent = 'Edit Transaction';
    document.getElementById('submitBtn').innerHTML = '<span>💾</span><span>Update Transaction</span>';
    document.getElementById('cancelBtn').classList.remove('hidden');

    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Cancel edit mode
  cancelEdit() {
    this.resetForm();
    document.getElementById('formTitle').textContent = 'Add Transaction';
    document.getElementById('submitBtn').innerHTML = '<span>➕</span><span>Add Transaction</span>';
    document.getElementById('cancelBtn').classList.add('hidden');
  }

  // Delete a transaction
  deleteTransaction(id) {
    if (!confirm('Are you sure you want to delete this transaction?')) return;

    this.transactions = this.transactions.filter(t => t.id !== id);
    this.saveToStorage();
    this.render();
  }

  // Reset form
  resetForm() {
    document.getElementById('transactionForm').reset();
    document.getElementById('editId').value = '';
    this.setDefaultDate();
  }

  // Get filtered transactions
  getFilteredTransactions() {
    let filtered = [...this.transactions];

    // Search filter
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
      filtered = filtered.filter(t => 
        t.description.toLowerCase().includes(searchTerm) ||
        t.category.toLowerCase().includes(searchTerm)
      );
    }

    // Type filter
    const typeFilter = document.getElementById('filterType').value;
    if (typeFilter !== 'all') {
      filtered = filtered.filter(t => t.type === typeFilter);
    }

    // Category filter
    const categoryFilter = document.getElementById('filterCategory').value;
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === categoryFilter);
    }

    // Date filter
    const dateFilter = document.getElementById('filterDate').value;
    if (dateFilter !== 'all') {
      const now = new Date();
      filtered = filtered.filter(t => {
        const transactionDate = new Date(t.date);
        switch (dateFilter) {
          case 'today':
            return transactionDate.toDateString() === now.toDateString();
          case 'week':
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            return transactionDate >= weekAgo;
          case 'month':
            return transactionDate.getMonth() === now.getMonth() && 
                   transactionDate.getFullYear() === now.getFullYear();
          case 'year':
            return transactionDate.getFullYear() === now.getFullYear();
          default:
            return true;
        }
      });
    }

    // Sort by date (newest first)
    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // Calculate statistics
  calculateStats() {
    const filtered = this.getFilteredTransactions();
    
    const totalIncome = filtered
      .filter(t => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpense = filtered
      .filter(t => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = totalIncome - totalExpense;
    
    const incomeCount = filtered.filter(t => t.type === 'credit').length;
    const expenseCount = filtered.filter(t => t.type === 'debit').length;

    return {
      balance,
      totalIncome,
      totalExpense,
      totalCount: filtered.length,
      incomeCount,
      expenseCount
    };
  }

  // Format currency
  formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  // Format date
  formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  }

  // Get category icon
  getCategoryIcon(category) {
    const icons = {
      'Salary': '💼',
      'Freelance': '💻',
      'Investment': '📈',
      'Food': '🍔',
      'Transport': '🚗',
      'Entertainment': '🎬',
      'Shopping': '🛍️',
      'Health': '⚕️',
      'Bills': '📄',
      'Other': '📦'
    };
    return icons[category] || '📦';
  }

  // Render the UI
  render() {
    this.renderStats();
    this.renderTransactions();
    this.renderChart();
  }

  // Render statistics
  renderStats() {
    const stats = this.calculateStats();

    document.getElementById('totalBalance').textContent = this.formatCurrency(stats.balance);
    document.getElementById('totalIncome').textContent = this.formatCurrency(stats.totalIncome);
    document.getElementById('totalExpense').textContent = this.formatCurrency(stats.totalExpense);
    
    document.getElementById('totalCount').textContent = `${stats.totalCount} transaction${stats.totalCount !== 1 ? 's' : ''}`;
    document.getElementById('incomeCount').textContent = `${stats.incomeCount} credit${stats.incomeCount !== 1 ? 's' : ''}`;
    document.getElementById('expenseCount').textContent = `${stats.expenseCount} debit${stats.expenseCount !== 1 ? 's' : ''}`;
  }

  // Render transactions list
  renderTransactions() {
    const container = document.getElementById('transactionsList');
    const filtered = this.getFilteredTransactions();

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📊</div>
          <h3>No transactions found</h3>
          <p>Add your first transaction to get started!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered.map(t => `
      <div class="transaction-item ${t.type}" data-id="${t.id}">
        <div class="transaction-icon">
          ${this.getCategoryIcon(t.category)}
        </div>
        <div class="transaction-details">
          <div class="transaction-header">
            <div class="transaction-description">${this.escapeHtml(t.description)}</div>
            <div class="transaction-amount">
              ${t.type === 'credit' ? '+' : '-'}${this.formatCurrency(t.amount)}
            </div>
          </div>
          <div class="transaction-meta">
            <span class="transaction-category">
              ${this.getCategoryIcon(t.category)} ${t.category}
            </span>
            <span>•</span>
            <span>${this.formatDate(t.date)}</span>
          </div>
        </div>
        <div class="transaction-actions">
          <button class="icon-btn edit" onclick="app.editTransaction('${t.id}')" title="Edit">
            ✏️
          </button>
          <button class="icon-btn delete" onclick="app.deleteTransaction('${t.id}')" title="Delete">
            🗑️
          </button>
        </div>
      </div>
    `).join('');
  }

  // Render chart
  renderChart() {
    const canvas = document.getElementById('categoryChart');
    const ctx = canvas.getContext('2d');
    
    // Get expense data by category
    const expenses = this.getFilteredTransactions().filter(t => t.type === 'debit');
    
    if (expenses.length === 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '16px Inter';
      ctx.fillStyle = '#7a7a9d';
      ctx.textAlign = 'center';
      ctx.fillText('No expense data to display', canvas.width / 2, canvas.height / 2);
      return;
    }

    const categoryTotals = {};
    expenses.forEach(t => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

    // Simple bar chart
    const categories = Object.keys(categoryTotals);
    const values = Object.values(categoryTotals);
    const maxValue = Math.max(...values);
    
    const barWidth = canvas.width / categories.length - 20;
    const chartHeight = canvas.height - 60;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    categories.forEach((category, index) => {
      const value = categoryTotals[category];
      const barHeight = (value / maxValue) * chartHeight;
      const x = index * (barWidth + 20) + 10;
      const y = canvas.height - barHeight - 40;
      
      // Draw bar with gradient
      const gradient = ctx.createLinearGradient(0, y, 0, canvas.height - 40);
      gradient.addColorStop(0, '#667eea');
      gradient.addColorStop(1, '#764ba2');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, barHeight);
      
      // Draw value
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(this.formatCurrency(value), x + barWidth / 2, y - 5);
      
      // Draw category label
      ctx.fillStyle = '#b8b8d1';
      ctx.font = '10px Inter';
      ctx.save();
      ctx.translate(x + barWidth / 2, canvas.height - 10);
      ctx.rotate(-Math.PI / 4);
      ctx.fillText(category, 0, 0);
      ctx.restore();
    });
  }

  // Escape HTML to prevent XSS
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Save to localStorage
  saveToStorage() {
    localStorage.setItem('expenseTrackerData', JSON.stringify(this.transactions));
  }

  // Load from localStorage
  loadFromStorage() {
    const data = localStorage.getItem('expenseTrackerData');
    if (data) {
      try {
        this.transactions = JSON.parse(data);
      } catch (e) {
        console.error('Error loading data:', e);
        this.transactions = [];
      }
    }
  }

  // Export data as JSON
  exportData() {
    const dataStr = JSON.stringify(this.transactions, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `expense-tracker-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  }

  // Import data from JSON
  importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (!Array.isArray(imported)) {
          alert('Invalid file format!');
          return;
        }

        if (confirm(`This will import ${imported.length} transactions. Continue?`)) {
          this.transactions = imported;
          this.saveToStorage();
          this.render();
          alert('Data imported successfully!');
        }
      } catch (error) {
        alert('Error importing file: ' + error.message);
      }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
  }

  // Clear all data
  clearAllData() {
    if (!confirm('Are you sure you want to delete ALL transactions? This cannot be undone!')) {
      return;
    }

    if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
      this.transactions = [];
      this.saveToStorage();
      this.render();
      alert('All data has been cleared.');
    }
  }
}

// Initialize the application
const app = new ExpenseTracker();
