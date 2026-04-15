/* ============================================================
   WEB SCANNER PRO — SQL Automation Dashboard
   JavaScript — Charts, Clock, Counter Animations, Dummy Data
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     SIDEBAR TOGGLE
     ---------------------------------------------------------- */
  const sidebar      = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');

  sidebarToggle.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle('mobile-open');
    } else {
      sidebar.classList.toggle('collapsed');
    }
  });

  /* ----------------------------------------------------------
     LIVE CLOCK
     ---------------------------------------------------------- */
  const clockDate = document.getElementById('clockDate');
  const clockTime = document.getElementById('clockTime');

  function updateClock() {
    const now = new Date();
    clockDate.textContent = now.toLocaleDateString('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    });
    clockTime.textContent = now.toLocaleTimeString('en-US', { hour12: false });
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ----------------------------------------------------------
     ANIMATED COUNTERS
     ---------------------------------------------------------- */
  const counters = document.querySelectorAll('.card-value');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800; // ms
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // Intersection Observer — animate when cards scroll into view
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  /* ----------------------------------------------------------
     MINI SPARKLINE CHARTS (Analytics Cards)
     ---------------------------------------------------------- */
  const sparklineDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
    elements: { point: { radius: 0 } }
  };

  function createSparkline(canvasId, color, dataPoints) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 40);
    gradient.addColorStop(0, color.replace(')', ', 0.3)').replace('rgb', 'rgba'));
    gradient.addColorStop(1, color.replace(')', ', 0)').replace('rgb', 'rgba'));

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: dataPoints.map((_, i) => i),
        datasets: [{
          data: dataPoints,
          borderColor: color,
          borderWidth: 2,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4
        }]
      },
      options: { ...sparklineDefaults }
    });
  }

  createSparkline('miniChart1', 'rgb(0,255,136)',  [40,55,38,70,60,85,72,95,80,100]);
  createSparkline('miniChart2', 'rgb(0,180,255)',  [30,45,60,50,75,65,80,90,70,85]);
  createSparkline('miniChart3', 'rgb(255,56,96)',  [10,25,15,35,20,45,30,50,55,40]);
  createSparkline('miniChart4', 'rgb(255,214,0)',  [200,350,300,420,380,460,500,470,510,482]);

  /* ----------------------------------------------------------
     LIVE SCAN TABLE — Dummy Data
     ---------------------------------------------------------- */
  const scanData = [
    { url: 'https://shop.example.com/cart?id=1', status: 'danger',  risk: 9.2, xss: 'Detected',     date: '2026-04-15', time: '14:32:11' },
    { url: 'https://api.targetsite.io/users',    status: 'warning', risk: 6.5, xss: 'Possible',     date: '2026-04-15', time: '14:31:44' },
    { url: 'https://portal.example.org/login',   status: 'safe',    risk: 1.2, xss: 'None',         date: '2026-04-15', time: '14:30:59' },
    { url: 'https://admin.webapp.net/dashboard',  status: 'danger',  risk: 8.7, xss: 'Detected',     date: '2026-04-15', time: '14:30:22' },
    { url: 'https://cdn.example.com/assets',      status: 'safe',    risk: 0.4, xss: 'None',         date: '2026-04-15', time: '14:29:58' },
    { url: 'https://auth.service.io/token',       status: 'warning', risk: 5.1, xss: 'Possible',     date: '2026-04-15', time: '14:29:30' },
    { url: 'https://blog.example.com/post?p=42',  status: 'safe',    risk: 2.0, xss: 'None',         date: '2026-04-15', time: '14:28:47' },
    { url: 'https://mail.target.org/inbox',        status: 'danger',  risk: 9.8, xss: 'Detected',     date: '2026-04-15', time: '14:28:05' },
    { url: 'https://files.example.net/upload',     status: 'warning', risk: 7.3, xss: 'Possible',     date: '2026-04-15', time: '14:27:33' },
    { url: 'https://search.example.com/q=test',   status: 'safe',    risk: 0.8, xss: 'None',         date: '2026-04-15', time: '14:26:50' },
    { url: 'https://pay.example.com/checkout',     status: 'danger',  risk: 9.5, xss: 'Detected',     date: '2026-04-15', time: '14:26:12' },
    { url: 'https://docs.webapp.io/api/v2',       status: 'safe',    risk: 1.5, xss: 'None',         date: '2026-04-15', time: '14:25:40' },
  ];

  const tbody = document.getElementById('scanTableBody');

  function renderTable(data) {
    tbody.innerHTML = '';
    data.forEach(row => {
      const badgeClass = row.status === 'danger' ? 'badge-danger' :
                         row.status === 'warning' ? 'badge-warning' : 'badge-safe';
      const badgeText  = row.status === 'danger' ? 'Critical' :
                         row.status === 'warning' ? 'Warning' : 'Safe';

      const riskPct = (row.risk / 10) * 100;
      const riskColor = row.risk >= 8 ? 'var(--neon-red)' :
                        row.risk >= 5 ? 'var(--neon-yellow)' : 'var(--neon-green)';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${row.url}</td>
        <td><span class="${badgeClass}">${badgeText}</span></td>
        <td>
          <span class="risk-bar"><span class="risk-bar-fill" style="width:${riskPct}%;background:${riskColor}"></span></span>
          ${row.risk}
        </td>
        <td>${row.xss}</td>
        <td>${row.date}</td>
        <td>${row.time}</td>
      `;
      tbody.appendChild(tr);
    });
  }
  renderTable(scanData);

  /* ----------------------------------------------------------
     VULNERABILITY DOUGHNUT CHART
     ---------------------------------------------------------- */
  const doughnutCtx = document.getElementById('vulnDoughnut');
  if (doughnutCtx) {
    new Chart(doughnutCtx, {
      type: 'doughnut',
      data: {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [{
          data: [14, 53, 98, 72],
          backgroundColor: [
            'rgba(255,56,96,0.85)',
            'rgba(255,140,0,0.85)',
            'rgba(255,214,0,0.85)',
            'rgba(0,255,136,0.85)'
          ],
          borderColor: 'transparent',
          borderWidth: 0,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(10,14,26,0.95)',
            titleColor: '#e0e6f0',
            bodyColor: '#e0e6f0',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1
          }
        }
      }
    });
  }

  /* ----------------------------------------------------------
     PERFORMANCE LINE CHART
     ---------------------------------------------------------- */
  const perfCtx = document.getElementById('perfLineChart');
  if (perfCtx) {
    const perfGradient = perfCtx.getContext('2d').createLinearGradient(0, 0, 0, 240);
    perfGradient.addColorStop(0, 'rgba(0,255,136,0.25)');
    perfGradient.addColorStop(1, 'rgba(0,255,136,0)');

    const perfGradient2 = perfCtx.getContext('2d').createLinearGradient(0, 0, 0, 240);
    perfGradient2.addColorStop(0, 'rgba(0,180,255,0.2)');
    perfGradient2.addColorStop(1, 'rgba(0,180,255,0)');

    const labels = ['00:00','01:00','02:00','03:00','04:00','05:00','06:00',
                    '07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00'];

    new Chart(perfCtx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'URLs Scanned',
            data: [120,180,150,300,280,420,390,460,500,480,520,490,530,510,482],
            borderColor: 'rgb(0,255,136)',
            backgroundColor: perfGradient,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: 'rgb(0,255,136)',
            pointBorderColor: '#0a0e1a',
            pointBorderWidth: 2,
            borderWidth: 2
          },
          {
            label: 'Vulnerabilities',
            data: [5,12,8,25,18,35,28,40,32,38,29,34,31,36,33],
            borderColor: 'rgb(0,180,255)',
            backgroundColor: perfGradient2,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: 'rgb(0,180,255)',
            pointBorderColor: '#0a0e1a',
            pointBorderWidth: 2,
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            labels: { color: '#7c8db5', font: { family: "'Rajdhani', sans-serif", size: 12 } }
          },
          tooltip: {
            backgroundColor: 'rgba(10,14,26,0.95)',
            titleColor: '#e0e6f0',
            bodyColor: '#e0e6f0',
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#4a5578', font: { family: "'Rajdhani', sans-serif" } }
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#4a5578', font: { family: "'Rajdhani', sans-serif" } }
          }
        }
      }
    });
  }

  /* ----------------------------------------------------------
     THREAT HEATMAP
     ---------------------------------------------------------- */
  const heatmapEl = document.getElementById('heatmap');
  if (heatmapEl) {
    const levels = [
      'rgba(0,255,136,0.15)', 'rgba(0,255,136,0.35)', 'rgba(0,255,136,0.6)',
      'rgba(255,214,0,0.3)',  'rgba(255,214,0,0.6)',
      'rgba(255,140,0,0.4)',  'rgba(255,140,0,0.7)',
      'rgba(255,56,96,0.3)',  'rgba(255,56,96,0.6)',  'rgba(255,56,96,0.85)'
    ];
    for (let i = 0; i < 56; i++) {
      const cell = document.createElement('div');
      cell.className = 'heat-cell';
      cell.style.background = levels[Math.floor(Math.random() * levels.length)];
      heatmapEl.appendChild(cell);
    }
  }

  /* ----------------------------------------------------------
     NAVBAR BUTTON FEEDBACK (visual only)
     ---------------------------------------------------------- */
  document.getElementById('btnStartScan').addEventListener('click', function () {
    this.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Scanning…';
    setTimeout(() => {
      this.innerHTML = '<i class="fa-solid fa-play"></i> Start Scan';
    }, 3000);
  });

  document.getElementById('btnPause').addEventListener('click', function () {
    this.classList.toggle('active-pause');
    if (this.classList.contains('active-pause')) {
      this.innerHTML = '<i class="fa-solid fa-play"></i> Resume';
    } else {
      this.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
    }
  });

  /* ----------------------------------------------------------
     SIDEBAR NAV ACTIVE STATE
     ---------------------------------------------------------- */
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      // Close mobile sidebar
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('mobile-open');
      }
    });
  });

});
