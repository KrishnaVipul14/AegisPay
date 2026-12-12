// AegisPay - Autonomous Payments Prototype
// Premium design with Tailwind CSS and interactive gateway routing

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
  
  // Update gateway display in the form
  const gatewayBtns = document.querySelectorAll('.gateway-opt');
  gatewayBtns.forEach(btn => {
    btn.classList.remove('border-brand-indigo', 'bg-dark-primary/20', 'text-dark-on-surface');
    btn.classList.add('border-dark-outline', 'bg-dark-surface-elevated', 'text-dark-on-surface-muted');
  });
  
  // Highlight the optimal gateway match
  const optimalBtn = document.querySelector(`.gateway-opt[data-gateway="${gateway.name}"]`);
  if (optimalBtn) {
    optimalBtn.classList.add('border-brand-indigo', 'bg-dark-primary/20', 'text-dark-on-surface');
    optimalBtn.classList.remove('border-dark-outline', 'bg-dark-surface-elevated', 'text-dark-on-surface-muted');
  }
  
  // Update fee save display
  const feeSave = document.getElementById('sim-fee-save');
  const savingsMap = {
    'Stripe': 'Save 38 bps',
    'PayPal': 'Save 21 bps',
    'Razorpay': 'Save 14 bps',
    'Square': 'Save 25 bps'
  };
  if (feeSave) {
    feeSave.textContent = savingsMap[gateway.name] || 'Save 25 bps';
  }
  
  // Update rail name
  const railName = document.getElementById('sim-rail-name');
  if (railName) railName.textContent = gateway.name;
}

/* ======================================
   Payment Processing
   ====================================== */

function processPayment() {
  const amountInput = document.getElementById('sim-amount');
  if (!amountInput) return;
  
  const amount = parseFloat(amountInput.value) || 0;
  if (amount <= 0) {
    shakeInput(amountInput);
    return;
  }
  
  const gateway = calculateOptimalGateway(amount);
  updateRoutingUI(amount, gateway);
  
  // Simulate processing
  const payBtn = document.querySelector('.w-full.rounded-full.bg-dark-primary');
  if (payBtn) {
    payBtn.disabled = true;
    payBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m4 8 16 8"/><path d="m4 16 16 -8"/></svg> Processing...';
    
    setTimeout(() => {
      payBtn.disabled = false;
      payBtn.innerHTML = '<span data-design-text-token="label-md">Route Payment</span><span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>';
      
      // Show completion with success state
      const notification = document.createElement('div');
      notification.className = 'status success';
      notification.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" margin-right="8">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span>Payment completed successfully!</span>
      `;
      
      // Insert after the form
      const form = document.getElementById('route-simulator-form');
      if (form && !document.querySelector('.status')) {
        form.parentNode.insertBefore(notification, form.nextSibling);
      }
      
      // Reset after delay
      setTimeout(() => {
        if (notification && notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
        amountInput.value = '';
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
  const amountInput = document.getElementById('sim-amount');
  const payBtn = document.querySelector('.w-full.rounded-full.bg-dark-primary');
  
  if (amountInput && payBtn) {
    amountInput.addEventListener('input', () => {
      // Real-time fee calculation
      const amount = parseFloat(amountInput.value) || 0;
      if (amount > 0) {
        const gateway = calculateOptimalGateway(amount);
        updateRoutingUI(amount, gateway);
      }
    });
    
    payBtn.addEventListener('click', processPayment);
  }
  
  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const amountInput = document.getElementById('sim-amount');
      if (amountInput) amountInput.value = '';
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