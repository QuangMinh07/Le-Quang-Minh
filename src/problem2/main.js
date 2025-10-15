// Currency Swap Application with Vite
import './style.css'

class CurrencySwap {
  constructor() {
    this.tokens = [];
    this.prices = {};
    this.selectedFromToken = 'SWTH';
    this.selectedToToken = 'USDC';
    this.currentModal = null;
    
    this.init();
  }

  async init() {
    await this.loadTokens();
    await this.loadPrices();
    this.setupEventListeners();
    this.updateExchangeRate();
    this.updateBalances();
  }

  async loadTokens() {
    // Comprehensive token list from Switcheo ecosystem
    // Using the official Switcheo token-icons repository: https://github.com/Switcheo/token-icons/tree/main/tokens
    this.tokens = [
      // Major cryptocurrencies
      { symbol: 'BTC', name: 'Bitcoin', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/BTC.svg' },
      { symbol: 'ETH', name: 'Ethereum', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ETH.svg' },
      { symbol: 'USDC', name: 'USD Coin', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USDC.svg' },
      { symbol: 'USDT', name: 'Tether USD', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USDT.svg' },
      { symbol: 'BUSD', name: 'Binance USD', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/BUSD.svg' },
      { symbol: 'USD', name: 'US Dollar', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USD.svg' },
      { symbol: 'USC', name: 'USC', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USC.svg' },
      
      // Switcheo ecosystem
      { symbol: 'SWTH', name: 'Switcheo Token', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/SWTH.svg' },
      { symbol: 'rSWTH', name: 'rSWTH', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/rSWTH.svg' },
      
      // Cosmos ecosystem
      { symbol: 'ATOM', name: 'Cosmos', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ATOM.svg' },
      { symbol: 'STATOM', name: 'Staked ATOM', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STATOM.svg' },
      { symbol: 'OSMO', name: 'Osmosis', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/OSMO.svg' },
      { symbol: 'STOSMO', name: 'Staked OSMO', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STOSMO.svg' },
      { symbol: 'STRD', name: 'Stride', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STRD.svg' },
      { symbol: 'EVMOS', name: 'Evmos', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/EVMOS.svg' },
      { symbol: 'STEVMOS', name: 'Staked Evmos', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STEVMOS.svg' },
      { symbol: 'IRIS', name: 'IRISnet', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/IRIS.svg' },
      { symbol: 'RATOM', name: 'RATOM', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/RATOM.svg' },
      
      // Terra ecosystem
      { symbol: 'LUNA', name: 'Terra Luna', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/LUNA.svg' },
      { symbol: 'STLUNA', name: 'Staked LUNA', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STLUNA.svg' },
      { symbol: 'ampLUNA', name: 'Amplified LUNA', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ampLUNA.svg' },
      
      // DeFi tokens
      { symbol: 'WBTC', name: 'Wrapped Bitcoin', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/WBTC.svg' },
      { symbol: 'wstETH', name: 'Wrapped stETH', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/wstETH.svg' },
      { symbol: 'BLUR', name: 'Blur', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/BLUR.svg' },
      { symbol: 'GMX', name: 'GMX', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/GMX.svg' },
      { symbol: 'KUJI', name: 'Kujira', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/KUJI.svg' },
      { symbol: 'IBCX', name: 'IBCX', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/IBCX.svg' },
      { symbol: 'LSI', name: 'LSI', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/LSI.svg' },
      { symbol: 'YieldUSD', name: 'YieldUSD', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/YieldUSD.svg' },
      
      // Exchange tokens
      { symbol: 'OKB', name: 'OKB', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/OKB.svg' },
      { symbol: 'OKT', name: 'OKT', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/OKT.svg' },
      { symbol: 'bNEO', name: 'bNEO', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/bNEO.svg' },
      
      // Other tokens
      { symbol: 'ZIL', name: 'Zilliqa', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ZIL.svg' },
      { symbol: 'axlUSDC', name: 'Axelar USDC', icon: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/axlUSDC.svg' }
    ];
  }

  async loadPrices() {
    try {
      const response = await fetch('https://interview.switcheo.com/prices.json');
      const priceData = await response.json();
      
      // Process the price data to get the latest price for each currency
      this.prices = {};
      priceData.forEach(item => {
        // Keep the latest price for each currency
        if (!this.prices[item.currency] || new Date(item.date) > new Date(this.prices[item.currency + '_date'])) {
          this.prices[item.currency] = item.price;
          this.prices[item.currency + '_date'] = item.date;
        }
      });
      
      console.log('Loaded prices:', this.prices);
    } catch (error) {
      console.warn('Failed to load prices, using mock data');
      // Mock prices for demo - comprehensive list
      this.prices = {
        // Major cryptocurrencies
        'BTC': 45000.00,
        'ETH': 1645.9337373737374,
        'USDC': 0.989832,
        'USDT': 1.00,
        'BUSD': 0.999183113,
        'USD': 1.00,
        'USC': 0.994,
        
        // Switcheo ecosystem
        'SWTH': 0.004039850455012084,
        'rSWTH': 0.00408771,
        
        // Cosmos ecosystem
        'ATOM': 7.186657333333334,
        'STATOM': 8.512162050847458,
        'OSMO': 0.3772974333333333,
        'STOSMO': 0.431318,
        'STRD': 0.7386553389830508,
        'EVMOS': 0.06246181355932203,
        'STEVMOS': 0.07276706779661017,
        'IRIS': 0.0177095593220339,
        'RATOM': 10.250918915254237,
        
        // Terra ecosystem
        'LUNA': 0.40955638983050846,
        'STLUNA': 0.44232210169491526,
        'ampLUNA': 0.49548589830508477,
        
        // DeFi tokens
        'WBTC': 26002.82202020202,
        'wstETH': 1872.2579742372882,
        'BLUR': 0.20811525423728813,
        'GMX': 36.345114372881355,
        'KUJI': 0.675,
        'IBCX': 41.26811355932203,
        'LSI': 67.69661525423729,
        'YieldUSD': 1.0290847966101695,
        
        // Exchange tokens
        'OKB': 42.97562059322034,
        'OKT': 13.561577966101694,
        'bNEO': 7.1282679,
        
        // Other tokens
        'ZIL': 0.01651813559322034,
        'axlUSDC': 0.989832
      };
    }
  }

  setupEventListeners() {
    // Currency selectors
    document.getElementById('from-currency').addEventListener('click', () => {
      this.openTokenModal('from');
    });

    document.getElementById('to-currency').addEventListener('click', () => {
      this.openTokenModal('to');
    });

    // Swap currencies button
    document.getElementById('swap-currencies').addEventListener('click', () => {
      this.swapCurrencies();
    });

    // Amount input
    document.getElementById('input-amount').addEventListener('input', (e) => {
      this.calculateOutputAmount(e.target.value);
    });

    // Form submission
    document.getElementById('swap-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSwap();
    });

    // Modal events
    document.getElementById('close-modal').addEventListener('click', () => {
      this.closeTokenModal();
    });

    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') {
        this.closeTokenModal();
      }
    });

    // Token search
    document.getElementById('token-search').addEventListener('input', (e) => {
      this.filterTokens(e.target.value);
    });
  }

  openTokenModal(type) {
    this.currentModal = type;
    document.getElementById('modal-overlay').classList.add('show');
    this.renderTokenList();
  }

  closeTokenModal() {
    document.getElementById('modal-overlay').classList.remove('show');
    this.currentModal = null;
  }

  renderTokenList() {
    const tokenList = document.getElementById('token-list');
    tokenList.innerHTML = '';

    this.tokens.forEach(token => {
      const tokenItem = document.createElement('div');
      tokenItem.className = 'token-item';
      
      const isSelected = (this.currentModal === 'from' && token.symbol === this.selectedFromToken) ||
                        (this.currentModal === 'to' && token.symbol === this.selectedToToken);
      
      if (isSelected) {
        tokenItem.classList.add('selected');
      }

      const price = this.prices[token.symbol] || 0;
      
      tokenItem.innerHTML = `
        <img src="${token.icon}" alt="${token.symbol}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTYiIGN5PSIxNiIgcj0iMTYiIGZpbGw9IiNmM2Y0ZjYiLz4KPHN2ZyB4PSI4IiB5PSI4IiB3aWR0aD0iMTYiIGhlaWdodD0iMTYiPgo8L3N2Zz4KPC9zdmc+'">
        <div class="token-info">
          <div class="token-symbol">${token.symbol}</div>
          <div class="token-name">${token.name}</div>
        </div>
        <div class="token-price">$${price.toFixed(2)}</div>
      `;

      tokenItem.addEventListener('click', () => {
        this.selectToken(token.symbol);
      });

      tokenList.appendChild(tokenItem);
    });
  }

  selectToken(symbol) {
    if (this.currentModal === 'from') {
      this.selectedFromToken = symbol;
      this.updateFromCurrency();
    } else {
      this.selectedToToken = symbol;
      this.updateToCurrency();
    }
    
    this.closeTokenModal();
    this.updateExchangeRate();
    this.calculateOutputAmount(document.getElementById('input-amount').value);
  }

  updateFromCurrency() {
    const token = this.tokens.find(t => t.symbol === this.selectedFromToken);
    const selector = document.getElementById('from-currency');
    selector.querySelector('.token-icon').src = token.icon;
    selector.querySelector('.token-symbol').textContent = token.symbol;
  }

  updateToCurrency() {
    const token = this.tokens.find(t => t.symbol === this.selectedToToken);
    const selector = document.getElementById('to-currency');
    selector.querySelector('.token-icon').src = token.icon;
    selector.querySelector('.token-symbol').textContent = token.symbol;
  }

  swapCurrencies() {
    const temp = this.selectedFromToken;
    this.selectedFromToken = this.selectedToToken;
    this.selectedToToken = temp;

    this.updateFromCurrency();
    this.updateToCurrency();
    this.updateExchangeRate();
    
    // Swap amounts
    const inputAmount = document.getElementById('input-amount').value;
    const outputAmount = document.getElementById('output-amount').value;
    
    document.getElementById('input-amount').value = outputAmount;
    document.getElementById('output-amount').value = inputAmount;
  }

  updateExchangeRate() {
    const fromPrice = this.prices[this.selectedFromToken] || 0;
    const toPrice = this.prices[this.selectedToToken] || 0;
    
    if (fromPrice > 0 && toPrice > 0) {
      const rate = fromPrice / toPrice;
      document.getElementById('exchange-rate').querySelector('.rate-text').textContent = 
        `1 ${this.selectedFromToken} = ${rate.toFixed(6)} ${this.selectedToToken}`;
    }
  }

  calculateOutputAmount(inputAmount) {
    if (!inputAmount || inputAmount <= 0) {
      document.getElementById('output-amount').value = '';
      return;
    }

    const fromPrice = this.prices[this.selectedFromToken] || 0;
    const toPrice = this.prices[this.selectedToToken] || 0;
    
    if (fromPrice > 0 && toPrice > 0) {
      const outputAmount = (inputAmount * fromPrice) / toPrice;
      document.getElementById('output-amount').value = outputAmount.toFixed(6);
    }
  }

  updateBalances() {
    // Mock balances for demo - comprehensive list
    const mockBalances = {
      // Major cryptocurrencies
      'BTC': 0.05,
      'ETH': 2.50,
      'USDC': 500.00,
      'USDT': 300.00,
      'BUSD': 200.00,
      'USD': 1000.00,
      'USC': 400.00,
      
      // Switcheo ecosystem
      'SWTH': 1000.00,
      'rSWTH': 500.00,
      
      // Cosmos ecosystem
      'ATOM': 50.00,
      'STATOM': 25.00,
      'OSMO': 1000.00,
      'STOSMO': 500.00,
      'STRD': 200.00,
      'EVMOS': 1000.00,
      'STEVMOS': 500.00,
      'IRIS': 2000.00,
      'RATOM': 30.00,
      
      // Terra ecosystem
      'LUNA': 500.00,
      'STLUNA': 250.00,
      'ampLUNA': 300.00,
      
      // DeFi tokens
      'WBTC': 0.10,
      'wstETH': 1.50,
      'BLUR': 1000.00,
      'GMX': 10.00,
      'KUJI': 100.00,
      'IBCX': 5.00,
      'LSI': 2.00,
      'YieldUSD': 100.00,
      
      // Exchange tokens
      'OKB': 5.00,
      'OKT': 10.00,
      'bNEO': 20.00,
      
      // Other tokens
      'ZIL': 10000.00,
      'axlUSDC': 150.00
    };

    document.getElementById('from-balance').textContent = mockBalances[this.selectedFromToken]?.toFixed(2) || '0.00';
    document.getElementById('to-balance').textContent = mockBalances[this.selectedToToken]?.toFixed(2) || '0.00';
  }

  filterTokens(searchTerm) {
    const tokenItems = document.querySelectorAll('.token-item');
    const searchLower = searchTerm.toLowerCase();

    tokenItems.forEach(item => {
      const symbol = item.querySelector('.token-symbol').textContent.toLowerCase();
      const name = item.querySelector('.token-name').textContent.toLowerCase();
      
      if (symbol.includes(searchLower) || name.includes(searchLower)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  validateInput() {
    const inputAmount = parseFloat(document.getElementById('input-amount').value);
    const balance = parseFloat(document.getElementById('from-balance').textContent);
    
    this.hideError();

    if (!inputAmount || inputAmount <= 0) {
      this.showError('Please enter a valid amount');
      return false;
    }

    if (inputAmount > balance) {
      this.showError('Insufficient balance');
      return false;
    }

    if (this.selectedFromToken === this.selectedToToken) {
      this.showError('Please select different currencies');
      return false;
    }

    return true;
  }

  showError(message) {
    const errorElement = document.getElementById('error-message');
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }

  hideError() {
    document.getElementById('error-message').classList.remove('show');
  }

  showSuccess() {
    const successElement = document.getElementById('success-message');
    successElement.classList.add('show');
    
    setTimeout(() => {
      successElement.classList.remove('show');
    }, 3000);
  }

  async handleSwap() {
    if (!this.validateInput()) {
      return;
    }

    const confirmButton = document.getElementById('confirm-swap');
    const loadingSpinner = document.getElementById('loading-spinner');
    
    // Show loading state
    confirmButton.classList.add('loading');
    confirmButton.disabled = true;
    loadingSpinner.classList.add('show');

    try {
      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update balances (mock)
      const inputAmount = parseFloat(document.getElementById('input-amount').value);
      const outputAmount = parseFloat(document.getElementById('output-amount').value);
      
      const fromBalance = parseFloat(document.getElementById('from-balance').textContent);
      const toBalance = parseFloat(document.getElementById('to-balance').textContent);
      
      document.getElementById('from-balance').textContent = (fromBalance - inputAmount).toFixed(2);
      document.getElementById('to-balance').textContent = (toBalance + outputAmount).toFixed(2);
      
      // Clear form
      document.getElementById('input-amount').value = '';
      document.getElementById('output-amount').value = '';
      
      this.showSuccess();
      
    } catch (error) {
      this.showError('Swap failed. Please try again.');
    } finally {
      // Hide loading state
      confirmButton.classList.remove('loading');
      confirmButton.disabled = false;
      loadingSpinner.classList.remove('show');
    }
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CurrencySwap();
});
