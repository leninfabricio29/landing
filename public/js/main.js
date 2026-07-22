document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden');
      menuIconClose.classList.toggle('hidden');
    });
  }

  // --- Scroll Header Style ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('glass-nav', 'py-4');
      header.classList.remove('py-6', 'bg-transparent');
    } else {
      header.classList.remove('glass-nav', 'py-4');
      header.classList.add('py-6', 'bg-transparent');
    }
  });

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- Pricing Toggle ---
  const billingToggle = document.getElementById('billing-toggle');
  const priceStarter = document.getElementById('price-starter');
  const pricePro = document.getElementById('price-pro');
  const priceEnterprise = document.getElementById('price-enterprise');
  const periodStarter = document.getElementById('period-starter');
  const periodPro = document.getElementById('period-pro');
  const periodEnterprise = document.getElementById('period-enterprise');

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isYearly = billingToggle.checked;
      
      // Animate price change
      const starterPrice = isYearly ? 19 : 29;
      const proPrice = isYearly ? 59 : 79;
      
      animatePriceChange(priceStarter, starterPrice);
      animatePriceChange(pricePro, proPrice);

      if (isYearly) {
        periodStarter.textContent = '/mo, billed yearly';
        periodPro.textContent = '/mo, billed yearly';
      } else {
        periodStarter.textContent = '/month';
        periodPro.textContent = '/month';
      }
    });
  }

  function animatePriceChange(element, targetPrice) {
    if (!element) return;
    element.classList.add('scale-75', 'opacity-0');
    setTimeout(() => {
      element.textContent = `$${targetPrice}`;
      element.classList.remove('scale-75', 'opacity-0');
      element.classList.add('scale-100', 'opacity-100');
    }, 150);
  }

  // --- Interactive Workflow Simulator ---
  const workflowSteps = document.querySelectorAll('.workflow-step');
  const terminalContent = document.getElementById('terminal-content');
  const statusIndicator = document.getElementById('status-indicator');

  const simulationData = {
    trigger: {
      status: 'Ready',
      color: 'bg-emerald-500',
      logs: [
        '[info] Listening for webhook events on /v1/events',
        '[info] Webhook trigger configured for GitHub Push Event',
        '[success] Connection active. Awaiting trigger event...'
      ]
    },
    filter: {
      status: 'Filtering',
      color: 'bg-blue-500',
      logs: [
        '[info] Webhook event received from github.com/user/project',
        '[info] Checking commit message: "feat: implement OAuth login auth-service"',
        '[info] Checking branch: "main"',
        '[success] Filter matches: branch is main. Proceeding to action...'
      ]
    },
    action: {
      status: 'Executing',
      color: 'bg-amber-500',
      logs: [
        '[info] Initiating build process for OAuth service container',
        '[info] Docker building image: tag=auth-service:v2.4.0',
        '[info] Deploying cluster replica with zero-downtime rolling update',
        '[success] Deploy complete: service running healthy at auth.internal.net'
      ]
    },
    notify: {
      status: 'Completed',
      color: 'bg-purple-500',
      logs: [
        '[info] Formatting execution summary...',
        '[info] Sending Slack notification to channel #ops-alerts',
        '[info] Sending Email report to admin@aetherflow.ai',
        '[success] Workflow complete. Run execution: #WF-92837 in 1.42s'
      ]
    }
  };

  if (workflowSteps.length > 0 && terminalContent) {
    workflowSteps.forEach(step => {
      step.addEventListener('click', () => {
        // Toggle active styles
        workflowSteps.forEach(s => {
          s.classList.remove('border-brand-500', 'bg-brand-500/10');
          s.classList.add('border-slate-800', 'bg-slate-900/50');
        });
        step.classList.remove('border-slate-800', 'bg-slate-900/50');
        step.classList.add('border-brand-500', 'bg-brand-500/10');

        const stepId = step.dataset.step;
        const data = simulationData[stepId];
        if (data) {
          // Update status indicator
          statusIndicator.className = `w-2 h-2 rounded-full ${data.color} animate-ping`;
          document.getElementById('status-text').textContent = data.status;

          // Render logs with simulated typewriter/line appearance
          terminalContent.innerHTML = '';
          data.logs.forEach((line, index) => {
            const lineEl = document.createElement('div');
            lineEl.className = 'opacity-0 transition-opacity duration-300 font-mono text-sm leading-6';
            if (line.includes('[success]')) {
              lineEl.innerHTML = `<span class="text-emerald-400">${line.substring(0, 9)}</span><span class="text-slate-200">${line.substring(9)}</span>`;
            } else if (line.includes('[info]')) {
              lineEl.innerHTML = `<span class="text-blue-400">${line.substring(0, 6)}</span><span class="text-slate-400">${line.substring(6)}</span>`;
            } else {
              lineEl.textContent = line;
            }
            terminalContent.appendChild(lineEl);
            
            setTimeout(() => {
              lineEl.classList.remove('opacity-0');
            }, index * 200);
          });
        }
      });
    });

    // Initialize with first step click
    workflowSteps[0].click();
  }

  // --- FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const button = item.querySelector('.faq-button');
    const answer = item.querySelector('.faq-answer');
    const icon = item.querySelector('.faq-icon');

    if (button && answer && icon) {
      button.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        
        // Close all items
        faqItems.forEach(i => {
          i.classList.remove('active');
          const a = i.querySelector('.faq-answer');
          const ico = i.querySelector('.faq-icon');
          if (a && ico) {
            a.style.maxHeight = null;
            ico.style.transform = 'rotate(0deg)';
          }
        });

        if (!isOpen) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });
});
