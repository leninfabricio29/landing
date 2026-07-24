document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle Logic (Light / Dark Mode) ---
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeToggleBtnMobile = document.getElementById('theme-toggle-btn-mobile');
  
  const themeIconSun = document.getElementById('theme-icon-sun');
  const themeIconMoon = document.getElementById('theme-icon-moon');
  const themeText = document.getElementById('theme-text');

  const themeIconSunMobile = document.getElementById('theme-icon-sun-mobile');
  const themeIconMoonMobile = document.getElementById('theme-icon-moon-mobile');
  const themeTextMobile = document.getElementById('theme-text-mobile');

  let chartComparativaInstance = null;
  let chartIngresosInstance = null;

  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
      if (themeIconSun) themeIconSun.classList.remove('hidden');
      if (themeIconMoon) themeIconMoon.classList.add('hidden');
      if (themeText) themeText.textContent = 'Modo Claro';

      if (themeIconSunMobile) themeIconSunMobile.classList.remove('hidden');
      if (themeIconMoonMobile) themeIconMoonMobile.classList.add('hidden');
      if (themeTextMobile) themeTextMobile.textContent = 'Cambiar a Modo Oscuro';

      updateChartColors('light');
    } else {
      document.body.classList.remove('light-mode');
      if (themeIconSun) themeIconSun.classList.add('hidden');
      if (themeIconMoon) themeIconMoon.classList.remove('hidden');
      if (themeText) themeText.textContent = 'Modo Oscuro';

      if (themeIconSunMobile) themeIconSunMobile.classList.add('hidden');
      if (themeIconMoonMobile) themeIconMoonMobile.classList.remove('hidden');
      if (themeTextMobile) themeTextMobile.textContent = 'Cambiar a Modo Claro';

      updateChartColors('dark');
    }
  };

  const toggleTheme = () => {
    const isLight = document.body.classList.contains('light-mode');
    const newTheme = isLight ? 'dark' : 'light';
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  };

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
  if (themeToggleBtnMobile) {
    themeToggleBtnMobile.addEventListener('click', toggleTheme);
  }

  // Check saved theme or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  // --- Mobile Navigation Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');
      menuIconOpen.classList.toggle('hidden');
      menuIconClose.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconOpen.classList.remove('hidden');
        menuIconClose.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Scroll Header Glass Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('shadow-xl', 'border-b');
    } else {
      header.classList.remove('shadow-xl');
    }
  });

  // --- Animated Counters (Intersection Observer) ---
  const countElements = document.querySelectorAll('.counter-value');
  let counted = false;

  const startCounters = () => {
    countElements.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const duration = 2000;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const formatCurrency = counter.hasAttribute('data-currency');
      const formatPercent = counter.hasAttribute('data-percent');
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        if (formatCurrency) {
          counter.textContent = prefix + current.toLocaleString('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + suffix;
        } else if (formatPercent) {
          counter.textContent = prefix + current.toFixed(2).replace('.', ',') + '%' + suffix;
        } else {
          counter.textContent = prefix + Math.floor(current).toLocaleString('es-EC') + suffix;
        }
      }, stepTime);
    });
  };

  const counterSection = document.getElementById('hero-counters');
  if (counterSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          startCounters();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(counterSection);
  }

  // --- Leaflet Map Setup ---
  const mapElement = document.getElementById('map');
  if (mapElement && typeof L !== 'undefined') {
    const lat = -3.99313;
    const lng = -79.20422;

    const map = L.map('map', {
      center: [lat, lng],
      zoom: 17,
      scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    const marker = L.marker([lat, lng]).addTo(map);
    marker.bindPopup(`
      <div style="font-family: sans-serif; color: #0A2647; padding: 4px;">
        <h4 style="margin: 0 0 6px 0; font-weight: 700; font-size: 14px; color: #0A2647;">Registro Mercantil del Cantón Loja</h4>
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #475569;">
          <i class="fa-solid fa-location-dot" style="color: #2C74B3;"></i> Calle Juan José Peña entre Lourdes y Mercadillo
        </p>
        <span style="display: inline-block; font-size: 11px; background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 9999px; font-weight: 600;">
          Red DINARP - Ecuador
        </span>
      </div>
    `).openPopup();
  }

  // --- Chart Dynamic Color Update Helper ---
  function updateChartColors(themeMode) {
    const textColor = themeMode === 'light' ? '#0F172A' : '#e2e8f0';
    const gridColor = themeMode === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.05)';

    if (chartComparativaInstance) {
      chartComparativaInstance.options.plugins.legend.labels.color = textColor;
      chartComparativaInstance.options.scales.x.ticks.color = textColor;
      chartComparativaInstance.options.scales.x.grid.color = gridColor;
      chartComparativaInstance.options.scales.yActos.ticks.color = textColor;
      chartComparativaInstance.options.scales.yActos.grid.color = gridColor;
      chartComparativaInstance.options.scales.yIngresos.ticks.color = textColor;
      chartComparativaInstance.update();
    }

    if (chartIngresosInstance) {
      chartIngresosInstance.options.plugins.legend.labels.color = textColor;
      chartIngresosInstance.update();
    }
  }

  // --- Chart 1: Comparativa Económica (Chart.js Bar Chart) ---
  const ctxComparativa = document.getElementById('chartComparativa');
  if (ctxComparativa && typeof Chart !== 'undefined') {
    const isLightInitial = document.body.classList.contains('light-mode');
    const textColorInitial = isLightInitial ? '#0F172A' : '#e2e8f0';
    const gridColorInitial = isLightInitial ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.05)';

    chartComparativaInstance = new Chart(ctxComparativa, {
      type: 'bar',
      data: {
        labels: ['Año 2024', 'Año 2025'],
        datasets: [
          {
            label: 'Total de Actos Registrales',
            data: [3176, 3054],
            backgroundColor: 'rgba(56, 189, 248, 0.85)',
            borderColor: '#38bdf8',
            borderWidth: 2,
            borderRadius: 8,
            yAxisID: 'yActos'
          },
          {
            label: 'Recaudación Bruta (USD)',
            data: [193431.80, 242130.94],
            backgroundColor: 'rgba(44, 116, 179, 0.85)',
            borderColor: '#60a5fa',
            borderWidth: 2,
            borderRadius: 8,
            yAxisID: 'yIngresos'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: {
            labels: {
              color: textColorInitial,
              font: { family: 'Inter', size: 12, weight: '600' },
              padding: 20,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: '#06172d',
            titleColor: '#38bdf8',
            bodyColor: '#ffffff',
            borderColor: 'rgba(255,255,255,0.15)',
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (label) {
                  label += ': ';
                }
                if (context.datasetIndex === 1) {
                  label += '$' + context.raw.toLocaleString('es-EC', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                } else {
                  label += context.raw.toLocaleString('es-EC') + ' actos';
                }
                return label;
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { color: textColorInitial, font: { family: 'Inter', weight: '600' } },
            grid: { color: gridColorInitial }
          },
          yActos: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'Número de Actos',
              color: '#38bdf8',
              font: { family: 'Inter', size: 12 }
            },
            ticks: { color: textColorInitial },
            grid: { color: gridColorInitial }
          },
          yIngresos: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: 'Recaudación en USD ($)',
              color: '#60a5fa',
              font: { family: 'Inter', size: 12 }
            },
            ticks: {
              color: textColorInitial,
              callback: function(value) {
                return '$' + (value / 1000).toFixed(0) + 'k';
              }
            },
            grid: { drawOnChartArea: false }
          }
        }
      }
    });
  }

  // --- Chart 2: Detalle de Ingresos (Doughnut Chart) ---
  const ctxIngresos = document.getElementById('chartIngresos');
  if (ctxIngresos && typeof Chart !== 'undefined') {
    const isLightInitial = document.body.classList.contains('light-mode');
    const textColorInitial = isLightInitial ? '#0F172A' : '#e2e8f0';

    chartIngresosInstance = new Chart(ctxIngresos, {
      type: 'doughnut',
      data: {
        labels: [
          'Inscripciones 2024 ($181.298,80 - 93.72%)',
          'Certificaciones 2024 ($12.133,00 - 6.28%)',
          'Inscripciones 2025 ($230.449,94 - 95.17%)',
          'Certificaciones 2025 ($11.681,00 - 4.83%)'
        ],
        datasets: [{
          data: [181298.80, 12133.00, 230449.94, 11681.00],
          backgroundColor: [
            '#2C74B3',
            '#64748b',
            '#38bdf8',
            '#94a3b8'
          ],
          borderColor: '#0A2647',
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: textColorInitial,
              font: { family: 'Inter', size: 11 },
              padding: 14,
              usePointStyle: true
            }
          },
          tooltip: {
            backgroundColor: '#06172d',
            padding: 12,
            callbacks: {
              label: function(context) {
                return context.label + ': $' + context.raw.toLocaleString('es-EC', { minimumFractionDigits: 2 });
              }
            }
          }
        },
        cutout: '65%'
      }
    });
  }

  // --- Excel Tabs Interaction Logic ---
  const excelTabBtns = document.querySelectorAll('.excel-tab-btn');
  const excelTabContents = document.querySelectorAll('.excel-tab-content');

  excelTabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = btn.getAttribute('data-excel-tab');

      // Update buttons state
      excelTabBtns.forEach(b => {
        b.classList.remove('bg-sky-500', 'text-white', 'shadow-lg', 'border-sky-400');
        b.classList.add('bg-navy-800', 'hover:bg-navy-700', 'text-slate-300', 'border-white/10');
      });

      btn.classList.remove('bg-navy-800', 'hover:bg-navy-700', 'text-slate-300', 'border-white/10');
      btn.classList.add('bg-sky-500', 'text-white', 'shadow-lg', 'border-sky-400');

      // Hide all contents
      excelTabContents.forEach(content => {
        content.classList.add('hidden');
        content.style.display = 'none';
      });

      // Show target content
      const targetContent = document.getElementById(`tab-excel-${tabId}`);
      if (targetContent) {
        targetContent.classList.remove('hidden');
        targetContent.style.display = 'block';

        if (typeof $ !== 'undefined' && $.fn.DataTable) {
          try {
            $.fn.dataTable.tables({ visible: true, api: true }).columns.adjust();
          } catch(e) {}
        }
      }
    });
  });

  // --- DataTables Initialization with CSV Export ---
  if (typeof $ !== 'undefined' && $.fn.DataTable) {
    const dtEsLanguage = {
      url: 'https://cdn.datatables.net/plug-ins/1.13.7/i18n/es-ES.json',
      search: 'Buscar registro:',
      lengthMenu: 'Mostrar _MENU_ registros',
      info: 'Mostrando _START_ a _END_ de _TOTAL_ registros',
      emptyTable: 'No hay datos disponibles'
    };

    const dtDomLayout = '<"flex flex-col sm:flex-row items-center justify-between gap-4 mb-4"fB>rt<"flex flex-col sm:flex-row items-center justify-between gap-4 mt-4"ip>';

    try {
      $('#tablaMeses').DataTable({
        language: dtEsLanguage,
        dom: dtDomLayout,
        buttons: [
          {
            extend: 'csvHtml5',
            text: '<i class="fa-solid fa-file-csv text-emerald-300 text-base"></i> Exportar a CSV',
            className: 'btn-csv',
            title: 'Registro_Mercantil_Loja_Meses_Destacados_2024_2025'
          }
        ],
        pageLength: 10,
        responsive: true,
        order: [[1, 'desc']]
      });
    } catch(err) { console.error(err); }

    // 1. Base Registral Completa 2024
    try {
      $('#tablaBase2024').DataTable({
        language: dtEsLanguage,
        dom: dtDomLayout,
        buttons: [
          {
            extend: 'csvHtml5',
            text: '<i class="fa-solid fa-file-csv text-emerald-300 text-base"></i> Exportar Indice 2024 CSV',
            className: 'btn-csv',
            title: 'Registro_Mercantil_Indice_General_2024'
          }
        ],
        pageLength: 10,
        responsive: true
      });
    } catch(err) { console.error(err); }

    // 2. Base Registral Completa 2025
    try {
      $('#tablaBase2025').DataTable({
        language: dtEsLanguage,
        dom: dtDomLayout,
        buttons: [
          {
            extend: 'csvHtml5',
            text: '<i class="fa-solid fa-file-csv text-emerald-300 text-base"></i> Exportar Indice 2025 CSV',
            className: 'btn-csv',
            title: 'Registro_Mercantil_Indice_General_2025'
          }
        ],
        pageLength: 10,
        responsive: true
      });
    } catch(err) { console.error(err); }
  }
});
