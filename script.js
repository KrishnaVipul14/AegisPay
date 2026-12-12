// AegisPay - Autonomous Payments Prototype
// ======================================
// Premium prototype with intelligent payment routing

/* ======================================
   Gateway Configuration
   ====================================== */

const gateways = {
  stripe: {
    id: 'stripe',
    name: 'Stripe',
    feePercentage: 2.9,
    feeFixed: 0.30,
    successRate: 96.5,
    latency: '50ms',
  },
  paypal: {
    id: 'paypal',
    name: 'PayPal',
    feePercentage: 3.5,
    feeFixed: 0.30,
    successRate: 94.2,
    latency: '75ms',
  },
  razorpay: {
    id: 'razorpay',
    name: 'Razorpay',
    feePercentage: 2.0,
    feeFixed: 0.50,
    successRate: 95.8,
    latency: '45ms',
  },
  square: {
    id: 'square',
    name: 'Square',
    feePercentage: 2.6,
    feeFixed: 0.10,
    successRate: 95.1,
    latency: '60ms',
  },
};

/* ======================================
   Smart Routing Engine
   ====================================== */

function calculateOptimalGateway(amount) {
  const eligible = Object.values(gateways).filter(gw => gw.successRate > 90);
  
  eligible.sort((a, b) => {
    const feeA = a.feePercentage + (a.feeFixed / amount);
    const feeB = b.feePercentage + (b.feeFixed / amount);
    const scoreA = a.successRate / feeA;
    const scoreB = b.successRate / feeB;
    return scoreB - scoreA;
  });
  
  return eligible[0] || gateways.stripe;
}

/* ======================================
   UI Update Functions
   ====================================== */

function updateRoutingUI(amount, gateway) {
  const totalFee = amount * gateway.feePercentage + gateway.feeFixed;
  const formattedAmount = amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const formattedFee = totalFee.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  
  // Update stats
  document.getElementById('stat-amount').textContent = formattedAmount;
  document.getElementById('stat-savings').textContent = ((96 - (gateway.successRate - 90)) + '%').replace('-%', '');
  
  // Update gateway display
  const gatewayEl = document.getElementById('gateway');
  if (gatewayEl) {
    gatewayEl.value = gateway.name;
  }
  
  // Show success state
  const statusEl = document.querySelector('.status');
  if (statusEl) {
    statusEl.remove();
  }
  
  // Create success notification
  const notification = document.createElement('div');
  notification.className = 'status success';
  notification.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" margin-right="8">
      <path d="M22 11.08V12a10 10 0 1 1-5.94-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <span>Optimal route selected: ${gateway.name} (${gateway.successRate}% success rate)</span>
  `;
  
  // Insert after hero-content
  const heroContent = document.querySelector('.hero-content');
  if (heroContent && !document.querySelector('.status')) {
    heroContent.insertBefore(notification, heroContent.lastElementChild);
  }
  
  // Update result panel
  const resultEl = document.querySelector('.result');
  if (resultEl) {
    resultEl.innerHTML = `
      <div class="result-item">
        <span>Selected Gateway</span>
        <span>${gateway.name}</span>
      </div>
      <div class="result-item">
        <span>Estimated Fee</span>
        <span>₹${formattedFee}</span>
      </div>
      <div class="result-item">
        <span>Estimated Time</span>
        <span>${gateway.latency}</span>
      </div>
      <div class="result-item">
        <span>Success Probability</span>
        <span>${gateway.successRate}%</span>
      </div>
    `;
    resultEl.className = 'result visible';
  }
  
  // Update transaction count animation
  const countEl = document.getElementById('stat-transactions');
  if (countEl) {
    let current = 0;
    const target = 1247 + Math.random() * 500;
    const increment = target / 30;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        countEl.textContent = Math.floor(target).toLocaleString();
        clearInterval(timer);
      } else {
        countEl.textContent = Math.floor(current).toLocaleString();
      }
    }, 20);
    setTimeout(() => clearInterval(timer), 600);
  }
}

/* ======================================
   Payment Processing
   ====================================== */

function processPayment() {
  const amountInput = document.getElementById('amount');
  if (!amountInput) return;
  
  const amount = parseFloat(amountInput.value) || 0;
  if (amount <= 0) {
    shakeInput(amountInput);
    return;
  }
  
  const gateway = calculateOptimalGateway(amount);
  updateRoutingUI(amount, gateway);
  
  // Simulate processing
  const payBtn = document.querySelector('.cta-fullwidth');
  if (payBtn) {
    payBtn.disabled = true;
    payBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m4 8 16 8"/><path d="m4 16 16 -8"/></svg> Processing...';
    
    setTimeout(() => {
      payBtn.disabled = false;
      payBtn.innerHTML = 'Route Payment';
      
      // Show completion
      const notification = document.querySelector('.status.success');
      if (notification) {
        notification.classList.add('completed');
        notification.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" margin-right="8">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span>Payment completed successfully!</span>
        `;
      }
      
      // Reset after delay
      setTimeout(() => {
        if (notification) {
          notification.remove();
        }
        const form = document.querySelector('.form-group label-top input');
        if (form) form.value = '';
      }, 2500);
    }, 1500);
  }
}

/* ======================================
   Helper Functions
   ====================================== */

function shakeInput(input) {
  input.style.animation = 'shake 0.5s ease';
  setTimeout(() => {
    input.style.animation = '';
  }, 500);
}

function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount) + ' ' + currency;
}

/* ======================================
   Event Listeners
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {
  const amountInput = document.getElementById('amount');
  const payBtn = document.querySelector('.cta-fullwidth');
  
  if (amountInput && payBtn) {
    amountInput.addEventListener('input', () => {
      // Real-time fee calculation
      const amount = parseFloat(amountInput.value) || 0;
      if (amount > 0) {
        const gateway = calculateOptimalGateway(amount);
        const totalFee = amount * gateway.feePercentage + gateway.feeFixed;
        // Update mini-stat inline if needed
      }
    });
    
    payBtn.addEventListener('click', processPayment);
  }
  
  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const form = document.querySelector('.form-group label-top input');
      if (form) form.value = '';
    }
  });
});

/* ======================================
   CSS Animation: Shake
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0% { transform: translateX(0); }
      20% { transform: translateX(-10px); }
      40% { transform: translateX(10px); }
      60% { transform: translateX(-10px); }
      80% { transform: translateX(10px); }
      100% { transform: translateX(0); }
    }
  `;
  document.head.appendChild(style);
});