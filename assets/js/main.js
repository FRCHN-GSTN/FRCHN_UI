document.addEventListener('DOMContentLoaded', function () {
  // 1. INJEKSI PAGE LOADER (TRANSISI HALAMAN)
  const isAuthPage = window.location.pathname.includes('/auth/');
  const isLandingPage = !window.location.pathname.includes('/html/');
  if (!isAuthPage && !isLandingPage) {
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.innerHTML = '<div class="loader-spinner"></div>';
    document.body.appendChild(loader);
    window.addEventListener('load', function() {
      setTimeout(function() {
        loader.classList.add('fade-out');
      }, 200);
    });
    // Fallback loading screen timeout
    setTimeout(function() {
      loader.classList.add('fade-out');
    }, 1000);
  }

  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const sidebarOverlay = document.getElementById('sidebar-overlay');
  const paymentForm = document.getElementById('paymentForm');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlElement = document.documentElement;

  // Sidebar logic
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (window.innerWidth >= 992) {
        sidebar.classList.toggle('collapsed');
        // Remove show class on desktop
        sidebar.classList.remove('show');
        if (sidebarOverlay) sidebarOverlay.classList.remove('show');
      } else {
        sidebar.classList.toggle('show');
        if (sidebarOverlay) sidebarOverlay.classList.toggle('show');
      }
    });
  }

  function closeMobileSidebar() {
    if (sidebar) sidebar.classList.remove('show');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
  }

  if (sidebarClose) {
    sidebarClose.addEventListener('click', closeMobileSidebar);
  }
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeMobileSidebar);
  }

  // Clean up sidebar classes on resize
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 992) {
      // On desktop, remove mobile classes
      if (sidebar) sidebar.classList.remove('show');
      if (sidebarOverlay) sidebarOverlay.classList.remove('show');
    } else {
      // On mobile, remove desktop classes
      if (sidebar) sidebar.classList.remove('collapsed');
    }
  });

  // Sidebar section collapsible toggles
  document.querySelectorAll('.sidebar-section-header').forEach(function (header) {
    header.addEventListener('click', function () {
      var section = this.closest('.sidebar-section');
      if (section) {
        section.classList.toggle('collapsed');
        // Save state to localStorage
        var sectionId = section.getAttribute('data-section');
        if (sectionId) {
          var collapsed = section.classList.contains('collapsed');
          try { localStorage.setItem('sidebar-section-' + sectionId, collapsed); } catch (e) {}
        }
      }
    });
  });

  // Restore collapsed state from localStorage
  document.querySelectorAll('.sidebar-section[data-section]').forEach(function (section) {
    var sectionId = section.getAttribute('data-section');
    if (sectionId) {
      try {
        var collapsed = localStorage.getItem('sidebar-section-' + sectionId);
        if (collapsed === 'true') {
          section.classList.add('collapsed');
        }
      } catch (e) {}
    }
  });

  // Dark/Light Theme Switcher
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const currentTheme = htmlElement.getAttribute('data-bs-theme');
      if (currentTheme === 'light') {
        htmlElement.setAttribute('data-bs-theme', 'dark');
        if (themeIcon) themeIcon.className = 'ti ti-sun fs-4 text-warning';
        updateChartTheme('dark');
      } else {
        htmlElement.setAttribute('data-bs-theme', 'light');
        if (themeIcon) themeIcon.className = 'ti ti-moon fs-4 text-secondary';
        updateChartTheme('light');
      }
    });
  }

  // Simple handler for payment form
  if (paymentForm) {
    paymentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Payment Sent Successfully!');
      paymentForm.reset();
    });
  }

  // ApexCharts
  let chart;
  const chartElement = document.querySelector("#revenueChart");
  if (chartElement && typeof ApexCharts !== 'undefined') {
    const chartOptions = {
      series: [{
        name: 'Revenue',
        data: [44, 55, 41, 67, 22, 43, 61, 90, 80, 110, 95, 125]
      }, {
        name: 'Expenses',
        data: [23, 32, 28, 41, 15, 22, 43, 50, 42, 60, 55, 70]
      }],
      chart: {
        type: 'area',
        height: 350,
        fontFamily: 'Inter, sans-serif',
        toolbar: { show: false },
        background: 'transparent'
      },
      colors: [
        window.TemplateConfig?.colors?.primary || '#408A71',
        window.TemplateConfig?.colors?.secondary || '#B0E4CC'
      ],
      dataLabels: { enabled: false },
      stroke: {
        curve: 'smooth',
        width: 3
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.35,
          opacityTo: 0.05,
          stops: [0, 90, 100]
        }
      },
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        labels: {
          formatter: function (value) {
            return "$" + value + "k";
          }
        }
      },
      grid: {
        borderColor: 'rgba(64, 138, 113, 0.1)',
        strokeDashArray: 4
      },
      theme: {
        mode: localStorage.getItem('pref-theme') || 'light'
      },
      legend: {
        position: 'top',
        horizontalAlign: 'right'
      }
    };

    chart = new ApexCharts(chartElement, chartOptions);
    chart.render();

    // Simulasikan Pembaruan Data Grafik Real-Time setiap 6 detik
    setInterval(function() {
      if (chart) {
        const currentData1 = chart.w.config.series[0].data;
        const currentData2 = chart.w.config.series[1].data;
        
        // Buat data acak baru untuk bulan terakhir (Desember)
        const randomUpdate1 = Math.floor(Math.random() * (140 - 90 + 1)) + 90;
        const randomUpdate2 = Math.floor(Math.random() * (90 - 45 + 1)) + 45;
        
        const newData1 = [...currentData1.slice(0, 11), randomUpdate1];
        const newData2 = [...currentData2.slice(0, 11), randomUpdate2];
        
        chart.updateSeries([{
          name: 'Revenue',
          data: newData1
        }, {
          name: 'Expenses',
          data: newData2
        }]);
      }
    }, 6000);
  }

  function updateChartTheme(theme) {
    if (chart) {
      chart.updateOptions({
        theme: { mode: theme }
      });
    }
    if (window.renderedCharts) {
      window.renderedCharts.forEach(c => {
        if (c && typeof c.updateOptions === 'function') {
          c.updateOptions({
            theme: { mode: theme }
          });
        }
      });
    }
  }

  // --- INTEGRASI PREMIUM FEATURES (ALL COMPONENT DYNAMIC INJECTIONS) ---

  // Tentukan path relatif prefix
  function getPathPrefix() {
    const path = window.location.pathname;
    if (path.includes('/dashboards/') || path.includes('/ecommerce/') || path.includes('/extended-ui/') || path.includes('/errors/') || path.includes('/apps/')) {
      return '../';
    } else if (path.includes('/vertical-menu-template-no-customizer/')) {
      return '';
    } else if (path.endsWith('index.html') && !path.includes('/html/')) {
      return 'html/';
    }
    return '';
  }

  const prefix = getPathPrefix();
  
  // Lewati inisialisasi jika berada di luar folder template utama (misal landing page atau login)

  if (!isAuthPage && !isLandingPage) {
    
    // 1. INJEKSI KUSTOMISASI LAYOUT DRAWER (OFFCANVAS) & FLOATING GEAR
    const customizerGear = document.createElement('button');
    customizerGear.className = 'customizer-btn';
    customizerGear.innerHTML = '<i class="ti ti-settings fs-3"></i>';
    customizerGear.setAttribute('data-bs-toggle', 'offcanvas');
    customizerGear.setAttribute('data-bs-target', '#customizerDrawer');
    document.body.appendChild(customizerGear);

    const customizerOffcanvas = document.createElement('div');
    customizerOffcanvas.className = 'offcanvas offcanvas-end';
    customizerOffcanvas.id = 'customizerDrawer';
    customizerOffcanvas.setAttribute('tabindex', '-1');
    customizerOffcanvas.style.zIndex = '1050';
    customizerOffcanvas.innerHTML = `
      <div class="offcanvas-header border-bottom">
        <h5 class="offcanvas-title font-headings fw-bold"><i class="ti ti-palette me-2 text-primary"></i>FRCHN Customizer</h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body p-4">
        <!-- Theme Mode -->
        <div class="mb-4 pb-3 border-bottom">
          <h6 class="fw-bold mb-2">Theme Mode</h6>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-primary px-3 active" id="custThemeLight">Light</button>
            <button class="btn btn-sm btn-outline-primary px-3" id="custThemeDark">Dark</button>
          </div>
        </div>

        <!-- Layout Width -->
        <div class="mb-4 pb-3 border-bottom">
          <h6 class="fw-bold mb-2">Layout Width</h6>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-primary px-3 active" id="custLayoutFluid">Fluid</button>
            <button class="btn btn-sm btn-outline-primary px-3" id="custLayoutBoxed">Boxed</button>
          </div>
        </div>

        <!-- Direction -->
        <div class="mb-4 pb-3 border-bottom">
          <h6 class="fw-bold mb-2">Direction</h6>
          <div class="d-flex gap-2">
            <button class="btn btn-sm btn-outline-primary px-3 active" id="custDirLtr">LTR</button>
            <button class="btn btn-sm btn-outline-primary px-3" id="custDirRtl">RTL</button>
          </div>
        </div>

        <!-- Reset Settings -->
        <button class="btn btn-danger btn-sm w-100 py-2 fw-bold" id="custReset">
          <i class="ti ti-refresh me-1"></i> Reset Settings
        </button>
      </div>
    `;
    document.body.appendChild(customizerOffcanvas);

    // Sinkronisasi status customizer dengan LocalStorage
    const savedTheme = localStorage.getItem('pref-theme') || 'light';
    const savedWidth = localStorage.getItem('pref-width') || 'fluid';
    const savedDir = localStorage.getItem('pref-dir') || 'ltr';

    const mainNavbar = document.querySelector('.navbar-floating, .navbar-card, .navbar-transparent, .navbar-vibrant, .navbar-inverted');
    const mainWrapper = document.getElementById('main-content');

    function applySavedConfig() {
      // 1. Theme
      if (savedTheme === 'dark') {
        htmlElement.setAttribute('data-bs-theme', 'dark');
        if (themeIcon) themeIcon.className = 'ti ti-sun fs-4 text-warning';
        document.getElementById('custThemeDark')?.classList.add('active');
        document.getElementById('custThemeLight')?.classList.remove('active');
        updateChartTheme('dark');
      } else {
        htmlElement.setAttribute('data-bs-theme', 'light');
        if (themeIcon) themeIcon.className = 'ti ti-moon fs-4 text-secondary';
        document.getElementById('custThemeLight')?.classList.add('active');
        document.getElementById('custThemeDark')?.classList.remove('active');
        updateChartTheme('light');
      }

      // 2. Width
      if (savedWidth === 'boxed' && mainWrapper) {
        const bodyContent = mainWrapper.querySelector('main');
        if (bodyContent) {
          bodyContent.classList.remove('container-fluid');
          bodyContent.classList.add('container');
        }
        document.getElementById('custLayoutBoxed')?.classList.add('active');
        document.getElementById('custLayoutFluid')?.classList.remove('active');
      } else if (mainWrapper) {
        const bodyContent = mainWrapper.querySelector('main');
        if (bodyContent) {
          bodyContent.classList.remove('container');
          bodyContent.classList.add('container-fluid');
        }
        document.getElementById('custLayoutFluid')?.classList.add('active');
        document.getElementById('custLayoutBoxed')?.classList.remove('active');
      }

      // 3. Direction
      if (savedDir === 'rtl') {
        htmlElement.setAttribute('dir', 'rtl');
        document.getElementById('custDirRtl')?.classList.add('active');
        document.getElementById('custDirLtr')?.classList.remove('active');
      } else {
        htmlElement.removeAttribute('dir');
        document.getElementById('custDirLtr')?.classList.add('active');
        document.getElementById('custDirRtl')?.classList.remove('active');
      }
    }

    applySavedConfig();

    // Event listener untuk customizer drawer
    document.getElementById('custThemeLight')?.addEventListener('click', function() {
      localStorage.setItem('pref-theme', 'light');
      window.location.reload();
    });
    document.getElementById('custThemeDark')?.addEventListener('click', function() {
      localStorage.setItem('pref-theme', 'dark');
      window.location.reload();
    });
    document.getElementById('custLayoutFluid')?.addEventListener('click', function() {
      localStorage.setItem('pref-width', 'fluid');
      window.location.reload();
    });
    document.getElementById('custLayoutBoxed')?.addEventListener('click', function() {
      localStorage.setItem('pref-width', 'boxed');
      window.location.reload();
    });
    document.getElementById('custDirLtr')?.addEventListener('click', function() {
      localStorage.setItem('pref-dir', 'ltr');
      window.location.reload();
    });
    document.getElementById('custDirRtl')?.addEventListener('click', function() {
      localStorage.setItem('pref-dir', 'rtl');
      window.location.reload();
    });
    document.getElementById('custReset')?.addEventListener('click', function() {
      localStorage.removeItem('pref-theme');
      localStorage.removeItem('pref-width');
      localStorage.removeItem('pref-dir');
      window.location.reload();
    });


    // 2. INJEKSI MODAL COMMAND PALETTE (CTRL+K QUICK SEARCH)
    const cmdModal = document.createElement('div');
    cmdModal.className = 'modal fade command-palette-modal';
    cmdModal.id = 'cmdPaletteModal';
    cmdModal.setAttribute('tabindex', '-1');
    cmdModal.innerHTML = `
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content border-0">
          <input type="text" class="form-control command-palette-search" id="cmdSearchInput" placeholder="Ketik kata kunci untuk navigasi cepat (Ctrl+K)...">
          <div class="command-palette-results" id="cmdSearchResults" style="max-height: 450px; overflow-y: auto;">
            <!-- Dinamis via JS -->
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(cmdModal);

    // Database halaman dengan Kategori untuk dicari
    const searchDatabase = [
      { name: 'Dashboard Utama', desc: 'Halaman dashboard utama', path: `${prefix}vertical-menu-template-no-customizer/index.html`, icon: 'ti-dashboard', cat: 'Pages & Settings' },
      { name: 'Analytics Dashboard', desc: 'Analitik lalu lintas & metrik', path: `${prefix}dashboards/analytics.html`, icon: 'ti-chart-line', cat: 'Dashboards' },
      { name: 'E-Commerce Dashboard', desc: 'Penjualan produk & pesanan', path: `${prefix}dashboards/ecommerce.html`, icon: 'ti-shopping-cart', cat: 'Dashboards' },
      { name: 'CRM Dashboard', desc: 'Pipelines & kontak konsumen', path: `${prefix}dashboards/crm.html`, icon: 'ti-users', cat: 'Dashboards' },
      { name: 'Projects Dashboard', desc: 'Timeline & tugas project', path: `${prefix}dashboards/projects.html`, icon: 'ti-briefcase', cat: 'Dashboards' },
      { name: 'Kanban Board App', desc: 'Aplikasi manajemen tugas visual', path: `${prefix}apps/kanban.html`, icon: 'ti-layout-kanban', cat: 'Apps' },
      { name: 'Calendar App', desc: 'Kalender acara & tugas interaktif', path: `${prefix}apps/calendar.html`, icon: 'ti-calendar', cat: 'Apps' },
      { name: 'Account Settings', desc: 'Pengaturan profil, keamanan & tagihan', path: `${prefix}vertical-menu-template-no-customizer/settings.html`, icon: 'ti-settings', cat: 'Pages & Settings' },
      { name: 'Help Center & FAQ', desc: 'Pusat bantuan & daftar FAQ', path: `${prefix}vertical-menu-template-no-customizer/help-center.html`, icon: 'ti-lifebuoy', cat: 'Pages & Settings' },
      { name: 'Layout Playground', desc: 'Uji coba interaktif gaya halaman', path: `${prefix}vertical-menu-template-no-customizer/playground.html`, icon: 'ti-adjustments-alt', cat: 'Pages & Settings' },
      { name: 'Documentation', desc: 'Dokumentasi struktur file & panduan', path: `${prefix}vertical-menu-template-no-customizer/documentation.html`, icon: 'ti-book-2', cat: 'Pages & Settings' },
      { name: 'Product Grid', desc: 'Katalog produk toko online (Grid)', path: `${prefix}ecommerce/product-grid.html`, icon: 'ti-grid-dots', cat: 'Ecommerce Pages' },
      { name: 'Product List', desc: 'Katalog produk toko online (Daftar)', path: `${prefix}ecommerce/product-list.html`, icon: 'ti-list', cat: 'Ecommerce Pages' },
      { name: 'Shopping Cart', desc: 'Keranjang belanja konsumen', path: `${prefix}ecommerce/cart.html`, icon: 'ti-shopping-cart', cat: 'Ecommerce Pages' },
      { name: 'Checkout Page', desc: 'Transaksi pembayaran belanja', path: `${prefix}ecommerce/checkout.html`, icon: 'ti-credit-card', cat: 'Ecommerce Pages' },
      { name: 'Order List', desc: 'Daftar transaksi pesanan masuk', path: `${prefix}ecommerce/orders.html`, icon: 'ti-file-invoice', cat: 'Ecommerce Pages' },
      { name: 'Tables Component', desc: 'Tabel data responsive', path: `${prefix}extended-ui/tables.html`, icon: 'ti-table', cat: 'UI Components' },
      { name: 'Timeline Component', desc: 'Garis riwayat log aktivitas', path: `${prefix}extended-ui/timeline.html`, icon: 'ti-git-commit', cat: 'UI Components' },
      { name: 'Advanced Forms & Inputs', desc: 'Input tag, dragzone & password meter', path: `${prefix}extended-ui/advanced-forms.html`, icon: 'ti-settings-automation', cat: 'UI Components' }
    ];

    const cmdSearchInput = document.getElementById('cmdSearchInput');
    const cmdSearchResults = document.getElementById('cmdSearchResults');
    const bootstrapModal = new bootstrap.Modal(cmdModal);

    // Event listener Ctrl+K / Cmd+K
    window.addEventListener('keydown', function(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        bootstrapModal.show();
      }
    });

    // Jalankan render pencarian saat modal terbuka
    cmdModal.addEventListener('shown.bs.modal', function () {
      cmdSearchInput.focus();
      renderSearchResults('');
    });

    cmdSearchInput.addEventListener('input', function() {
      renderSearchResults(cmdSearchInput.value);
    });

    // Fuzzy matching algorithm
    function fuzzyMatch(str, pattern) {
      pattern = pattern.toLowerCase();
      str = str.toLowerCase();
      let patternIdx = 0;
      let strIdx = 0;
      while (patternIdx < pattern.length && strIdx < str.length) {
        if (pattern[patternIdx] === str[strIdx]) {
          patternIdx++;
        }
        strIdx++;
      }
      return patternIdx === pattern.length;
    }

    function renderSearchResults(query) {
      cmdSearchResults.innerHTML = '';
      
      // Filter database dengan fuzzy search
      const filtered = searchDatabase.filter(item => 
        fuzzyMatch(item.name, query) || 
        fuzzyMatch(item.desc, query) ||
        item.cat.toLowerCase().includes(query.toLowerCase())
      );

      if (filtered.length === 0) {
        cmdSearchResults.innerHTML = '<div class="text-center py-4 text-muted small">Hasil tidak ditemukan.</div>';
        return;
      }

      // Kelompokkan hasil berdasarkan kategori
      const categories = {};
      filtered.forEach(item => {
        if (!categories[item.cat]) {
          categories[item.cat] = [];
        }
        categories[item.cat].push(item);
      });

      // Render setiap kelompok kategori
      for (const catName in categories) {
        const catHeader = document.createElement('div');
        catHeader.className = 'text-uppercase text-xs fw-bold px-3 pt-3 pb-1 text-muted';
        catHeader.style.fontSize = '10px';
        catHeader.style.letterSpacing = '0.5px';
        catHeader.textContent = catName;
        cmdSearchResults.appendChild(catHeader);

        categories[catName].forEach(item => {
          const itemEl = document.createElement('a');
          itemEl.className = 'command-palette-item d-flex align-items-center gap-3 px-3 py-2 text-decoration-none';
          itemEl.href = item.path;
          itemEl.innerHTML = `
            <div class="bg-success-subtle text-success d-flex align-items-center justify-content-center rounded-circle" style="width:32px;height:32px;flex-shrink:0;">
              <i class="ti ${item.icon} fs-5"></i>
            </div>
            <div>
              <div class="fw-semibold text-main small" style="line-height:1.2;">${item.name}</div>
              <div class="text-muted text-xs" style="font-size:11px;">${item.desc}</div>
            </div>
          `;
          cmdSearchResults.appendChild(itemEl);
        });
      }
    }

    // Klik search input placeholder di navbar untuk trigger modal
    const searchBarInput = document.querySelector('.navbar-floating input[placeholder="Search..."], .navbar-card input[placeholder="Search..."]');
    if (searchBarInput) {
      searchBarInput.addEventListener('click', function(e) {
        e.preventDefault();
        bootstrapModal.show();
      });
    }

    // 2.5 CLIENT-SIDE LIVE TABLES SEARCH & FILTER SYSTEM
    document.addEventListener('input', function(e) {
      if (e.target && e.target.classList.contains('table-search-input')) {
        const targetTableId = e.target.getAttribute('data-table-target');
        const table = document.getElementById(targetTableId);
        if (table) {
          const query = e.target.value.toLowerCase();
          const rows = table.querySelectorAll('tbody tr');
          rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
          });
        }
      }
    });

    document.addEventListener('change', function(e) {
      if (e.target && e.target.classList.contains('table-filter-select')) {
        const targetTableId = e.target.getAttribute('data-table-target');
        const columnIndex = parseInt(e.target.getAttribute('data-column-index'), 10);
        const table = document.getElementById(targetTableId);
        if (table) {
          const filterValue = e.target.value.toLowerCase();
          const rows = table.querySelectorAll('tbody tr');
          rows.forEach(row => {
            const cell = row.cells[columnIndex];
            if (cell) {
              const cellText = cell.textContent.trim().toLowerCase();
              if (filterValue === '' || cellText === filterValue || cellText.includes(filterValue)) {
                row.style.display = '';
              } else {
                row.style.display = 'none';
              }
            }
          });
        }
      }
    });


    // 3. INTEGRASI SYSTEM NOTIFIKASI DROPDOWN & BADGE COUNTER
    const notificationContainer = document.querySelector('.navbar-floating .d-flex.align-items-center, .navbar-card .d-flex.align-items-center');
    if (notificationContainer) {
      
      // Tambahkan tombol Notifikasi (Lonceng)
      const notifyBtnWrapper = document.createElement('div');
      notifyBtnWrapper.className = 'dropdown position-relative';
      notifyBtnWrapper.innerHTML = `
        <button class="btn btn-light border-0" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="ti ti-bell fs-4 text-secondary"></i>
          <span class="notification-dot" id="notifDot"></span>
        </button>
        <div class="dropdown-menu dropdown-menu-end shadow-lg notification-dropdown border-0">
          <div class="p-3 border-bottom d-flex align-items-center justify-content-between">
            <h6 class="font-headings fw-bold mb-0">Notifications</h6>
            <button class="btn btn-sm btn-link text-decoration-none p-0 text-success fw-bold" id="markAllRead" style="font-size:11px;">Mark all read</button>
          </div>
          <div id="notifList">
            <div class="notification-item">
              <div class="bg-success-subtle text-success p-2 rounded-circle"><i class="ti ti-currency-dollar fs-5"></i></div>
              <div>
                <div class="fw-semibold small">Pembayaran $350 diterima</div>
                <small class="text-muted">Dari Jane Doe • 12 menit yang lalu</small>
              </div>
            </div>
            <div class="notification-item">
              <div class="bg-warning-subtle text-warning p-2 rounded-circle"><i class="ti ti-bug fs-5"></i></div>
              <div>
                <div class="fw-semibold small">Tugas Kanban baru ditambahkan</div>
                <small class="text-muted">Oleh Admin John • 2 jam yang lalu</small>
              </div>
            </div>
            <div class="notification-item">
              <div class="bg-info-subtle text-info p-2 rounded-circle"><i class="ti ti-user fs-5"></i></div>
              <div>
                <div class="fw-semibold small">Registrasi Akun Berhasil</div>
                <small class="text-muted">Oleh Ronald Li • Kemarin</small>
              </div>
            </div>
          </div>
        </div>
      `;
      
      // Masukkan sebelum avatar profil dropdown
      const profileDropdown = notificationContainer.querySelector('.dropdown');
      if (profileDropdown) {
        notificationContainer.insertBefore(notifyBtnWrapper, profileDropdown);
      }

      // Handler mark all read
      const markAllRead = document.getElementById('markAllRead');
      const notifDot = document.getElementById('notifDot');
      if (markAllRead && notifDot) {
        markAllRead.addEventListener('click', function(e) {
          e.stopPropagation();
          notifDot.style.display = 'none';
          document.querySelectorAll('.notification-item').forEach(item => {
            item.style.opacity = '0.7';
          });
        });
      }
    }


    // 4. TOAST NOTIFICATION CONTAINER & MOCK TOAST SPAWNER
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container-custom';
    document.body.appendChild(toastContainer);

    const mockNotifications = [
      { title: 'Transaksi Baru', text: 'Order #2041 senilai $129 berhasil dibayar!', icon: 'ti-shopping-cart', color: 'text-success bg-success-subtle' },
      { title: 'Tugas Selesai', text: 'Kanban "Desain Profile Dropdown" dipindahkan ke Done.', icon: 'ti-checkbox', color: 'text-info bg-info-subtle' },
      { title: 'Keamanan Akun', text: 'Login berhasil dari perangkat Chrome Windows.', icon: 'ti-shield-check', color: 'text-warning bg-warning-subtle' }
    ];

    function spawnToast() {
      const rand = mockNotifications[Math.floor(Math.random() * mockNotifications.length)];
      const toast = document.createElement('div');
      toast.className = 'toast-custom';
      toast.innerHTML = `
        <div class="${rand.color} p-2 rounded-circle" style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;">
          <i class="ti ${rand.icon} fs-5"></i>
        </div>
        <div class="flex-grow-1">
          <div class="fw-bold small d-flex justify-content-between align-items-center">
            <span>${rand.title}</span>
            <small class="text-muted fw-normal" style="font-size:10px;">Sekarang</small>
          </div>
          <p class="text-muted small mb-0 mt-1" style="font-size:11px;">${rand.text}</p>
        </div>
      `;
      toastContainer.appendChild(toast);
      
      // Trigger show
      setTimeout(() => {
        toast.classList.add('show');
      }, 100);

      // Trigger auto hide
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
          toast.remove();
        }, 400);
      }, 5000);
    }

    // Spawn first toast after 10 seconds, then repeat every 30 seconds
    setTimeout(spawnToast, 10000);
    setInterval(spawnToast, 30000);


    // 5. BAHASA / MULTI-LANGUAGE DROPDOWN HANDLER
    if (notificationContainer) {
      const langDropdown = document.createElement('div');
      langDropdown.className = 'dropdown';
      langDropdown.innerHTML = `
        <button class="btn btn-light border-0 d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false" style="padding: 8px 12px; border-radius: 8px;">
          <i class="ti ti-world fs-5 text-secondary"></i>
          <span class="small fw-semibold text-muted d-none d-md-inline" id="activeLang">EN</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow border-0" style="min-width:140px;">
          <li><a class="dropdown-item d-flex align-items-center gap-2 small fw-semibold" href="#" onclick="changeLang(event, 'EN')"><i class="ti ti-flag-2 me-1"></i> English</a></li>
          <li><a class="dropdown-item d-flex align-items-center gap-2 small fw-semibold" href="#" onclick="changeLang(event, 'ID')"><i class="ti ti-flag-2 me-1"></i> Indonesia</a></li>
        </ul>
      `;
      
      const profileDropdown = notificationContainer.querySelector('.dropdown');
      if (profileDropdown) {
        notificationContainer.insertBefore(langDropdown, profileDropdown);
      }
    }
  }
});

// Helper change language
function changeLang(event, langCode) {
  event.preventDefault();
  const label = document.getElementById('activeLang');
  if (label) {
    label.textContent = langCode;
  }
}

