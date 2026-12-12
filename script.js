// AegisPay - Autonomous Payments Prototype
// ======================================
// This prototype demonstrates the core concepts of autonomous payment routing
// using AI-powered decision making and intelligent gateway selection.

/* ======================================
   State Management
   ====================================== */

const paymentState = {
  amount: 0,
  currency: 'USD',
  selectedGateway: null,
  status: 'idle',
  transactionId: null,
};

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

function calculateOptimalGateway(amount, currency) {
  // Filter gateways by success rate and fee
  const eligible = Object.values(gateways).filter(gw => gw.successRate > 90);
  
  // Sort by composite score: success rate / fee
  eligible.sort((a, b) => {
    const scoreA = a.successRate / (a.feePercentage + a.feeFixed / amount);
    const scoreB = b.successRate / (b.feePercentage + b.feeFixed / amount);
    return scoreB - scoreA;
  });
  
  return eligible[0] || gateways.stripe;
}

/* ======================================
   UI Update Functions
   ====================================== */

function updateUI() {
  const amountInput = document.getElementById('amount');
  const currencySelect = document.getElementById('currency');
  const payBtn = document.getElementById('payBtn');
  const statusEl = document.getElementById('status');
  const resultEl = document.getElementById('result');
  
  if (!amountInput || !currencySelect || !payBtn || !statusEl || !resultEl) return;
  
  const amount = parseFloat(amountInput.value) || 0;
  paymentState.amount = amount;
  paymentState.currency = currencySelect.value;
  
  // Update button state
  payBtn.disabled = amount <= 0;
  
  // Display current state
  statusEl.textContent = `₹${amount.toLocaleString()} ${paymentState.currency} — Analyzing optimal route...`;
  statusEl.className = 'status analyzing';
  
  // Calculate optimal gateway
  setTimeout(() => {
    const optimalGateway = calculateOptimalGateway(amount, currencySelect.value);
    paymentState.selectedGateway = optimalGateway;
    
    const totalFee = amount * optimalGateway.feePercentage + optimalGateway.feeFixed;
    const formattedFee = totalFee.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    statusEl.textContent = `✅ Optimal route: ${optimalGateway.name} (${optimalGateway.successRate}% success rate)`;
    statusEl.className = 'status success';
    
    resultEl.innerHTML = `
      <div class="result-item">
        <span>Selected Gateway</span>
        <span>${optimalGateway.name}</span>
      </div>
      <div class="result-item">
        <span>Estimated Fee</span>
        <span>₹${formattedFee}</span>
      </div>
      <div class="result-item">
        <span>Estimated Time</span>
        <span>${optimalGateway.latency}</span>
      </div>
      <div class="result-item">
        <span>Success Probability</span>
        <span>${optimalGateway.successRate}%</span>
      </div>
    `;
    resultEl.className = 'result visible';
  }, 800);
}

/* ======================================
   Event Listeners
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {
  const amountInput = document.getElementById('amount');
  const currencySelect = document.getElementById('currency');
  const payBtn = document.getElementById('payBtn');
  const statusEl = document.getElementById('status');
  const resultEl = document.getElementById('result');
  
  if (amountInput && currencySelect && payBtn) {
    amountInput.addEventListener('input', updateUI);
    currencySelect.addEventListener('change', updateUI);
    payBtn.addEventListener('click', () => {
      if (paymentState.selectedGateway) {
        statusEl.textContent = '🔄 Processing payment...';
        statusEl.className = 'status processing';
        
        // Simulate payment processing
        setTimeout(() => {
          paymentState.status = 'completed';
          paymentState.transactionId = 'aegis_' + Math.random().toString(36).substring(2, 15);
          
          statusEl.textContent = '✅ Payment completed successfully!';
          statusEl.className = 'status success';
          
          resultEl.innerHTML = `
            <div class="result-item">
              <span>Transaction ID</span>
              <span>${paymentState.transactionId}</span>
            </div>
            <div class="result-item">
              <span>Amount</span>
              <span>₹${paymentState.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${paymentState.currency}</span>
            </div>
            <div class="result-item">
              <span>Gateway</span>
              <span>${paymentState.selectedGateway.name}</span>
            </div>
            <div class="result-item">
              <span>Status</span>
              <span>Completed</span>
            </div>
          `;
          resultEl.className = 'result visible';
        }, 1500);
      }
    });
  }
});