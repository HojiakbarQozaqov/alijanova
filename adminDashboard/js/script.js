document.addEventListener('DOMContentLoaded', function() {
    // Login Check
    if (localStorage.getItem('alijanova_logged_in') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Logout function
    window.logout = function() {
        localStorage.removeItem('alijanova_logged_in');
        localStorage.removeItem('alijanova_user');
        localStorage.removeItem('alijanova_remember');
        setTimeout(function() {
            window.location.href = 'login.html';
        }, 100);
    };

    // User Dropdown Toggle
    window.toggleUserDropdown = function() {
        const menu = document.getElementById('userDropdownMenu');
        if (menu) {
            menu.classList.toggle('show');
        }
    };

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('userDropdown');
        const menu = document.getElementById('userDropdownMenu');
        if (dropdown && menu && !dropdown.contains(e.target)) {
            menu.classList.remove('show');
        }
    });

    // Sidebar Toggle + Overlay
    const toggleBtn = document.getElementById('toggleSidebar');
    const sidebar = document.getElementById('sidebar');

    let sidebarOverlay = document.getElementById('sidebarOverlay');
    if (!sidebarOverlay) {
        sidebarOverlay = document.createElement('div');
        sidebarOverlay.id = 'sidebarOverlay';
        sidebarOverlay.className = 'sidebar-overlay';
        document.body.appendChild(sidebarOverlay);
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.classList.remove('sidebar-open');
    }
    function openSidebar() {
        if (sidebar) sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.classList.add('sidebar-open');
    }

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (sidebar.classList.contains('active')) closeSidebar();
            else openSidebar();
        });
    }
    sidebarOverlay.addEventListener('click', closeSidebar);
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) closeSidebar();
    });

    // Faoliyatlar Button
    document.getElementById('barchasiniKurish')?.addEventListener('click', function(e) {
        e.preventDefault();
        openFaoliyatModal();
    });

    // Dashboard Calendar Controls
    document.getElementById('prevMonth')?.addEventListener('click', function() {
        changeDashboardMonth(-1);
    });
    document.getElementById('nextMonth')?.addEventListener('click', function() {
        changeDashboardMonth(1);
    });

    // SPA Navigation
    const pageSections = document.querySelectorAll('.page-section');
    const menuItems = document.querySelectorAll('.menu-item[data-page]');
    const pageTitle = document.getElementById('pageTitle');
    
    const pageTitles = {
        'dashboard': 'Asosiy sahifa',
        'xodimlar': 'Xodimlar',
        'ishlar': 'Ishlar',
        'sudlar': 'Sudlar',
        'shartnomalar': 'Shartnomalar',
        'hujjatlar': 'Hujjatlar',
        'arizalar': 'Arizalar',
        'guvohnomalar': 'Guvohnomalar',
        'statistika': 'Statistika',
        'kalendar': 'Kalendar',
        'tolovlar': "To'lovlar",
        'xabarlar': 'Xabarlar',
        'bildirishnomalar': 'Bildirishnomalar',
        'sayt': 'Saytni Boshqarish',
        'sozlamalar': 'Sozlamalar'
    };
    
    // Save current page to localStorage
    function saveCurrentPage(pageName) {
        localStorage.setItem('alijanova_currentPage', pageName);
    }
    
    // Load saved page from localStorage
    function loadSavedPage() {
        const savedPage = localStorage.getItem('alijanova_currentPage');
        if (savedPage && pageTitles[savedPage]) {
            return savedPage;
        }
        return 'dashboard';
    }
    
    function navigateToPage(pageName) {
        pageSections.forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById('section-' + pageName);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        menuItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-page') === pageName) {
                item.classList.add('active');
            }
        });
        
        if (pageTitle && pageTitles[pageName]) {
            pageTitle.textContent = pageTitles[pageName];
        }
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        saveCurrentPage(pageName);
    }
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (this.classList.contains('logout')) {
                return;
            }
            e.preventDefault();
            const pageName = this.getAttribute('data-page');
            if (pageName) {
                navigateToPage(pageName);
                if (window.innerWidth < 1024) {
                    sidebar.classList.remove('active');
                }
            }
        });
    });
    
    const hash = window.location.hash.substring(1);
    if (hash && pageTitles[hash]) {
        navigateToPage(hash);
    } else {
        const savedPage = loadSavedPage();
        navigateToPage(savedPage);
    }

    // User Dropdown
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) {
        userDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('open');
        });
        
        document.addEventListener('click', function() {
            userDropdown.classList.remove('open');
        });
    }

    // Notification Panel
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationPanel = document.getElementById('notificationPanel');
    
    if (notificationBtn && notificationPanel) {
        notificationBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationPanel.classList.toggle('open');
        });
        
        document.addEventListener('click', function(e) {
            if (!notificationPanel.contains(e.target) && e.target !== notificationBtn) {
                notificationPanel.classList.remove('open');
            }
        });
    }

    // Chart Tabs
    const chartTabs = document.querySelectorAll('.chart-tabs button');
    chartTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            chartTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Current Time & Date
    function updateDateTime() {
        const now = new Date();
        const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        
        const timeEl = document.getElementById('currentTime');
        const dateEl = document.getElementById('currentDate');
        
        if (timeEl) {
            timeEl.textContent = now.toLocaleTimeString('uz-UZ', timeOptions);
        }
        
        if (dateEl) {
            dateEl.textContent = now.toLocaleDateString('uz-UZ', dateOptions);
        }
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Mini Charts for Stats
    const miniChartOptions = {
        type: 'line',
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            },
            scales: {
                x: { display: false },
                y: { display: false }
            },
            elements: {
                point: { radius: 0 },
                line: { tension: 0.4, borderWidth: 2 }
            }
        }
    };

    const chart1Ctx = document.getElementById('chart1');
    if (chart1Ctx) {
        new Chart(chart1Ctx, {
            ...miniChartOptions,
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    data: [65, 59, 80, 81, 56, 85],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    fill: true
                }]
            }
        });
    }

    const chart2Ctx = document.getElementById('chart2');
    if (chart2Ctx) {
        new Chart(chart2Ctx, {
            ...miniChartOptions,
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    data: [45, 75, 60, 90, 70, 100],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    fill: true
                }]
            }
        });
    }

    const chart3Ctx = document.getElementById('chart3');
    if (chart3Ctx) {
        new Chart(chart3Ctx, {
            ...miniChartOptions,
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    data: [80, 85, 88, 92, 95, 98],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.1)',
                    fill: true
                }]
            }
        });
    }

    const chart4Ctx = document.getElementById('chart4');
    if (chart4Ctx) {
        new Chart(chart4Ctx, {
            ...miniChartOptions,
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    data: [180, 165, 150, 156, 140, 130],
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    fill: true
                }]
            }
        });
    }

    // Result Chart (Doughnut)
    const resultCtx = document.getElementById('resultChart');
    if (resultCtx) {
        new Chart(resultCtx, {
            type: 'doughnut',
            data: {
                labels: ['G\'alaba', 'Kutilmoqda', 'Bekor'],
                datasets: [{
                    data: [156, 32, 12],
                    backgroundColor: ['#22c55e', '#f59e0b', '#ef4444'],
                    borderWidth: 0,
                    cutout: '70%',
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(0);
                                return context.label + ': ' + context.parsed + ' (' + percentage + '%)';
                            }
                        }
                    }
                }
            }
        });
    }

    // Keyboard shortcut for search
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('searchInput')?.focus();
        }
    });

    // Modal Functions
    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    };

    // Faoliyatlar Modal
    let bildirishnomalarData = JSON.parse(localStorage.getItem('alijanova_bildirishnomalar')) || [
        { id: '1', type: 'success', icon: 'fa-check-circle', title: 'Ish muvaffaqiyatli yakunlandi', text: 'Jasur Toshmatov "Toshkent Sud" ishini muvaffaqiyatli yakunladi.', link: '#section-ishlar', time: '10 daqiqa oldin', read: false },
        { id: '2', type: 'info', icon: 'fa-user-plus', title: 'Yangi xodim royxatdan otdi', text: 'Nilufar Saidova tizimga yangi foydalanuvchi sifatida royxatdan otdi.', link: '#section-xodimlar', time: '1 soat oldin', read: false },
        { id: '3', type: 'warning', icon: 'fa-clock', title: 'Eslatma: Tolov muddati yaqin', text: '"Invest" OOO dan 25,000 dollar tolov muddati ertaga tugaydi.', link: '#section-tolovlar', time: '2 soat oldin', read: false },
        { id: '4', type: 'info', icon: 'fa-calendar', title: 'Sud majlisi rejalashtirildi', text: 'Andijon sudi ertaga soat 14:00 da majlis belgiladi.', link: '#section-sudlar', time: '3 soat oldin', read: true },
        { id: '5', type: 'success', icon: 'fa-file-signature', title: 'Shartnoma imzolandi', text: '"Sanoat" MChJ bilan shartnoma muvaffaqiyatli imzolandi.', link: '#section-shartnomalar', time: '1 kun oldin', read: true }
    ];

    window.openFaoliyatModal = function() {
        const allActivities = [];

        // Xodimlar
        const xodimlar = JSON.parse(localStorage.getItem('alijanova_xodimlar')) || [];
        xodimlar.forEach(x => {
            allActivities.push({
                time: x.created || x.date || 'Noma\'lum',
                type: 'success',
                title: 'Yangi xodim',
                desc: x.name + ' - ' + x.position,
                source: 'Xodimlar'
            });
        });

        // Arizalar
        const arizalar = JSON.parse(localStorage.getItem('alijanova_arizalar')) || [];
        arizalar.forEach(a => {
            allActivities.push({
                time: a.date || 'Noma\'lum',
                type: 'info',
                title: 'Yangi ariza',
                desc: a.client + ' - ' + a.title,
                source: 'Arizalar'
            });
        });

        // To'lovlar
        const tolovlar = JSON.parse(localStorage.getItem('alijanova_tolovlar')) || [];
        tolovlar.forEach(t => {
            allActivities.push({
                time: t.date || 'Noma\'lum',
                type: 'success',
                title: 'Yangi to\'lov',
                desc: t.client + ' - ' + t.amount,
                source: 'To\'lovlar'
            });
        });

        // Bildirishnomalar
        bildirishnomalarData.forEach(b => {
            allActivities.push({
                time: b.time || 'Noma\'lum',
                type: b.type === 'success' ? 'success' : b.type === 'warning' ? 'warning' : 'info',
                title: b.title,
                desc: b.text,
                source: 'Bildirishnomalar'
            });
        });

        // Xabarlar
        xabarlarData.conversations.forEach(c => {
            allActivities.push({
                time: c.lastTime || 'Noma\'lum',
                type: 'info',
                title: 'Xabar',
                desc: c.name + ': ' + c.lastMessage,
                source: 'Xabarlar'
            });
        });

        // Guvohnomalar
        const guvohnomalar = JSON.parse(localStorage.getItem('alijanova_guvohnomalar')) || [];
        guvohnomalar.forEach(g => {
            allActivities.push({
                time: g.date || 'Noma\'lum',
                type: 'success',
                title: 'Yangi guvohnoma',
                desc: g.client,
                source: 'Guvohnomalar'
            });
        });

        // Sort by time (newest first)
        allActivities.sort((a, b) => {
            const timeA = a.time === 'Shu daqiqa' ? '00:00' : a.time;
            const timeB = b.time === 'Shu daqiqa' ? '00:00' : b.time;
            return timeB.localeCompare(timeA);
        });

        const container = document.getElementById('faoliyatList');

        if (allActivities.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 40px;">Hali faoliyatlar yoq</p>';
        } else {
            const typeColors = {
                success: { dot: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
                info: { dot: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
                warning: { dot: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
                danger: { dot: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' }
            };

            container.innerHTML = allActivities.map(a => {
                const colors = typeColors[a.type] || typeColors.info;
                return '<div style="display: flex; align-items: flex-start; gap: 16px; padding: 16px; background: white; border-radius: 10px; margin-bottom: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);"><div style="text-align: center; min-width: 60px;"><div style="font-size: 12px; color: var(--gray);">' + a.source + '</div><div style="font-size: 11px; font-weight: 600; color: var(--dark); margin-top: 4px;">' + a.time + '</div></div><div style="width: 10px; height: 10px; border-radius: 50%; background: ' + colors.dot + '; flex-shrink: 0; margin-top: 6px;"></div><div style="flex: 1;"><h4 style="margin: 0 0 4px; font-size: 14px; color: var(--dark);">' + escapeHtml(a.title) + '</h4><p style="margin: 0; font-size: 13px; color: var(--gray);">' + escapeHtml(a.desc) + '</p></div></div>';
            }).join('');
        }

        openModal('faoliyatModal');
    };

    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('open');
            document.body.style.overflow = '';
            
            if (modalId === 'addEmployeeModal') {
                const form = document.getElementById('addEmployeeForm');
                if (form) form.reset();
                document.getElementById('empSalary').value = '';
                document.getElementById('empStatus').value = 'offline';
                editingRow = null;
                const header = modal.querySelector('.modal-header h3');
                header.innerHTML = '<i class="fas fa-user-plus" style="color: var(--primary); margin-right: 8px;"></i> Yangi xodim qo\'shish';
            }

            if (modalId === 'addJobModal') {
                const form = document.getElementById('addJobForm');
                if (form) form.reset();
                document.getElementById('newJobAmount').value = '';
                uploadedFiles = [];
                const uploadedList = document.getElementById('uploadedFilesList');
                if (uploadedList) uploadedList.innerHTML = '';
            }

            if (modalId === 'editJobModal') {
                editUploadedFiles = [];
                const editList = document.getElementById('editUploadedFilesList');
                if (editList) editList.innerHTML = '';
            }

            if (modalId === 'addCourtModal') {
                const form = document.getElementById('addCourtForm');
                if (form) form.reset();
            }

            if (modalId === 'addContractModal') {
                const form = document.getElementById('addContractForm');
                if (form) form.reset();
                contractFile = null;
                document.getElementById('contractUploadedFiles').innerHTML = '';
            }

            if (modalId === 'eventModal') {
                document.getElementById('eventId').value = '';
                document.getElementById('eventTitle').value = '';
                document.getElementById('eventDate').value = '';
                document.getElementById('eventTime').value = '09:00';
                document.getElementById('eventType').value = 'meeting';
                document.getElementById('eventClient').value = '';
                document.getElementById('eventDesc').value = '';
            }
        }
    };

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    });

    // Salary input formatting
    const salaryInput = document.getElementById('empSalary');
    if (salaryInput) {
        salaryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
        
        salaryInput.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Tab' || e.key === 'Enter') {
                return;
            }
            if (!/^\d$/.test(e.key)) {
                e.preventDefault();
            }
        });
    }

    // Employee Functions
    let editingRow = null;

    window.formatSalary = function(value) {
        const num = value.replace(/\s/g, '');
        if (!num) return '';
        return parseInt(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    };

    window.submitEmployee = function() {
        const form = document.getElementById('addEmployeeForm');
        const name = document.getElementById('empName').value.trim();
        const email = document.getElementById('empEmail').value.trim();
        const phone = document.getElementById('empPhone').value.trim();
        const position = document.getElementById('empPosition').value;
        const department = document.getElementById('empDepartment').value;
        const address = document.getElementById('empAddress').value.trim();
        const salaryInput = document.getElementById('empSalary');
        const salary = salaryInput.value;
        const status = document.getElementById('empStatus').value;

        if (!name || !email || !phone || !position || !department) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }

        const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        const tbody = document.getElementById('employeeTableBody');
        const formattedSalary = salary ? formatSalary(salary) + ' so\'m' : '-';
        const statusLabel = status.charAt(0).toUpperCase() + status.slice(1);
        
        if (editingRow) {
            const userCell = editingRow.querySelector('.user-details');
            userCell.innerHTML = `
                <span class="name">${name}</span>
                <span class="email">${email}</span>
            `;
            editingRow.querySelector('.avatar').textContent = initials;
            editingRow.cells[2].textContent = position;
            editingRow.cells[3].textContent = department;
            editingRow.cells[4].textContent = phone;
            editingRow.cells[5].textContent = formattedSalary;
            editingRow.cells[6].innerHTML = `<span class="status-badge ${status}">${statusLabel}</span>`;
            editingRow = null;
        } else {
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td><input type="checkbox" class="checkbox"></td>
                <td>
                    <div class="user-cell">
                        <div class="avatar">${initials}</div>
                        <div class="user-details">
                            <span class="name">${name}</span>
                            <span class="email">${email}</span>
                        </div>
                    </div>
                </td>
                <td>${position}</td>
                <td>${department}</td>
                <td>${phone}</td>
                <td>${formattedSalary}</td>
                <td><span class="status-badge ${status}">${statusLabel}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn" title="Ko'rish"><i class="fas fa-eye"></i></button>
                        <button class="action-btn" title="Tahrirlash" onclick="editEmployee(this)"><i class="fas fa-edit"></i></button>
                        <button class="action-btn" title="O'chirish" onclick="deleteEmployee(this)"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            `;
            tbody.appendChild(newRow);
            addNotification('info', 'Yangi xodim qoshildi', name + ' - ' + position + ' lavozimida', '#section-xodimlar');
        }
        
        updateEmployeeStats();
        closeModal('addEmployeeModal');
        form.reset();
        document.getElementById('empSalary').value = '';
        document.getElementById('empStatus').value = 'offline';
    };

    window.editEmployee = function(btn) {
        const row = btn.closest('tr');
        const cells = row.cells;
        const userDetails = row.querySelector('.user-details');
        const statusBadge = cells[6].querySelector('.status-badge');
        
        document.getElementById('empName').value = userDetails.querySelector('.name').textContent;
        document.getElementById('empEmail').value = userDetails.querySelector('.email').textContent;
        document.getElementById('empPhone').value = cells[4].textContent;
        document.getElementById('empPosition').value = cells[2].textContent;
        document.getElementById('empDepartment').value = cells[3].textContent;
        
        const salaryText = cells[5].textContent.replace(/[^\d]/g, '');
        if (salaryText) {
            document.getElementById('empSalary').value = parseInt(salaryText).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        }
        
        if (statusBadge) {
            const statusClass = Array.from(statusBadge.classList).find(c => c !== 'status-badge');
            document.getElementById('empStatus').value = statusClass || 'offline';
        }
        
        editingRow = row;
        
        const modal = document.getElementById('addEmployeeModal');
        const header = modal.querySelector('.modal-header h3');
        header.innerHTML = '<i class="fas fa-edit" style="color: var(--primary); margin-right: 8px;"></i> Xodimni tahrirlash';
        
        openModal('addEmployeeModal');
    };

    window.deleteEmployee = function(btn) {
        if (confirm('Xodimni o\'chirishni tasdiqlaysizmi?')) {
            const row = btn.closest('tr');
            row.remove();
            updateEmployeeStats();
        }
    };

    function updateEmployeeStats() {
        const tbody = document.getElementById('employeeTableBody');
        if (!tbody) return;
        
        const rows = tbody.querySelectorAll('tr');
        const statCards = document.querySelectorAll('#section-xodimlar .page-stat-card .value');
        
        if (statCards[0]) {
            statCards[0].textContent = rows.length;
        }
        
        const onlineCount = tbody.querySelectorAll('.status-badge.online').length;
        const awayCount = tbody.querySelectorAll('.status-badge.away').length;
        const offlineCount = tbody.querySelectorAll('.status-badge.offline').length;
        
        if (statCards[1]) statCards[1].textContent = onlineCount;
        if (statCards[2]) statCards[2].textContent = awayCount;
        if (statCards[3]) statCards[3].textContent = offlineCount;
        
        const sidebarBadge = document.querySelector('.menu-item[data-page="xodimlar"] .menu-badge');
        if (sidebarBadge) {
            sidebarBadge.textContent = rows.length;
        }
    }

    // Job Details Modal
    window.openJobDetails = function(card) {
        const jobId = card.dataset.jobId;
        const jobTitle = card.dataset.jobTitle;
        const jobClient = card.dataset.jobClient;
        const jobStatus = card.dataset.jobStatus;
        const jobPriority = card.dataset.jobPriority;
        const jobAssignee = card.dataset.jobAssignee;
        const jobDate = card.dataset.jobDate;
        const jobDesc = card.dataset.jobDesc;
        const jobType = card.dataset.jobType;
        const jobAmount = card.dataset.jobAmount;
        const jobFiles = card.dataset.jobFiles || '';
        
        const formattedDate = jobDate ? new Date(jobDate).toLocaleDateString('uz-UZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : '-';
        
        const statusClass = jobStatus === 'Tugallangan' ? 'success' : 
                           jobStatus === 'Jarayonda' ? 'progress' : 
                           jobStatus === 'Tekshiruvda' ? 'review' : 'new';
        
        const priorityClass = jobPriority === 'Yuqori' ? 'high' : 'medium';
        
        let filesHtml = '';
        if (jobFiles) {
            const filesList = jobFiles.split(', ');
            filesHtml = `
                <div class="job-files-section">
                    <label><i class="fas fa-paperclip"></i> Hujjatlar</label>
                    <div class="job-files-list">
                        ${filesList.map(file => {
                            const ext = file.split('.').pop().toLowerCase();
                            let iconClass = 'fa fa-file';
                            if (ext === 'pdf') iconClass = 'fas fa-file-pdf';
                            else if (['doc', 'docx'].includes(ext)) iconClass = 'fas fa-file-word';
                            else if (['jpg', 'jpeg', 'png'].includes(ext)) iconClass = 'fas fa-file-image';
                            return `<div class="job-file-item"><i class="${iconClass}"></i><span>${file}</span></div>`;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        
        const detailsHtml = `
            <div class="job-details">
                <div class="job-details-header">
                    <div class="job-title-section">
                        <span class="job-id-badge">${jobId}</span>
                        <h2>${jobTitle}</h2>
                    </div>
                    <div class="job-badges">
                        <span class="card-priority ${priorityClass}">${jobPriority} muhimlik</span>
                        <span class="kanban-dot ${statusClass}"></span>
                        <span class="job-status-text">${jobStatus}</span>
                    </div>
                </div>
                
                <div class="job-info-grid">
                    <div class="job-info-item">
                        <label><i class="fas fa-user"></i> Mijoz</label>
                        <span>${jobClient}</span>
                    </div>
                    <div class="job-info-item">
                        <label><i class="fas fa-user-tie"></i> Mas'ul xodim</label>
                        <span>${jobAssignee || '-'}</span>
                    </div>
                    <div class="job-info-item">
                        <label><i class="fas fa-calendar"></i> Sana</label>
                        <span>${formattedDate}</span>
                    </div>
                    <div class="job-info-item">
                        <label><i class="fas fa-tag"></i> Turi</label>
                        <span>${jobType}</span>
                    </div>
                    <div class="job-info-item">
                        <label><i class="fas fa-dollar-sign"></i> Summa</label>
                        <span class="salary-text">${jobAmount}</span>
                    </div>
                </div>
                
                ${filesHtml}
                
                <div class="job-description">
                    <label><i class="fas fa-align-left"></i> Tavsif</label>
                    <p>${jobDesc || 'Tavsif kiritilmagan'}</p>
                </div>
            </div>
        `;
        
        document.getElementById('jobDetailsBody').innerHTML = detailsHtml;
        document.getElementById('jobActionBtn').onclick = function() {
            openEditJobModal(card);
        };
        openModal('jobDetailsModal');
    };

    // Edit Job Modal
    let currentEditCard = null;

    window.openEditJobModal = function(card) {
        currentEditCard = card;
        
        document.getElementById('editJobId').value = card.dataset.jobId;
        document.getElementById('editJobTitle').value = card.dataset.jobTitle;
        document.getElementById('editJobClient').value = card.dataset.jobClient;
        document.getElementById('editJobType').value = card.dataset.jobType;
        document.getElementById('editJobPriority').value = card.dataset.jobPriority;
        document.getElementById('editJobStatus').value = card.dataset.jobStatus;
        document.getElementById('editJobAssignee').value = card.dataset.jobAssignee;
        document.getElementById('editJobDate').value = card.dataset.jobDate;
        document.getElementById('editJobDesc').value = card.dataset.jobDesc;
        
        const amountText = card.dataset.jobAmount.replace(/[^\d]/g, '');
        if (amountText) {
            document.getElementById('editJobAmount').value = parseInt(amountText).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        }
        
        editUploadedFiles = [];
        const editList = document.getElementById('editUploadedFilesList');
        if (editList) editList.innerHTML = '';
        
        closeModal('jobDetailsModal');
        openModal('editJobModal');
    };

    window.openCourtDetails = function(row) {
        currentCourtRow = row;
        
        const caseId = row.dataset.caseId;
        const caseTitle = row.dataset.caseTitle;
        const caseType = row.dataset.caseType;
        const caseClient = row.dataset.caseClient;
        const caseNumber = row.dataset.caseNumber;
        const caseCourt = row.dataset.caseCourt;
        const caseAddress = row.dataset.caseAddress;
        const caseJudge = row.dataset.caseJudge;
        const caseAssignee = row.dataset.caseAssignee;
        const caseDate = row.dataset.caseDate;
        const caseTime = row.dataset.caseTime;
        const caseStatus = row.dataset.caseStatus;
        const caseDesc = row.dataset.caseDesc;
        const caseAmount = row.dataset.caseAmount;
        const caseDocuments = row.dataset.caseDocuments || '';
        
        const formattedDate = caseDate ? new Date(caseDate).toLocaleDateString('uz-UZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : '-';
        
        const statusClass = caseStatus === 'Yakunlangan' ? 'success' : 
                           caseStatus === 'Jarayonda' ? 'warning' : 
                           caseStatus === 'Rad etilgan' ? 'danger' : 'info';
        
        let documentsHtml = '';
        if (caseDocuments) {
            const docsList = caseDocuments.split(', ');
            documentsHtml = `
                <div class="court-documents">
                    ${docsList.map(doc => {
                        const ext = doc.split('.').pop().toLowerCase();
                        let iconClass = 'fas fa-file-alt';
                        if (ext === 'pdf') iconClass = 'fas fa-file-pdf';
                        else if (['doc', 'docx'].includes(ext)) iconClass = 'fas fa-file-word';
                        return `
                            <div class="court-doc-item">
                                <div class="court-doc-icon"><i class="${iconClass}"></i></div>
                                <div class="court-doc-info">
                                    <div class="court-doc-name">${doc}</div>
                                    <div class="court-doc-size">PDF hujjat</div>
                                </div>
                                <button class="court-doc-download" title="Yuklab olish">
                                    <i class="fas fa-download"></i>
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }
        
        const detailsHtml = `
            <div class="court-details">
                <div class="court-details-header">
                    <div class="court-header-left">
                        <span class="court-case-number">
                            <i class="fas fa-gavel"></i>
                            #${caseId}
                        </span>
                        <h2 class="court-case-title">${caseTitle}</h2>
                    </div>
                    <div class="court-header-right">
                        <span class="court-status-badge ${statusClass}">${caseStatus}</span>
                    </div>
                </div>
                
                <div class="court-time-info">
                    <div class="court-time-item">
                        <span class="court-time-label">Sana</span>
                        <span class="court-time-value">
                            <i class="far fa-calendar"></i>
                            ${formattedDate}
                        </span>
                    </div>
                    <div class="court-time-separator"></div>
                    <div class="court-time-item">
                        <span class="court-time-label">Vaqt</span>
                        <span class="court-time-value">
                            <i class="far fa-clock"></i>
                            ${caseTime}
                        </span>
                    </div>
                </div>
                
                <div class="court-info-grid">
                    <div class="court-info-card">
                        <div class="court-info-label">
                            <i class="fas fa-file-signature"></i>
                            <span>Ish raqami</span>
                        </div>
                        <div class="court-info-value">${caseNumber}</div>
                    </div>
                    <div class="court-info-card">
                        <div class="court-info-label">
                            <i class="fas fa-tag"></i>
                            <span>Tur</span>
                        </div>
                        <div class="court-info-value">${caseType}</div>
                    </div>
                    <div class="court-info-card">
                        <div class="court-info-label">
                            <i class="fas fa-user"></i>
                            <span>Mijoz</span>
                        </div>
                        <div class="court-info-value">${caseClient}</div>
                    </div>
                    <div class="court-info-card">
                        <div class="court-info-label">
                            <i class="fas fa-dollar-sign"></i>
                            <span>Summa</span>
                        </div>
                        <div class="court-info-value highlight">${caseAmount}</div>
                    </div>
                </div>
                
                <div class="court-section">
                    <div class="court-section-label">
                        <i class="fas fa-building"></i>
                        <span>Sud ma'lumotlari</span>
                    </div>
                    <div class="court-info-grid">
                        <div class="court-info-card">
                            <div class="court-info-label">
                                <i class="fas fa-landmark"></i>
                                <span>Nomi</span>
                            </div>
                            <div class="court-info-value">${caseCourt}</div>
                        </div>
                        <div class="court-info-card">
                            <div class="court-info-label">
                                <i class="fas fa-user-tie"></i>
                                <span>Sudya</span>
                            </div>
                            <div class="court-info-value">${caseJudge}</div>
                        </div>
                        <div class="court-info-card" style="grid-column: 1 / -1;">
                            <div class="court-info-label">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>Manzil</span>
                            </div>
                            <div class="court-info-value">${caseAddress}</div>
                        </div>
                    </div>
                </div>
                
                <div class="court-section">
                    <div class="court-section-label">
                        <i class="fas fa-user-tie"></i>
                        <span>Mas'ul advokat</span>
                    </div>
                    <div class="court-info-card" style="flex-direction: row; align-items: center; gap: 16px;">
                        <div class="avatar" style="width: 50px; height: 50px; font-size: 18px; background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); color: var(--dark);">${caseAssignee.split(' ').map(n => n[0]).join('')}</div>
                        <div>
                            <div class="court-info-value">${caseAssignee}</div>
                            <div class="court-info-label" style="margin-top: 4px;">
                                <span>Advokat</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="court-section">
                    <div class="court-section-label">
                        <i class="fas fa-align-left"></i>
                        <span>Ma'lumot</span>
                    </div>
                    <div class="court-desc-text">${caseDesc}</div>
                </div>
                
                <div class="court-section">
                    <div class="court-section-label">
                        <i class="fas fa-paperclip"></i>
                        <span>Hujjatlar (${caseDocuments ? caseDocuments.split(', ').length : 0})</span>
                    </div>
                    ${documentsHtml || '<p style="color: var(--gray); font-size: 13px;">Hujjatlar mavjud emas</p>'}
                </div>
            </div>
        `;
        
        document.getElementById('courtDetailsBody').innerHTML = detailsHtml;
        openModal('courtDetailsModal');
    };

    let currentCourtRow = null;

    window.openEditCourtModal = function() {
        if (!currentCourtRow) return;
        
        closeModal('courtDetailsModal');
        
        document.getElementById('editCourtId').value = currentCourtRow.dataset.caseId;
        document.getElementById('editCourtTitle').value = currentCourtRow.dataset.caseTitle;
        document.getElementById('editCourtType').value = currentCourtRow.dataset.caseType;
        document.getElementById('editCourtStatus').value = currentCourtRow.dataset.caseStatus;
        document.getElementById('editCourtClient').value = currentCourtRow.dataset.caseClient;
        document.getElementById('editCourtNumber').value = currentCourtRow.dataset.caseNumber;
        document.getElementById('editCourtAmount').value = currentCourtRow.dataset.caseAmount;
        document.getElementById('editCourtName').value = currentCourtRow.dataset.caseCourt;
        document.getElementById('editCourtJudge').value = currentCourtRow.dataset.caseJudge;
        document.getElementById('editCourtAddress').value = currentCourtRow.dataset.caseAddress;
        document.getElementById('editCourtDate').value = currentCourtRow.dataset.caseDate;
        document.getElementById('editCourtTime').value = currentCourtRow.dataset.caseTime;
        document.getElementById('editCourtAssignee').value = currentCourtRow.dataset.caseAssignee;
        document.getElementById('editCourtDesc').value = currentCourtRow.dataset.caseDesc;
        
        openModal('editCourtModal');
    };

    window.saveCourtEdit = function() {
        if (!currentCourtRow) return;
        
        const title = document.getElementById('editCourtTitle').value.trim();
        const client = document.getElementById('editCourtClient').value.trim();
        const caseType = document.getElementById('editCourtType').value;
        const status = document.getElementById('editCourtStatus').value;
        const caseNumber = document.getElementById('editCourtNumber').value.trim();
        const amount = document.getElementById('editCourtAmount').value.trim();
        const courtName = document.getElementById('editCourtName').value.trim();
        const judge = document.getElementById('editCourtJudge').value.trim();
        const address = document.getElementById('editCourtAddress').value.trim();
        const date = document.getElementById('editCourtDate').value;
        const time = document.getElementById('editCourtTime').value;
        const assignee = document.getElementById('editCourtAssignee').value;
        const desc = document.getElementById('editCourtDesc').value.trim();
        
        if (!title || !client || !caseType) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }
        
        currentCourtRow.dataset.caseTitle = title;
        currentCourtRow.dataset.caseType = caseType;
        currentCourtRow.dataset.caseStatus = status;
        currentCourtRow.dataset.caseClient = client;
        currentCourtRow.dataset.caseNumber = caseNumber;
        currentCourtRow.dataset.caseAmount = amount;
        currentCourtRow.dataset.caseCourt = courtName;
        currentCourtRow.dataset.caseJudge = judge;
        currentCourtRow.dataset.caseAddress = address;
        currentCourtRow.dataset.caseDate = date;
        currentCourtRow.dataset.caseTime = time;
        currentCourtRow.dataset.caseAssignee = assignee;
        currentCourtRow.dataset.caseDesc = desc;
        
        const cells = currentCourtRow.cells;
        
        cells[0].innerHTML = `<span class="case-number">#${currentCourtRow.dataset.caseId}</span><br><span class="case-title">${title}</span>`;
        cells[1].textContent = caseType;
        cells[2].textContent = client;
        
        const courtShortName = courtName.split(' ').slice(0, 2).join(' ');
        cells[3].textContent = courtShortName || '...';
        
        const assigneeInitials = assignee.split(' ').map(n => n[0]).join('').substring(0, 2);
        cells[4].innerHTML = `<div class="assignee-cell"><div class="avatar sm">${assigneeInitials}</div><span>${assignee.split(' ')[0]}.</span></div>`;
        
        if (date) {
            const dateObj = new Date(date);
            const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
            cells[5].textContent = dateObj.getDate() + ' ' + months[dateObj.getMonth()] + ' ' + dateObj.getFullYear();
        }
        
        const statusClass = status === 'Yakunlangan' ? 'success' :
                           status === 'Jarayonda' ? 'warning' :
                           status === 'Rad etilgan' ? 'danger' : 'info';
        cells[6].innerHTML = `<span class="status-badge ${statusClass}">${status}</span>`;

        closeModal('editCourtModal');
    };

    // Submit New Court Case
    let courtCounter = 3;

    window.submitNewCourt = function() {
        const title = document.getElementById('newCourtTitle').value.trim();
        const client = document.getElementById('newCourtClient').value.trim();
        const caseType = document.getElementById('newCourtType').value;
        const status = document.getElementById('newCourtStatus').value;
        const caseNumber = document.getElementById('newCourtNumber').value.trim();
        const amount = document.getElementById('newCourtAmount').value.trim();
        const courtName = document.getElementById('newCourtName').value.trim();
        const judge = document.getElementById('newCourtJudge').value.trim();
        const address = document.getElementById('newCourtAddress').value.trim();
        const date = document.getElementById('newCourtDate').value;
        const time = document.getElementById('newCourtTime').value;
        const assignee = document.getElementById('newCourtAssignee').value;
        const desc = document.getElementById('newCourtDesc').value.trim();

        if (!title || !client || !caseType) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }

        courtCounter++;
        const caseId = 'SUD-2026-' + String(courtCounter).padStart(3, '0');

        const formattedDate = date ? new Date(date).toLocaleDateString('uz-UZ') : '';
        const dateParts = formattedDate.split('.');
        let displayDate = '';
        if (dateParts.length === 3) {
            const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
            displayDate = dateParts[0] + ' ' + months[parseInt(dateParts[1]) - 1] + ' ' + dateParts[2];
        }

        const courtShortName = courtName.split(' ').slice(0, 2).join(' ');
        const assigneeInitials = assignee ? assignee.split(' ').map(n => n[0]).join('').substring(0, 2) : '?';
        const assigneeShort = assignee ? assignee.split(' ')[0] + '.' : '...';

        const statusClass = status === 'Yakunlangan' ? 'success' :
                           status === 'Jarayonda' ? 'warning' :
                           status === 'Rad etilgan' ? 'danger' : 'info';

        const tbody = document.getElementById('courtTableBody');
        const newRow = document.createElement('tr');
        newRow.className = 'court-row';
        newRow.setAttribute('onclick', 'openCourtDetails(this)');
        newRow.setAttribute('data-case-id', caseId);
        newRow.setAttribute('data-case-title', title);
        newRow.setAttribute('data-case-type', caseType);
        newRow.setAttribute('data-case-client', client);
        newRow.setAttribute('data-case-number', caseNumber);
        newRow.setAttribute('data-case-court', courtName);
        newRow.setAttribute('data-case-address', address);
        newRow.setAttribute('data-case-judge', judge);
        newRow.setAttribute('data-case-assignee', assignee);
        newRow.setAttribute('data-case-date', date);
        newRow.setAttribute('data-case-time', time);
        newRow.setAttribute('data-case-status', status);
        newRow.setAttribute('data-case-desc', desc);
        newRow.setAttribute('data-case-amount', amount || '0 so\'m');
        newRow.setAttribute('data-case-documents', '');

        newRow.innerHTML = `
            <td><span class="case-number">#${caseId}</span><br><span class="case-title">${title}</span></td>
            <td>${caseType}</td>
            <td>${client}</td>
            <td>${courtShortName || '...'}</td>
            <td><div class="assignee-cell"><div class="avatar sm">${assigneeInitials}</div><span>${assigneeShort}</span></div></td>
            <td>${displayDate}</td>
            <td><span class="status-badge ${statusClass}">${status}</span></td>
            <td><div class="action-buttons"><button class="action-btn" title="Batafsil" onclick="event.stopPropagation(); openCourtDetails(this.closest('tr'))"><i class="fas fa-eye"></i></button><button class="action-btn" title="Tahrirlash" onclick="event.stopPropagation(); openCourtDetails(this.closest('tr')); setTimeout(openEditCourtModal, 100);"><i class="fas fa-edit"></i></button></div></td>
        `;

        tbody.appendChild(newRow);

        // Update counts
        const totalCount = document.getElementById('totalCourtCount');
        const headerCount = document.getElementById('courtTotalCount');
        const statCards = document.querySelectorAll('#section-sudlar .page-stat-card .value');
        const rows = tbody.querySelectorAll('tr');

        if (totalCount) totalCount.textContent = rows.length;
        if (headerCount) headerCount.textContent = rows.length;
        if (statCards[0]) statCards[0].textContent = rows.length;

        closeModal('addCourtModal');

        document.getElementById('addCourtForm').reset();
    };

    // Contract Functions
    let currentContractRow = null;
    let contractFile = null;

    window.openContractDetails = function(row) {
        document.querySelectorAll('.contract-row').forEach(r => r.classList.remove('active'));
        row.classList.add('active');
        
        currentContractRow = row;
        
        const contractId = row.dataset.contractId;
        const contractTitle = row.dataset.contractTitle;
        const contractType = row.dataset.contractType;
        const contractClient = row.dataset.contractClient;
        const contractAmount = row.dataset.contractAmount;
        const contractStatus = row.dataset.contractStatus;
        const contractStart = row.dataset.contractStart;
        const contractEnd = row.dataset.contractEnd;
        const contractDesc = row.dataset.contractDesc;
        const contractFile = row.dataset.contractFile || '';
        
        const startDate = contractStart ? new Date(contractStart).toLocaleDateString('uz-UZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : '-';
        
        const endDate = contractEnd ? new Date(contractEnd).toLocaleDateString('uz-UZ', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }) : '-';
        
        const statusClass = contractStatus === 'Faol' ? 'success' : 
                           contractStatus === 'Tasdiqlashda' ? 'info' : 
                           contractStatus === 'Muddati yakunlangan' ? 'danger' : 'warning';
        
        const fileExt = contractFile.split('.').pop().toLowerCase();
        let fileIcon = 'fa fa-file-alt';
        if (fileExt === 'pdf') fileIcon = 'fas fa-file-pdf';
        else if (['doc', 'docx'].includes(fileExt)) fileIcon = 'fas fa-file-word';
        
        const fileTypeText = fileExt === 'pdf' ? 'PDF hujjat' : fileExt === 'doc' || fileExt === 'docx' ? 'Word hujjat' : 'Fayl';
        
        const previewHtml = `
            <div class="contract-preview-content">
                <div class="contract-preview-header">
                    <span class="contract-id"><i class="fas fa-file-contract"></i> #${contractId}</span>
                    <h2>${contractTitle}</h2>
                    <span class="contract-status ${statusClass}">${contractStatus}</span>
                </div>
                
                <div class="contract-preview-info">
                    <div class="info-item">
                        <label><i class="fas fa-tag"></i> Tur</label>
                        <span>${contractType}</span>
                    </div>
                    <div class="info-item">
                        <label><i class="fas fa-user"></i> Mijoz</label>
                        <span>${contractClient}</span>
                    </div>
                    <div class="info-item amount">
                        <label><i class="fas fa-dollar-sign"></i> Summa</label>
                        <span>${contractAmount}</span>
                    </div>
                </div>
                
                <div class="contract-preview-dates">
                    <div class="date-item">
                        <label>Boshlanish</label>
                        <span><i class="fas fa-play-circle"></i> ${startDate}</span>
                    </div>
                    <div class="date-item">
                        <label>Tugash</label>
                        <span><i class="fas fa-stop-circle"></i> ${endDate}</span>
                    </div>
                </div>
                
                <div class="contract-preview-desc">
                    <label><i class="fas fa-align-left"></i> Tavsif</label>
                    <p>${contractDesc || 'Tavsif kiritilmagan'}</p>
                </div>
                
                ${contractFile ? `
                <div class="contract-preview-file">
                    <div class="file-icon"><i class="${fileIcon}"></i></div>
                    <div class="file-info">
                        <div class="file-name">${contractFile}</div>
                        <div class="file-type">${fileTypeText}</div>
                    </div>
                    <div class="file-actions">
                        <button class="file-btn view" title="Ko'rish"><i class="fas fa-eye"></i></button>
                        <button class="file-btn download" title="Yuklab olish"><i class="fas fa-download"></i></button>
                    </div>
                </div>
                ` : ''}
                
                <div class="contract-preview-actions">
                    <button class="btn btn-outline" onclick="openEditContractModal()" style="flex: 1;">
                        <i class="fas fa-edit"></i> Tahrirlash
                    </button>
                    <button class="btn btn-primary" style="flex: 1; background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
                        <i class="fas fa-download"></i> Yuklab olish
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('contractPreview').innerHTML = previewHtml;
    };

    window.openEditContractModal = function() {
        if (!currentContractRow) return;
        
        closeModal('courtDetailsModal');
        
        document.getElementById('editContractId').value = currentContractRow.dataset.contractId;
        document.getElementById('editContractTitle').value = currentContractRow.dataset.contractTitle;
        document.getElementById('editContractType').value = currentContractRow.dataset.contractType;
        document.getElementById('editContractStatus').value = currentContractRow.dataset.contractStatus;
        document.getElementById('editContractClient').value = currentContractRow.dataset.contractClient;
        document.getElementById('editContractAmount').value = currentContractRow.dataset.contractAmount;
        document.getElementById('editContractStart').value = currentContractRow.dataset.contractStart;
        document.getElementById('editContractEnd').value = currentContractRow.dataset.contractEnd;
        document.getElementById('editContractDesc').value = currentContractRow.dataset.contractDesc;
        
        openModal('editContractModal');
    };

    window.saveContractEdit = function() {
        if (!currentContractRow) return;
        
        const title = document.getElementById('editContractTitle').value.trim();
        const client = document.getElementById('editContractClient').value.trim();
        const contractType = document.getElementById('editContractType').value;
        const status = document.getElementById('editContractStatus').value;
        const amount = document.getElementById('editContractAmount').value.trim();
        const startDate = document.getElementById('editContractStart').value;
        const endDate = document.getElementById('editContractEnd').value;
        const desc = document.getElementById('editContractDesc').value.trim();
        
        if (!title || !client || !contractType) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }
        
        currentContractRow.dataset.contractTitle = title;
        currentContractRow.dataset.contractType = contractType;
        currentContractRow.dataset.contractStatus = status;
        currentContractRow.dataset.contractClient = client;
        currentContractRow.dataset.contractAmount = amount || '-';
        currentContractRow.dataset.contractStart = startDate;
        currentContractRow.dataset.contractEnd = endDate;
        currentContractRow.dataset.contractDesc = desc;
        
        const cells = currentContractRow.cells;
        
        cells[0].innerHTML = `<span class="case-number">#${currentContractRow.dataset.contractId}</span><br><span class="case-title">${title}</span>`;
        cells[1].textContent = contractType;
        cells[2].textContent = client;
        cells[3].textContent = amount || '-';
        
        const statusClass = status === 'Faol' ? 'success' : 
                           status === 'Tasdiqlashda' ? 'info' : 
                           status === 'Muddati yakunlangan' ? 'danger' : 'warning';
        cells[4].innerHTML = `<span class="status-badge ${statusClass}">${status}</span>`;
        
        closeModal('editContractModal');
        
        openContractDetails(currentContractRow);
        updateContractStats();
    };

    // Submit New Contract
    let contractCounter = 5;

    window.submitNewContract = function() {
        const title = document.getElementById('newContractTitle').value.trim();
        const client = document.getElementById('newContractClient').value.trim();
        const contractType = document.getElementById('newContractType').value;
        const status = document.getElementById('newContractStatus').value;
        const amount = document.getElementById('newContractAmount').value.trim();
        const startDate = document.getElementById('newContractStart').value;
        const endDate = document.getElementById('newContractEnd').value;
        const desc = document.getElementById('newContractDesc').value.trim();
        
        if (!title || !client || !contractType) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }

        contractCounter++;
        const contractId = 'SHT-2026-' + String(contractCounter).padStart(3, '0');
        
        const fileName = contractFile ? contractFile.name : '';
        
        const tbody = document.getElementById('contractTableBody');
        const newRow = document.createElement('tr');
        newRow.className = 'contract-row';
        newRow.setAttribute('onclick', 'openContractDetails(this)');
        newRow.setAttribute('data-contract-id', contractId);
        newRow.setAttribute('data-contract-title', title);
        newRow.setAttribute('data-contract-type', contractType);
        newRow.setAttribute('data-contract-client', client);
        newRow.setAttribute('data-contract-amount', amount || '-');
        newRow.setAttribute('data-contract-status', status);
        newRow.setAttribute('data-contract-start', startDate);
        newRow.setAttribute('data-contract-end', endDate);
        newRow.setAttribute('data-contract-desc', desc);
        newRow.setAttribute('data-contract-file', fileName);
        
        const statusClass = status === 'Faol' ? 'success' : 
                           status === 'Tasdiqlashda' ? 'info' : 
                           status === 'Muddati yakunlangan' ? 'danger' : 'warning';
        
        const clientShort = client.length > 15 ? client.substring(0, 15) + '.' : client;
        
        newRow.innerHTML = `
            <td><span class="case-number">#${contractId}</span><br><span class="case-title">${title}</span></td>
            <td>${contractType}</td>
            <td>${clientShort}</td>
            <td>${amount || '-'}</td>
            <td><span class="status-badge ${statusClass}">${status}</span></td>
            <td><div class="action-buttons"><button class="action-btn" title="Ko'rish" onclick="event.stopPropagation(); openContractDetails(this.closest('tr'))"><i class="fas fa-eye"></i></button><button class="action-btn" title="Tahrirlash" onclick="event.stopPropagation(); openContractDetails(this.closest('tr')); setTimeout(openEditContractModal, 100)"><i class="fas fa-edit"></i></button><button class="action-btn" title="Yuklab olish" onclick="event.stopPropagation()"><i class="fas fa-download"></i></button></div></td>
        `;
        
        tbody.appendChild(newRow);
        
        contractFile = null;
        document.getElementById('contractUploadedFiles').innerHTML = '';
        
        closeModal('addContractModal');
        
        document.getElementById('addContractForm').reset();
        
        openContractDetails(newRow);
        updateContractStats();
    };

    function updateContractStats() {
        const tbody = document.getElementById('contractTableBody');
        if (!tbody) return;
        
        const rows = tbody.querySelectorAll('tr');
        const totalCount = document.getElementById('contractTotalCount');
        const activeCount = document.getElementById('contractActiveCount');
        const pendingCount = document.getElementById('contractPendingCount');
        
        if (totalCount) totalCount.textContent = rows.length;
        
        let active = 0, pending = 0;
        rows.forEach(row => {
            const status = row.dataset.contractStatus;
            if (status === 'Faol') active++;
            if (status === 'Tasdiqlashda') pending++;
        });
        
        if (activeCount) activeCount.textContent = active;
        if (pendingCount) pendingCount.textContent = pending;
    }

    // Contract File Upload
    const contractFileUpload = document.getElementById('contractFileUpload');
    const contractFileInput = document.getElementById('newContractFile');
    
    if (contractFileUpload) {
        contractFileUpload.addEventListener('click', function() {
            contractFileInput.click();
        });
        
        contractFileUpload.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });
        
        contractFileUpload.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });
        
        contractFileUpload.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            if (e.dataTransfer.files.length > 0) {
                handleContractFile(e.dataTransfer.files[0]);
            }
        });
    }
    
    if (contractFileInput) {
        contractFileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                handleContractFile(this.files[0]);
            }
        });
    }
    
    function handleContractFile(file) {
        const maxSize = 10 * 1024 * 1024;
        
        if (file.size > maxSize) {
            alert(`${file.name} fayli 10MB dan katta!`);
            return;
        }
        
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!allowedTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
            alert('Faqat PDF, DOC, DOCX fayllarni yuklash mumkin!');
            return;
        }
        
        contractFile = file;
        
        const fileExt = file.name.split('.').pop().toLowerCase();
        let iconClass = 'fas fa-file-alt';
        if (fileExt === 'pdf') iconClass = 'fas fa-file-pdf';
        else if (['doc', 'docx'].includes(fileExt)) iconClass = 'fas fa-file-word';
        
        const sizeKB = Math.round(file.size / 1024);
        const sizeDisplay = sizeKB > 1024 ? (sizeKB / 1024).toFixed(1) + ' MB' : sizeKB + ' KB';
        
        document.getElementById('contractUploadedFiles').innerHTML = `
            <div class="uploaded-file-item">
                <div class="file-icon"><i class="${iconClass}"></i></div>
                <div class="file-info">
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${sizeDisplay}</div>
                </div>
                <button class="file-remove" onclick="removeContractFile()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    }
    
    window.removeContractFile = function() {
        contractFile = null;
        document.getElementById('contractUploadedFiles').innerHTML = '';
    };

    // Contract amount formatting
    const addContractAmount = document.getElementById('newContractAmount');
    if (addContractAmount) {
        addContractAmount.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
    }

    const editContractAmount = document.getElementById('editContractAmount');
    if (editContractAmount) {
        editContractAmount.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
    }

    window.saveJobEdit = function() {
        if (!currentEditCard) return;
        
        const title = document.getElementById('editJobTitle').value.trim();
        const client = document.getElementById('editJobClient').value.trim();
        const jobType = document.getElementById('editJobType').value;
        const priority = document.getElementById('editJobPriority').value;
        const status = document.getElementById('editJobStatus').value;
        const assignee = document.getElementById('editJobAssignee').value;
        const date = document.getElementById('editJobDate').value;
        const desc = document.getElementById('editJobDesc').value.trim();
        const amount = document.getElementById('editJobAmount').value;
        
        if (!title || !client || !jobType) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }
        
        currentEditCard.dataset.jobTitle = title;
        currentEditCard.dataset.jobClient = client;
        currentEditCard.dataset.jobType = jobType;
        currentEditCard.dataset.jobPriority = priority;
        currentEditCard.dataset.jobStatus = status;
        currentEditCard.dataset.jobAssignee = assignee;
        currentEditCard.dataset.jobDate = date;
        currentEditCard.dataset.jobDesc = desc;
        currentEditCard.dataset.jobAmount = amount ? amount + ' so\'m' : '-';
        currentEditCard.dataset.jobFiles = editUploadedFiles.map(f => f.name).join(', ');
        
        const cardId = currentEditCard.dataset.jobId;
        const headerEl = currentEditCard.querySelector('.card-header');
        const titleEl = currentEditCard.querySelector('h5');
        const clientEl = currentEditCard.querySelector('p');
        
        if (titleEl) titleEl.textContent = title;
        if (clientEl) clientEl.textContent = 'Mijoz: ' + client;
        
        if (headerEl) {
            if (status === 'Tugallangan') {
                headerEl.innerHTML = `
                    <span class="card-id">${cardId}</span>
                    <span class="card-status success">Tugallangan</span>
                `;
                currentEditCard.classList.add('completed');
            } else {
                headerEl.innerHTML = `
                    <span class="card-id">${cardId}</span>
                    <span class="card-priority ${priority}">${priority === 'high' ? 'Yuqori' : "O'rta"}</span>
                `;
                currentEditCard.classList.remove('completed');
            }
        }
        
        const dateEl = currentEditCard.querySelector('.card-date span');
        if (dateEl && date) {
            const dateObj = new Date(date);
            const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
            dateEl.textContent = dateObj.getDate() + ' ' + months[dateObj.getMonth()];
        }
        
        const assigneeEl = currentEditCard.querySelector('.avatar.sm');
        if (assigneeEl && assignee) {
            const initials = assignee.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            assigneeEl.textContent = initials;
        }
        
        const columns = document.querySelectorAll('#section-ishlar .kanban-column');
        let targetColumn = null;
        
        columns.forEach(column => {
            const headerTitle = column.querySelector('h4').textContent;
            if (headerTitle === status) {
                targetColumn = column.querySelector('.kanban-cards');
            }
        });
        
        if (targetColumn && !targetColumn.contains(currentEditCard)) {
            targetColumn.appendChild(currentEditCard);
        }
        
        const originalCard = currentEditCard;
        closeModal('editJobModal');
        editUploadedFiles = [];
        const editList = document.getElementById('editUploadedFilesList');
        if (editList) editList.innerHTML = '';
        currentEditCard = null;
        
        updateKanbanCount();
    };

    // Edit job amount formatting
    const editJobAmount = document.getElementById('editJobAmount');
    if (editJobAmount) {
        editJobAmount.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
    }

    // Edit court amount formatting
    const editCourtAmount = document.getElementById('editCourtAmount');
    if (editCourtAmount) {
        editCourtAmount.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
    }

    // Add job amount formatting
    const addJobAmount = document.getElementById('newJobAmount');
    if (addJobAmount) {
        addJobAmount.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
    }

    // Add court amount formatting
    const addCourtAmount = document.getElementById('newCourtAmount');
    if (addCourtAmount) {
        addCourtAmount.addEventListener('input', function(e) {
            let value = e.target.value.replace(/[^\d]/g, '');
            if (value) {
                value = parseInt(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                e.target.value = value;
            } else {
                e.target.value = '';
            }
        });
    }

    // Add New Job
    let jobCounter = 6;

    window.submitNewJob = function() {
        const title = document.getElementById('newJobTitle').value.trim();
        const client = document.getElementById('newJobClient').value.trim();
        const jobType = document.getElementById('newJobType').value;
        const priority = document.getElementById('newJobPriority').value;
        const assignee = document.getElementById('newJobAssignee').value;
        const date = document.getElementById('newJobDate').value;
        const desc = document.getElementById('newJobDesc').value.trim();
        const amount = document.getElementById('newJobAmount').value;

        if (!title || !client || !jobType) {
            alert('Iltimos, barcha majburiy maydonlarni to\'ldiring!');
            return;
        }

        jobCounter++;
        const jobId = 'ISH-' + String(jobCounter).padStart(3, '0');
        
        const formattedDate = date ? new Date(date).toLocaleDateString('uz-UZ') : '';
        const dateParts = formattedDate.split('.');
        const displayDate = dateParts.length === 3 ? dateParts[0] + ' ' + ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'][parseInt(dateParts[1]) - 1] : '';
        
        const initials = assignee ? assignee.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : '?';
        const formattedAmount = amount ? amount + ' so\'m' : '-';
        const fileNames = uploadedFiles.map(f => f.name).join(', ');

        const newCard = document.createElement('div');
        newCard.className = 'kanban-card';
        newCard.setAttribute('onclick', 'openJobDetails(this)');
        newCard.setAttribute('data-job-id', jobId);
        newCard.setAttribute('data-job-title', title);
        newCard.setAttribute('data-job-client', client);
        newCard.setAttribute('data-job-status', 'Yangi');
        newCard.setAttribute('data-job-priority', priority);
        newCard.setAttribute('data-job-assignee', assignee);
        newCard.setAttribute('data-job-date', date);
        newCard.setAttribute('data-job-desc', desc);
        newCard.setAttribute('data-job-type', jobType);
        newCard.setAttribute('data-job-amount', formattedAmount);
        newCard.setAttribute('data-job-files', fileNames);

        newCard.innerHTML = `
            <div class="card-header">
                <span class="card-id">#${jobId}</span>
                <span class="card-priority ${priority}">${priority === 'high' ? 'Yuqori' : "O'rta"}</span>
            </div>
            <h5>${title}</h5>
            <p>Mijoz: ${client}</p>
            <div class="card-footer">
                <div class="card-assignee"><div class="avatar sm">${initials}</div></div>
                <div class="card-date"><i class="far fa-calendar"></i> <span>${displayDate}</span></div>
            </div>
        `;

        const yangiColumn = document.querySelector('#section-ishlar .kanban-column:first-child .kanban-cards');
        if (yangiColumn) {
            yangiColumn.appendChild(newCard);
        }

        updateKanbanCount();
        closeModal('addJobModal');

        document.getElementById('addJobForm').reset();
        document.getElementById('newJobAmount').value = '';
        uploadedFiles = [];
        uploadedFilesList.innerHTML = '';
    };

    function updateKanbanCount() {
        const columns = document.querySelectorAll('#section-ishlar .kanban-column');
        const statusCounts = { 'Yangi': 0, 'Jarayonda': 0, 'Tugallangan': 0, 'Tekshiruvda': 0 };
        
        columns.forEach(column => {
            const cards = column.querySelectorAll('.kanban-card');
            const countEl = column.querySelector('.kanban-count');
            if (countEl) {
                countEl.textContent = cards.length;
            }
            
            const headerTitle = column.querySelector('h4').textContent;
            if (statusCounts.hasOwnProperty(headerTitle)) {
                statusCounts[headerTitle] = cards.length;
            }
        });
        
        Object.keys(statusCounts).forEach(status => {
            const countEl = document.getElementById('count-' + status);
            if (countEl) {
                countEl.textContent = statusCounts[status];
            }
        });
        
        const totalJobs = Object.values(statusCounts).reduce((a, b) => a + b, 0);
        const totalCountEl = document.getElementById('totalJobsCount');
        if (totalCountEl) {
            totalCountEl.textContent = totalJobs;
        }
    }
    
    updateKanbanCount();
    updateContractStats();

    // Initialize first contract as selected
    const firstContract = document.querySelector('.contract-row');
    if (firstContract) {
        openContractDetails(firstContract);
    }

    // File Upload Functionality
    const fileUploadArea = document.getElementById('jobFileUpload');
    const fileInput = document.getElementById('newJobFiles');
    const uploadedFilesList = document.getElementById('uploadedFilesList');
    let uploadedFiles = [];

    if (fileUploadArea) {
        fileUploadArea.addEventListener('click', function() {
            fileInput.click();
        });

        fileUploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        fileUploadArea.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });

        fileUploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            const files = e.dataTransfer.files;
            handleFiles(files);
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', function() {
            handleFiles(this.files);
        });
    }

    function handleFiles(files) {
        const maxSize = 10 * 1024 * 1024;
        
        for (let file of files) {
            if (file.size > maxSize) {
                alert(`${file.name} fayli 10MB dan katta!`);
                continue;
            }
            
            if (!uploadedFiles.find(f => f.name === file.name)) {
                uploadedFiles.push(file);
                addFileToList(file);
            }
        }
    }

    function addFileToList(file) {
        const fileExt = file.name.split('.').pop().toLowerCase();
        let iconClass = 'fa fa-file';
        
        if (['pdf'].includes(fileExt)) {
            iconClass = 'fas fa-file-pdf';
        } else if (['doc', 'docx'].includes(fileExt)) {
            iconClass = 'fas fa-file-word';
        } else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExt)) {
            iconClass = 'fas fa-file-image';
        }

        const sizeKB = Math.round(file.size / 1024);
        const sizeDisplay = sizeKB > 1024 ? (sizeKB / 1024).toFixed(1) + ' MB' : sizeKB + ' KB';

        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <div class="file-icon"><i class="${iconClass}"></i></div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${sizeDisplay}</div>
            </div>
            <button class="file-remove" onclick="removeFile(this, '${file.name}')">
                <i class="fas fa-times"></i>
            </button>
        `;

        uploadedFilesList.appendChild(fileItem);
    }

    window.removeFile = function(btn, fileName) {
        btn.closest('.uploaded-file-item').remove();
        uploadedFiles = uploadedFiles.filter(f => f.name !== fileName);
    };

    // Edit Job File Upload
    const editFileUploadArea = document.getElementById('editJobFileUpload');
    const editFileInput = document.getElementById('editJobFiles');
    const editUploadedFilesList = document.getElementById('editUploadedFilesList');
    let editUploadedFiles = [];

    if (editFileUploadArea) {
        editFileUploadArea.addEventListener('click', function() {
            editFileInput.click();
        });

        editFileUploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        editFileUploadArea.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });

        editFileUploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            handleEditFiles(e.dataTransfer.files);
        });
    }

    if (editFileInput) {
        editFileInput.addEventListener('change', function() {
            handleEditFiles(this.files);
        });
    }

    function handleEditFiles(files) {
        const maxSize = 10 * 1024 * 1024;
        
        for (let file of files) {
            if (file.size > maxSize) {
                alert(`${file.name} fayli 10MB dan katta!`);
                continue;
            }
            
            if (!editUploadedFiles.find(f => f.name === file.name)) {
                editUploadedFiles.push(file);
                addEditFileToList(file);
            }
        }
    }

    function addEditFileToList(file) {
        const fileExt = file.name.split('.').pop().toLowerCase();
        let iconClass = 'fa fa-file';
        
        if (['pdf'].includes(fileExt)) {
            iconClass = 'fas fa-file-pdf';
        } else if (['doc', 'docx'].includes(fileExt)) {
            iconClass = 'fas fa-file-word';
        } else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExt)) {
            iconClass = 'fas fa-file-image';
        }

        const sizeKB = Math.round(file.size / 1024);
        const sizeDisplay = sizeKB > 1024 ? (sizeKB / 1024).toFixed(1) + ' MB' : sizeKB + ' KB';

        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <div class="file-icon"><i class="${iconClass}"></i></div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${sizeDisplay}</div>
            </div>
            <button class="file-remove" onclick="removeEditFile(this, '${file.name}')">
                <i class="fas fa-times"></i>
            </button>
        `;

        editUploadedFilesList.appendChild(fileItem);
    }

    window.removeEditFile = function(btn, fileName) {
        btn.closest('.uploaded-file-item').remove();
        editUploadedFiles = editUploadedFiles.filter(f => f.name !== fileName);
    };

    updateEmployeeStats();

    // =====================
    // HUJJATLAR (Documents) Section
    // =====================

    let documentUploadedFiles = [];
    let currentFolderId = 'root';
    let currentFolderPath = ['root'];

    const folderIcons = {
        'folder': 'fa fa-folder',
        'gavel': 'fas fa-gavel',
        'file-contract': 'fas fa-file-contract',
        'users': 'fas fa-users',
        'stamp': 'fas fa-stamp',
        'building': 'fas fa-building',
        'briefcase': 'fas fa-briefcase',
        'graduation-cap': 'fas fa-graduation-cap'
    };

    function getFoldersFromStorage() {
        const stored = localStorage.getItem('alijanova_folders');
        if (stored) return JSON.parse(stored);
        return [
            { id: 'sud', name: 'Sud hujjatlari', icon: 'gavel', fileCount: 24 },
            { id: 'shartnomalar', name: 'Shartnomalar', icon: 'file-contract', fileCount: 56 },
            { id: 'mijozlar', name: 'Mijozlar', icon: 'users', fileCount: 128 },
            { id: 'guvohnomalar', name: 'Guvohnomalar', icon: 'stamp', fileCount: 34 }
        ];
    }

    function saveFoldersToStorage(folders) {
        localStorage.setItem('alijanova_folders', JSON.stringify(folders));
    }

    function getFilesFromStorage() {
        const stored = localStorage.getItem('alijanova_files');
        if (stored) return JSON.parse(stored);
        return [
            { id: '1', name: "da'vo_arizasi.pdf", folder: 'sud', type: 'pdf', size: '2.4 MB', date: '2026-04-15' },
            { id: '2', name: 'shartnoma_template.docx', folder: 'shartnomalar', type: 'doc', size: '156 KB', date: '2026-04-14' },
            { id: '3', name: 'pasport_rasmi.jpg', folder: 'mijozlar', type: 'image', size: '3.2 MB', date: '2026-04-13' },
            { id: '4', name: 'ish_shartnomasi.pdf', folder: 'xodimlar', type: 'pdf', size: '890 KB', date: '2026-04-12' },
            { id: '5', name: 'hisobot_2026.xlsx', folder: 'root', type: 'excel', size: '45 KB', date: '2026-04-10' }
        ];
    }

    function saveFilesToStorage(files) {
        localStorage.setItem('alijanova_files', JSON.stringify(files));
    }

    function updateDocumentStats() {
        const folders = getFoldersFromStorage();
        const files = getFilesFromStorage();
        const docTotalCount = document.getElementById('docTotalCount');
        const docFolderCount = document.getElementById('docFolderCount');
        if (docTotalCount) docTotalCount.textContent = files.length;
        if (docFolderCount) docFolderCount.textContent = folders.length;
    }

    function renderFolders() {
        const foldersGrid = document.getElementById('foldersGrid');
        if (!foldersGrid) return;

        const folders = getFoldersFromStorage();
        foldersGrid.innerHTML = folders.map(folder => `
            <div class="folder-card premium-folder" onclick="openFolder('${folder.id}')" data-folder="${folder.id}" data-folder-name="${folder.name}">
                <div class="folder-icon"><i class="${folderIcons[folder.icon] || 'fas fa-folder'}"></i></div>
                <div class="folder-info">
                    <h4>${folder.name}</h4>
                    <span>${folder.fileCount} ta fayl</span>
                </div>
                <div class="folder-actions">
                    <button class="folder-action-btn" title="Tahrirlash" onclick="event.stopPropagation(); editFolder('${folder.id}')"><i class="fas fa-edit"></i></button>
                    <button class="folder-action-btn danger" title="O'chirish" onclick="event.stopPropagation(); deleteFolder('${folder.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `).join('');
        updateDocumentStats();
    }

    function renderFiles(folderId = 'root') {
        const filesList = document.getElementById('filesList');
        if (!filesList) return;

        const files = getFilesFromStorage();
        const folderFiles = folderId === 'root' ? files : files.filter(f => f.folder === folderId);

        if (folderFiles.length === 0) {
            filesList.innerHTML = '<p style="color: var(--gray); padding: 20px; text-align: center;">Bu papkada fayllar mavjud emas</p>';
            return;
        }

        filesList.innerHTML = folderFiles.map(file => {
            let iconClass = 'fas fa-file';
            let iconColor = '';
            if (file.type === 'pdf') { iconClass = 'fas fa-file-pdf'; iconColor = 'pdf'; }
            else if (file.type === 'doc') { iconClass = 'fas fa-file-word'; iconColor = 'doc'; }
            else if (file.type === 'image') { iconClass = 'fas fa-file-image'; iconColor = 'image'; }
            else if (file.type === 'excel') { iconClass = 'fas fa-file-excel'; iconColor = 'excel'; }

            return `
                <div class="file-item" data-file-id="${file.id}" data-file-name="${file.name}" data-file-type="${file.type}" data-file-size="${file.size}" data-file-date="${file.date}">
                    <div class="file-icon ${iconColor}"><i class="${iconClass}"></i></div>
                    <div class="file-info">
                        <span class="file-name">${file.name}</span>
                        <span class="file-meta">${file.type.toUpperCase()} • ${file.size} • ${formatDate(file.date)}</span>
                    </div>
                    <div class="file-actions">
                        <button class="file-action-btn" title="Ko'rish" onclick="viewFile(this)"><i class="fas fa-eye"></i></button>
                        <button class="file-action-btn" title="Yuklab olish" onclick="downloadFile(this)"><i class="fas fa-download"></i></button>
                        <button class="file-action-btn" title="O'chirish" onclick="deleteFile(this)"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function formatDate(dateStr) {
        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
        const date = new Date(dateStr);
        return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
    }

    window.openFolder = function(folderId) {
        currentFolderId = folderId;
        const folders = getFoldersFromStorage();
        const folder = folders.find(f => f.id === folderId);
        if (!folder) return;

        const breadcrumb = document.querySelector('.breadcrumbs');
        if (breadcrumb) {
            breadcrumb.innerHTML = `
                <a href="#" onclick="navigateToFolder('root'); return false;" class="breadcrumb-item"><i class="fas fa-home"></i> Bosh sahifa</a>
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-item current">${folder.name}</span>
            `;
        }

        const foldersGrid = document.getElementById('foldersGrid');
        if (foldersGrid) foldersGrid.style.display = 'none';

        const filesSection = document.getElementById('filesSection');
        if (filesSection) {
            filesSection.style.display = 'block';
            const filesHeader = filesSection.querySelector('h3');
            if (filesHeader) filesHeader.innerHTML = `<i class="fas fa-folder-open"></i> ${folder.name}`;
        }

        renderFiles(folderId);
    };

    window.navigateToFolder = function(folderId) {
        currentFolderId = folderId;
        const breadcrumb = document.querySelector('.breadcrumbs');
        if (breadcrumb) {
            breadcrumb.innerHTML = `
                <a href="#" onclick="navigateToFolder('root'); return false;" class="breadcrumb-item"><i class="fas fa-home"></i> Bosh sahifa</a>
            `;
        }

        const foldersGrid = document.getElementById('foldersGrid');
        if (foldersGrid) foldersGrid.style.display = 'grid';

        const filesSection = document.getElementById('filesSection');
        if (filesSection) {
            const filesHeader = filesSection.querySelector('h3');
            if (filesHeader) filesHeader.innerHTML = `<i class="fas fa-file-alt"></i> Barcha fayllar`;
        }

        renderFiles(folderId);
    };

    window.createNewFolder = function() {
        const nameInput = document.getElementById('newFolderName');
        const iconSelect = document.getElementById('newFolderIcon');
        if (!nameInput || !nameInput.value.trim()) {
            alert('Papka nomini kiriting!');
            return;
        }

        const folders = getFoldersFromStorage();
        const newId = 'folder_' + Date.now();
        const newFolder = {
            id: newId,
            name: nameInput.value.trim(),
            icon: iconSelect ? iconSelect.value : 'folder',
            fileCount: 0
        };

        folders.push(newFolder);
        saveFoldersToStorage(folders);
        renderFolders();

        nameInput.value = '';
        if (iconSelect) iconSelect.value = 'folder';
        closeModal('newFolderModal');
        alert('Papka muvaffaqiyatli yaratildi!');
    };

    window.editFolder = function(folderId) {
        const folders = getFoldersFromStorage();
        const folder = folders.find(f => f.id === folderId);
        if (!folder) return;

        const newName = prompt('Yangi papka nomi:', folder.name);
        if (newName && newName.trim()) {
            folder.name = newName.trim();
            saveFoldersToStorage(folders);
            renderFolders();
            alert('Papka muvaffaqiyatli yangilandi!');
        }
    };

    window.deleteFolder = function(folderId) {
        if (!confirm('Bu papkani o\'chirishni tasdiqlaysizmi?')) return;

        let folders = getFoldersFromStorage();
        let files = getFilesFromStorage();

        folders = folders.filter(f => f.id !== folderId);
        files = files.filter(f => f.folder !== folderId);

        saveFoldersToStorage(folders);
        saveFilesToStorage(files);
        renderFolders();
        renderFiles(currentFolderId);
        updateDocumentStats();
        alert('Papka o\'chirildi!');
    };

    // Document file upload handlers
    const documentFileUpload = document.getElementById('documentFileUpload');
    const documentFileInput = document.getElementById('documentFileInput');

    if (documentFileUpload && documentFileInput) {
        documentFileUpload.addEventListener('click', function() {
            documentFileInput.click();
        });

        documentFileUpload.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        documentFileUpload.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });

        documentFileUpload.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            handleDocumentFiles(e.dataTransfer.files);
        });

        documentFileInput.addEventListener('change', function() {
            handleDocumentFiles(this.files);
        });
    }

    function handleDocumentFiles(files) {
        const maxSize = 25 * 1024 * 1024;
        const allowedTypes = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'xlsx', 'xls'];

        for (let file of files) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (file.size > maxSize) {
                alert(`${file.name} fayli 25MB dan katta!`);
                continue;
            }
            if (!allowedTypes.includes(ext)) {
                alert(`${file.name} fayli ruxsat etilgan formatda emas!`);
                continue;
            }

            if (!documentUploadedFiles.find(f => f.name === file.name)) {
                documentUploadedFiles.push(file);
                addDocumentFileToList(file);
            }
        }
    }

    function addDocumentFileToList(file) {
        const uploadedFilesDiv = document.getElementById('documentUploadedFiles');
        if (!uploadedFilesDiv) return;

        const fileExt = file.name.split('.').pop().toLowerCase();
        let iconClass = 'fa fa-file';

        if (fileExt === 'pdf') iconClass = 'fas fa-file-pdf';
        else if (['doc', 'docx'].includes(fileExt)) iconClass = 'fas fa-file-word';
        else if (['jpg', 'jpeg', 'png', 'gif'].includes(fileExt)) iconClass = 'fas fa-file-image';
        else if (['xlsx', 'xls'].includes(fileExt)) iconClass = 'fas fa-file-excel';

        const sizeKB = Math.round(file.size / 1024);
        const sizeDisplay = sizeKB > 1024 ? (sizeKB / 1024).toFixed(1) + ' MB' : sizeKB + ' KB';

        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <div class="file-icon"><i class="${iconClass}"></i></div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${sizeDisplay}</div>
            </div>
            <button class="file-remove" onclick="removeDocumentFile(this, '${file.name}')">
                <i class="fas fa-times"></i>
            </button>
        `;

        uploadedFilesDiv.appendChild(fileItem);
    }

    window.removeDocumentFile = function(btn, fileName) {
        btn.closest('.uploaded-file-item').remove();
        documentUploadedFiles = documentUploadedFiles.filter(f => f.name !== fileName);
    };

    window.uploadFiles = function() {
        if (documentUploadedFiles.length === 0) {
            alert('Yuklash uchun fayl tanlang!');
            return;
        }

        const folderSelect = document.getElementById('uploadFolder');
        const targetFolder = folderSelect ? folderSelect.value : 'root';
        const files = getFilesFromStorage();

        documentUploadedFiles.forEach(file => {
            const ext = file.name.split('.').pop().toLowerCase();
            let type = 'file';
            if (ext === 'pdf') type = 'pdf';
            else if (['doc', 'docx'].includes(ext)) type = 'doc';
            else if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) type = 'image';
            else if (['xlsx', 'xls'].includes(ext)) type = 'excel';

            const sizeKB = Math.round(file.size / 1024);
            const sizeDisplay = sizeKB > 1024 ? (sizeKB / 1024).toFixed(1) + ' MB' : sizeKB + ' KB';

            files.push({
                id: 'file_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                name: file.name,
                folder: targetFolder,
                type: type,
                size: sizeDisplay,
                date: new Date().toISOString().split('T')[0]
            });
        });

        saveFilesToStorage(files);

        // Update folder file count
        if (targetFolder !== 'root') {
            const folders = getFoldersFromStorage();
            const folder = folders.find(f => f.id === targetFolder);
            if (folder) {
                folder.fileCount = files.filter(f => f.folder === targetFolder).length;
                saveFoldersToStorage(folders);
            }
        }

        // Clear the upload list
        const uploadedFilesDiv = document.getElementById('documentUploadedFiles');
        if (uploadedFilesDiv) uploadedFilesDiv.innerHTML = '';
        documentUploadedFiles = [];

        updateDocumentStats();
        renderFolders();
        if (currentFolderId === targetFolder || targetFolder === 'root') {
            renderFiles(currentFolderId);
        }

        const folderName = targetFolder === 'root' ? 'Asosiy papka' : targetFolder;
        addNotification('success', 'Fayl yuklandi', documentUploadedFiles.length + ' ta fayl ' + folderName + ' ga yuklandi', '#section-hujjatlar');
        closeModal('uploadFileModal');
        alert('Fayllar muvaffaqiyatli yuklandi!');
    };

    window.viewFile = function(btn) {
        const fileItem = btn.closest('.file-item');
        const fileName = fileItem.getAttribute('data-file-name');
        const fileType = fileItem.getAttribute('data-file-type');
        const fileSize = fileItem.getAttribute('data-file-size');
        const fileDate = fileItem.getAttribute('data-file-date');

        let iconClass = 'fa fa-file';
        let iconColor = '';
        if (fileType === 'pdf') { iconClass = 'fas fa-file-pdf'; iconColor = '#ef4444;'; }
        else if (fileType === 'doc') { iconClass = 'fas fa-file-word'; iconColor = '#2563eb;'; }
        else if (fileType === 'image') { iconClass = 'fas fa-file-image'; iconColor = '#10b981;'; }
        else if (fileType === 'excel') { iconClass = 'fas fa-file-excel'; iconColor = '#22c55e;'; }

        const viewModal = document.createElement('div');
        viewModal.className = 'modal';
        viewModal.id = 'viewFileModal';
        viewModal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <div style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); padding: 24px; border-radius: 16px 16px 0 0; text-align: center;">
                    <div style="width: 80px; height: 80px; background: rgba(255,255,255,0.2); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
                        <i class="${iconClass}" style="font-size: 40px; color: white;"></i>
                    </div>
                    <h3 style="color: white; margin: 0; font-size: 20px;">${fileName}</h3>
                </div>
                <div style="padding: 24px;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px; text-align: center;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Turi</div>
                            <div style="font-weight: 600; color: var(--dark); text-transform: uppercase;">${fileType}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px; text-align: center;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Hajmi</div>
                            <div style="font-weight: 600; color: var(--dark);">${fileSize}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px; text-align: center; grid-column: span 2;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Sana</div>
                            <div style="font-weight: 600; color: var(--dark);">${formatDate(fileDate)}</div>
                        </div>
                    </div>
                    <div style="display: flex; gap: 12px;">
                        <button class="btn btn-outline" style="flex: 1;" onclick="closeModal('viewFileModal')"><i class="fas fa-times"></i> Yopish</button>
                        <button class="btn btn-primary" style="flex: 1;" onclick="downloadFileByName('${fileName}')"><i class="fas fa-download"></i> Yuklab olish</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(viewModal);
        openModal('viewFileModal');
    };

    window.downloadFile = function(btn) {
        const fileItem = btn.closest('.file-item');
        const fileName = fileItem.getAttribute('data-file-name');
        downloadFileByName(fileName);
    };

    window.downloadFileByName = function(fileName) {
        alert(`"${fileName}" faylini yuklab olish.\n\n(Eslatma: Haqiqiy yuklab olish uchun server kerak)`);
    };

    window.deleteFile = function(btn) {
        if (!confirm('Bu faylni o\'chirishni tasdiqlaysizmi?')) return;

        const fileItem = btn.closest('.file-item');
        const fileId = fileItem.getAttribute('data-file-id');
        const folderId = fileItem.getAttribute('data-folder') || currentFolderId;

        let files = getFilesFromStorage();
        const fileToDelete = files.find(f => f.id === fileId);
        files = files.filter(f => f.id !== fileId);
        saveFilesToStorage(files);

        // Update folder file count
        if (fileToDelete && fileToDelete.folder !== 'root') {
            const folders = getFoldersFromStorage();
            const folder = folders.find(f => f.id === fileToDelete.folder);
            if (folder) {
                folder.fileCount = files.filter(f => f.folder === fileToDelete.folder).length;
                saveFoldersToStorage(folders);
            }
        }

        fileItem.remove();
        updateDocumentStats();
        renderFolders();
        alert('Fayl o\'chirildi!');
    };

    // Initialize
    renderFolders();
    renderFiles('root');
    updateDocumentStats();

    // Fix createNewFolder button
    const createFolderBtn = document.querySelector('#newFolderModal .btn-premium');
    if (createFolderBtn) {
        createFolderBtn.onclick = createNewFolder;
    }

    // =====================
    // ARIZALAR (Applications) Section
    // =====================

    const arizaTypeIcons = {
        'Maslahat': '<i class="fas fa-question-circle"></i>',
        'Shikoyat': '<i class="fas fa-exclamation-circle"></i>',
        'Da\'vo': '<i class="fas fa-gavel"></i>',
        'Konsalting': '<i class="fas fa-headset"></i>',
        'Tayyorlash': '<i class="fas fa-file-alt"></i>'
    };

    const arizaTypeStyles = {
        'Maslahat': 'background: var(--primary-10); color: var(--primary);',
        'Shikoyat': 'background: rgba(239, 68, 68, 0.1); color: #ef4444;',
        'Da\'vo': 'background: var(--warning-10); color: var(--warning);',
        'Konsalting': 'background: var(--info-10); color: var(--info);',
        'Tayyorlash': 'background: var(--success-10); color: var(--success);'
    };

    const arizaStatusStyles = {
        'Yangi': 'info',
        'Ko\'rib chiqilmoqda': 'warning',
        'Tasdiqlangan': 'success',
        'Bekor qilingan': 'danger'
    };

    function getArizalarFromStorage() {
        const stored = localStorage.getItem('alijanova_arizalar');
        if (stored) return JSON.parse(stored);
        return [
            { id: '1', title: "Maslahat so'rovi", client: 'Alieva Malika', type: 'Maslahat', date: '2026-04-15', status: 'Yangi', phone: '+998901234567', email: 'malika@mail.uz', desc: 'Mijoz maslahat so\'ramoqda', files: [{name: 'pasport.pdf', size: '1.2 MB', type: 'pdf'}] },
            { id: '2', title: 'Ish haqlari talabi', client: 'Karimov Botir', type: 'Da\'vo', date: '2026-04-14', status: 'Ko\'rib chiqilmoqda', phone: '+998937654321', email: 'botir@mail.uz', desc: 'Ish beruvchi ish haqini to\'lamayapti', files: [] },
            { id: '3', title: 'Mulk huquqi masalasi', client: '"Sanoat" MChJ', type: 'Konsalting', date: '2026-04-13', status: 'Tasdiqlangan', phone: '+998711234567', email: 'sanoat@mail.uz', desc: 'Bino sotib olish bo\'yicha maslahat', files: [{name: 'shartnoma.pdf', size: '2.5 MB', type: 'pdf'}, {name: 'buyramlik.jpg', size: '3.1 MB', type: 'image'}] }
        ];
    }

    function saveArizalarToStorage(arizalar) {
        localStorage.setItem('alijanova_arizalar', JSON.stringify(arizalar));
    }

    function updateArizaStats() {
        const arizalar = getArizalarFromStorage();
        const total = arizalar.length;
        const yangi = arizalar.filter(a => a.status === 'Yangi').length;
        const kutilmoqda = arizalar.filter(a => a.status === 'Ko\'rib chiqilmoqda').length;
        const tasdiqlangan = arizalar.filter(a => a.status === 'Tasdiqlangan').length;

        const totalEl = document.getElementById('arizaTotalCount');
        const yangiEl = document.getElementById('arizaYangiCount');
        const kutilmoqdaEl = document.getElementById('arizaKutilmoqdaCount');
        const tasdiqlanganEl = document.getElementById('arizaTasdiqlanganCount');

        if (totalEl) totalEl.textContent = total;
        if (yangiEl) yangiEl.textContent = yangi;
        if (kutilmoqdaEl) kutilmoqdaEl.textContent = kutilmoqda;
        if (tasdiqlanganEl) tasdiqlanganEl.textContent = tasdiqlangan;
    }

    function formatArizaDate(dateStr) {
        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
        const date = new Date(dateStr);
        return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
    }

    function generateArizaNumber() {
        const year = new Date().getFullYear();
        const arizalar = getArizalarFromStorage();
        const count = arizalar.length + 1;
        return `ARZ-${year}-${String(count).padStart(3, '0')}`;
    }

    function renderArizalar() {
        const tbody = document.getElementById('arizaTableBody');
        if (!tbody) return;

        const arizalar = getArizalarFromStorage();

        if (arizalar.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray); padding: 40px;">Hali arizalar mavjud emas</td></tr>';
            return;
        }

        tbody.innerHTML = arizalar.map(ariza => `
            <tr data-ariza-id="${ariza.id}" data-ariza-title="${ariza.title}" data-ariza-client="${ariza.client}" data-ariza-type="${ariza.type}" data-ariza-date="${ariza.date}" data-ariza-status="${ariza.status}" data-ariza-phone="${ariza.phone || ''}" data-ariza-email="${ariza.email || ''}" data-ariza-desc="${ariza.desc || ''}" onclick="viewAriza(this)" style="cursor: pointer;">
                <td><span class="case-number">#${generateArizaNumberFromId(ariza.id)}</span><br><span class="case-title">${ariza.title}</span></td>
                <td>${ariza.client}</td>
                <td><span style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; ${arizaTypeStyles[ariza.type] || arizaTypeStyles['Maslahat']} border-radius: 4px; font-size: 11px;">${arizaTypeIcons[ariza.type] || arizaTypeIcons['Maslahat']} ${ariza.type}</span></td>
                <td>${formatArizaDate(ariza.date)}</td>
                <td><span class="status-badge ${arizaStatusStyles[ariza.status] || 'info'}">${ariza.status}</span></td>
                <td onclick="event.stopPropagation()"><div class="action-buttons">
                    <button class="action-btn" onclick="approveAriza(this)" title="Tasdiqlash"><i class="fas fa-check"></i></button>
                    <button class="action-btn" onclick="editAriza(this)" title="Tahrirlash"><i class="fas fa-edit"></i></button>
                    <button class="action-btn danger" onclick="deleteAriza(this)" title="O'chirish"><i class="fas fa-trash"></i></button>
                </div></td>
            </tr>
        `).join('');

        updateArizaStats();
    }

    function generateArizaNumberFromId(id) {
        const year = new Date().getFullYear();
        const num = parseInt(id);
        return `ARZ-${year}-${String(num).padStart(3, '0')}`;
    }

    window.openArizaModal = function(editId = null) {
        const modal = document.getElementById('arizaModal');
        const title = document.getElementById('arizaModalTitle');
        const idInput = document.getElementById('arizaId');
        const clientInput = document.getElementById('arizaClient');
        const phoneInput = document.getElementById('arizaPhone');
        const emailInput = document.getElementById('arizaEmail');
        const titleInput = document.getElementById('arizaTitle');
        const typeSelect = document.getElementById('arizaType');
        const statusSelect = document.getElementById('arizaStatus');
        const descInput = document.getElementById('arizaDesc');

        if (editId) {
            const arizalar = getArizalarFromStorage();
            const ariza = arizalar.find(a => a.id === editId);
            if (ariza) {
                title.textContent = 'Ariza tahrirlash';
                idInput.value = ariza.id;
                clientInput.value = ariza.client;
                phoneInput.value = ariza.phone || '';
                emailInput.value = ariza.email || '';
                titleInput.value = ariza.title;
                typeSelect.value = ariza.type;
                statusSelect.value = ariza.status;
                descInput.value = ariza.desc || '';
                arizaUploadedFiles = [];
                const uploadedFilesDiv = document.getElementById('arizaUploadedFiles');
                if (uploadedFilesDiv) {
                    uploadedFilesDiv.innerHTML = '';
                    if (ariza.files && ariza.files.length > 0) {
                        ariza.files.forEach(file => {
                            addArizaFileToList(file);
                            arizaUploadedFiles.push(file);
                        });
                    }
                }
            }
        } else {
            title.textContent = 'Yangi ariza';
            idInput.value = '';
            clientInput.value = '';
            phoneInput.value = '';
            emailInput.value = '';
            titleInput.value = '';
            typeSelect.value = 'Maslahat';
            statusSelect.value = 'Yangi';
            descInput.value = '';
            arizaUploadedFiles = [];
            const uploadedFilesDiv = document.getElementById('arizaUploadedFiles');
            if (uploadedFilesDiv) uploadedFilesDiv.innerHTML = '';
        }

        openModal('arizaModal');
    };

    window.saveAriza = function() {
        const idInput = document.getElementById('arizaId');
        const clientInput = document.getElementById('arizaClient');
        const phoneInput = document.getElementById('arizaPhone');
        const emailInput = document.getElementById('arizaEmail');
        const titleInput = document.getElementById('arizaTitle');
        const typeSelect = document.getElementById('arizaType');
        const statusSelect = document.getElementById('arizaStatus');
        const descInput = document.getElementById('arizaDesc');

        if (!clientInput.value.trim() || !titleInput.value.trim()) {
            alert('Mijoz ismi va ariza mavzusi kiritilishi shart!');
            return;
        }

        let arizalar = getArizalarFromStorage();
        const existingAriza = idInput.value ? arizalar.find(a => a.id === idInput.value) : null;

        const arizaData = {
            id: idInput.value || String(Date.now()),
            client: clientInput.value.trim(),
            phone: phoneInput.value.trim(),
            email: emailInput.value.trim(),
            title: titleInput.value.trim(),
            type: typeSelect.value,
            status: statusSelect.value,
            desc: descInput.value.trim(),
            date: idInput.value ? existingAriza?.date : new Date().toISOString().split('T')[0],
            files: idInput.value ? [...(existingAriza?.files || []), ...arizaUploadedFiles] : arizaUploadedFiles
        };

        if (idInput.value) {
            const index = arizalar.findIndex(a => a.id === idInput.value);
            if (index !== -1) {
                arizalar[index] = arizaData;
            }
        } else {
            arizalar.unshift(arizaData);
            addNotification('info', 'Yangi ariza', clientInput.value.trim() + ' dan yangi ariza: ' + titleInput.value.trim(), '#section-arizalar');
        }

        saveArizalarToStorage(arizalar);
        renderArizalar();
        arizaUploadedFiles = [];
        document.getElementById('arizaUploadedFiles').innerHTML = '';
        closeModal('arizaModal');
        alert('Ariza muvaffaqiyatli saqlandi!');
    };

    let arizaUploadedFiles = [];

    window.viewAriza = function(tr) {
        const id = tr.getAttribute('data-ariza-id');
        const arizalar = getArizalarFromStorage();
        const ariza = arizalar.find(a => a.id === id);
        if (!ariza) return;

        const filesHtml = ariza.files && ariza.files.length > 0 ? ariza.files.map(file => {
            let iconClass = 'fa fa-file';
            let iconColor = 'var(--gray)';
            if (file.type === 'pdf') { iconClass = 'fas fa-file-pdf'; iconColor = '#ef4444'; }
            else if (file.type === 'doc') { iconClass = 'fas fa-file-word'; iconColor = '#2563eb'; }
            else if (file.type === 'image') { iconClass = 'fas fa-file-image'; iconColor = '#10b981'; }
            return `<div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--bg); border-radius: 8px; margin-bottom: 8px;">
                <i class="${iconClass}" style="font-size: 24px; color: ${iconColor};"></i>
                <div style="flex: 1;">
                    <div style="font-weight: 500; color: var(--dark);">${file.name}</div>
                    <div style="font-size: 12px; color: var(--gray);">${file.size}</div>
                </div>
                <button class="action-btn" onclick="downloadArizaFile('${file.name}')" title="Yuklab olish"><i class="fas fa-download"></i></button>
            </div>`;
        }).join('') : '<p style="color: var(--gray); font-size: 13px; text-align: center; padding: 20px;">Hujjatlar mavjud emas</p>';

        const viewModal = document.createElement('div');
        viewModal.className = 'modal';
        viewModal.id = 'viewArizaModal';
        viewModal.innerHTML = `
            <div class="modal-content premium-form-modal" style="max-width: 600px;">
                <div class="premium-form-header" style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);">
                    <div class="premium-form-icon" style="background: linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%);">
                        <i class="fas fa-file-signature"></i>
                    </div>
                    <div class="premium-form-title">
                        <h3>${ariza.title}</h3>
                        <p>${generateArizaNumberFromId(ariza.id)}</p>
                    </div>
                    <button class="modal-close" onclick="closeModal('viewArizaModal')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="premium-form-body" style="max-height: 70vh; overflow-y: auto;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Mijoz</div>
                            <div style="font-weight: 600; color: var(--dark);">${ariza.client}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Turi</div>
                            <div style="font-weight: 600; color: var(--dark);">${ariza.type}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Telefon</div>
                            <div style="font-weight: 600; color: var(--dark);">${ariza.phone || 'Kiritilmagan'}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Email</div>
                            <div style="font-weight: 600; color: var(--dark);">${ariza.email || 'Kiritilmagan'}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Sana</div>
                            <div style="font-weight: 600; color: var(--dark);">${formatArizaDate(ariza.date)}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Status</div>
                            <span class="status-badge ${arizaStatusStyles[ariza.status] || 'info'}">${ariza.status}</span>
                        </div>
                    </div>
                    ${ariza.desc ? `<div style="background: var(--bg); padding: 16px; border-radius: 10px; margin-bottom: 20px;">
                        <div style="font-size: 12px; color: var(--gray); margin-bottom: 8px;">Izoh</div>
                        <p style="margin: 0; color: var(--dark); font-size: 14px;">${ariza.desc}</p>
                    </div>` : ''}
                    <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                        <div style="font-size: 14px; font-weight: 600; color: var(--dark); margin-bottom: 12px;">
                            <i class="fas fa-paperclip" style="color: var(--primary); margin-right: 8px;"></i>Hujjatlar (${ariza.files ? ariza.files.length : 0})
                        </div>
                        ${filesHtml}
                    </div>
                </div>
                <div class="premium-form-footer">
                    <button class="btn btn-outline" onclick="closeModal('viewArizaModal')">
                        <i class="fas fa-times"></i>
                        Yopish
                    </button>
                    <button class="btn btn-primary" onclick="closeModal('viewArizaModal'); editArizaFromId('${id}')" style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);">
                        <i class="fas fa-edit"></i>
                        Tahrirlash
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(viewModal);
        openModal('viewArizaModal');
    };

    window.editAriza = function(btn) {
        const tr = btn.closest('tr');
        const id = tr.getAttribute('data-ariza-id');
        openArizaModal(id);
    };

    window.editArizaFromId = function(id) {
        openArizaModal(id);
    };

    window.approveAriza = function(btn) {
        const tr = btn.closest('tr');
        const id = tr.getAttribute('data-ariza-id');
        let arizalar = getArizalarFromStorage();
        const ariza = arizalar.find(a => a.id === id);

        if (ariza) {
            ariza.status = 'Tasdiqlangan';
            saveArizalarToStorage(arizalar);
            renderArizalar();
            alert('Ariza tasdiqlandi!');
        }
    };

    window.deleteAriza = function(btn) {
        if (!confirm('Bu arizani o\'chirishni tasdiqlaysizmi?')) return;

        const tr = btn.closest('tr');
        const id = tr.getAttribute('data-ariza-id');
        let arizalar = getArizalarFromStorage();
        arizalar = arizalar.filter(a => a.id !== id);
        saveArizalarToStorage(arizalar);
        renderArizalar();
        alert('Ariza o\'chirildi!');
    };

    window.downloadArizaFile = function(fileName) {
        alert(`"${fileName}" faylini yuklab olish.\n\n(Eslatma: Haqiqiy yuklab olish uchun server kerak)`);
    };

    // Ariza file upload handlers
    const arizaFileUpload = document.getElementById('arizaFileUpload');
    const arizaFileInput = document.getElementById('arizaFileInput');

    if (arizaFileUpload && arizaFileInput) {
        arizaFileUpload.addEventListener('click', function() {
            arizaFileInput.click();
        });

        arizaFileUpload.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        arizaFileUpload.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });

        arizaFileUpload.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            handleArizaFiles(e.dataTransfer.files);
        });

        arizaFileInput.addEventListener('change', function() {
            handleArizaFiles(this.files);
        });
    }

    function handleArizaFiles(files) {
        const maxSize = 10 * 1024 * 1024;
        const allowedTypes = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];

        for (let file of files) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (file.size > maxSize) {
                alert(`${file.name} fayli 10MB dan katta!`);
                continue;
            }
            if (!allowedTypes.includes(ext)) {
                alert(`${file.name} fayli ruxsat etilgan formatda emas!`);
                continue;
            }

            const fileObj = {
                name: file.name,
                size: formatFileSize(file.size),
                type: ext
            };

            if (!arizaUploadedFiles.find(f => f.name === file.name)) {
                arizaUploadedFiles.push(fileObj);
                addArizaFileToList(fileObj);
            }
        }
    }

    function formatFileSize(bytes) {
        if (bytes > 1024 * 1024) {
            return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
        }
        return Math.round(bytes / 1024) + ' KB';
    }

    function addArizaFileToList(file) {
        const uploadedFilesDiv = document.getElementById('arizaUploadedFiles');
        if (!uploadedFilesDiv) return;

        let iconClass = 'fa fa-file';
        let iconColor = 'var(--gray)';
        if (file.type === 'pdf') { iconClass = 'fas fa-file-pdf'; iconColor = '#ef4444'; }
        else if (['doc', 'docx'].includes(file.type)) { iconClass = 'fas fa-file-word'; iconColor = '#2563eb'; }
        else if (['jpg', 'jpeg', 'png'].includes(file.type)) { iconClass = 'fas fa-file-image'; iconColor = '#10b981'; }

        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <div class="file-icon"><i class="${iconClass}" style="color: ${iconColor};"></i></div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${file.size}</div>
            </div>
            <button class="file-remove" onclick="removeArizaFile(this, '${file.name}')">
                <i class="fas fa-times"></i>
            </button>
        `;

        uploadedFilesDiv.appendChild(fileItem);
    }

    window.removeArizaFile = function(btn, fileName) {
        btn.closest('.uploaded-file-item').remove();
        arizaUploadedFiles = arizaUploadedFiles.filter(f => f.name !== fileName);
    };

    // Initialize Arizalar
    renderArizalar();

    // =====================
    // GUVOHNOMALAR (Certificates) Section
    // =====================

    const guvohnomaTypeIcons = {
        'Ishonchnoma': '<i class="fas fa-file-signature"></i>',
        'Tasdiqnoma': '<i class="fas fa-certificate"></i>',
        'Kelishuv': '<i class="fas fa-handshake"></i>',
        'Vasiylik': '<i class="fas fa-user-shield"></i>',
        'Nikoh': '<i class="fas fa-ring"></i>',
        "Tug'ilganlik": '<i class="fas fa-baby"></i>',
        'Oilaviy': '<i class="fas fa-home"></i>'
    };

    const guvohnomaTypeStyles = {
        'Ishonchnoma': 'background: var(--info-10); color: var(--info);',
        'Tasdiqnoma': 'background: var(--primary-10); color: var(--primary);',
        'Kelishuv': 'background: var(--success-10); color: var(--success);',
        'Vasiylik': 'background: var(--warning-10); color: var(--warning);',
        'Nikoh': 'background: rgba(236, 72, 153, 0.1); color: #ec4899;',
        "Tug'ilganlik": 'background: rgba(139, 92, 246, 0.1); color: #8b5cf6;',
        'Oilaviy': 'background: rgba(14, 165, 233, 0.1); color: #0ea5e9;'
    };

    const guvohnomaStatusStyles = {
        'Faol': 'success',
        'Kutilmoqda': 'warning',
        'Bekor qilingan': 'danger'
    };

    function getGuvohnomalarFromStorage() {
        const stored = localStorage.getItem('alijanova_guvohnomalar');
        if (stored) return JSON.parse(stored);
        return [
            { id: '1', type: 'Ishonchnoma', client: '"Sanoat" MChJ', date: '2026-04-15', status: 'Faol', phone: '+998711234567', desc: 'Tashkilot vakolatnoma berdi', files: [{name: 'ishonchnoma.pdf', size: '1.5 MB', type: 'pdf'}] },
            { id: '2', type: 'Tasdiqnoma', client: 'Saidova Nilufar', date: '2026-04-14', status: 'Kutilmoqda', phone: '+998901234567', desc: 'Hujjatlar tasdiqlash uchun', files: [] },
            { id: '3', type: 'Kelishuv', client: 'Alieva Malika', date: '2026-04-13', status: 'Faol', phone: '+998937654321', desc: 'Mulk bo\'yicha kelishuv', files: [{name: 'kelishuv.pdf', size: '890 KB', type: 'pdf'}] },
            { id: '4', type: 'Vasiylik', client: 'Karimov Aziz', date: '2026-04-12', status: 'Faol', phone: '+998951234567', desc: 'Bolalar vasiyligi', files: [{name: 'vasiylik.pdf', size: '2.1 MB', type: 'pdf'}, {name: 'pasport.jpg', size: '1.8 MB', type: 'image'}] }
        ];
    }

    function saveGuvohnomalarToStorage(guvohnomalar) {
        localStorage.setItem('alijanova_guvohnomalar', JSON.stringify(guvohnomalar));
    }

    function updateGuvohnomaStats() {
        const guvohnomalar = getGuvohnomalarFromStorage();
        const total = guvohnomalar.length;
        const faol = guvohnomalar.filter(g => g.status === 'Faol').length;
        const kutilmoqda = guvohnomalar.filter(g => g.status === 'Kutilmoqda').length;
        const bekor = guvohnomalar.filter(g => g.status === 'Bekor qilingan').length;

        const totalEl = document.getElementById('guvohnomaTotalCount');
        const faolEl = document.getElementById('guvohnomaFaolCount');
        const kutilmoqdaEl = document.getElementById('guvohnomaKutilmoqdaCount');
        const bekorEl = document.getElementById('guvohnomaBekorCount');

        if (totalEl) totalEl.textContent = total;
        if (faolEl) faolEl.textContent = faol;
        if (kutilmoqdaEl) kutilmoqdaEl.textContent = kutilmoqda;
        if (bekorEl) bekorEl.textContent = bekor;
    }

    function formatGuvohnomaDate(dateStr) {
        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
        const date = new Date(dateStr);
        return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
    }

    function generateGuvohnomaNumberFromId(id) {
        const year = new Date().getFullYear();
        const num = parseInt(id);
        return `GUV-${year}-${String(num).padStart(3, '0')}`;
    }

    function renderGuvohnomalar() {
        const tbody = document.getElementById('guvohnomaTableBody');
        if (!tbody) return;

        const guvohnomalar = getGuvohnomalarFromStorage();

        if (guvohnomalar.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray); padding: 40px;">Hali guvohnomalar mavjud emas</td></tr>';
            return;
        }

        tbody.innerHTML = guvohnomalar.map(g => `
            <tr data-guvohnoma-id="${g.id}" onclick="viewGuvohnoma(this)" style="cursor: pointer;">
                <td><span class="case-number">#${generateGuvohnomaNumberFromId(g.id)}</span></td>
                <td><span style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; ${guvohnomaTypeStyles[g.type] || guvohnomaTypeStyles['Ishonchnoma']} border-radius: 4px; font-size: 11px;">${guvohnomaTypeIcons[g.type] || guvohnomaTypeIcons['Ishonchnoma']} ${g.type}</span></td>
                <td>${g.client}</td>
                <td>${formatGuvohnomaDate(g.date)}</td>
                <td><span class="status-badge ${guvohnomaStatusStyles[g.status] || 'info'}">${g.status}</span></td>
                <td onclick="event.stopPropagation()"><div class="action-buttons">
                    <button class="action-btn" onclick="editGuvohnoma(this)" title="Tahrirlash"><i class="fas fa-edit"></i></button>
                    <button class="action-btn danger" onclick="deleteGuvohnoma(this)" title="O'chirish"><i class="fas fa-trash"></i></button>
                </div></td>
            </tr>
        `).join('');

        updateGuvohnomaStats();
    }

    window.openGuvohnomaModal = function(editId = null) {
        const title = document.getElementById('guvohnomaModalTitle');
        const idInput = document.getElementById('guvohnomaId');
        const clientInput = document.getElementById('guvohnomaClient');
        const phoneInput = document.getElementById('guvohnomaPhone');
        const typeSelect = document.getElementById('guvohnomaType');
        const statusSelect = document.getElementById('guvohnomaStatus');
        const dateInput = document.getElementById('guvohnomaDate');
        const descInput = document.getElementById('guvohnomaDesc');

        if (editId) {
            const guvohnomalar = getGuvohnomalarFromStorage();
            const g = guvohnomalar.find(x => x.id === editId);
            if (g) {
                title.textContent = 'Guvohnoma tahrirlash';
                idInput.value = g.id;
                clientInput.value = g.client;
                phoneInput.value = g.phone || '';
                typeSelect.value = g.type;
                statusSelect.value = g.status;
                dateInput.value = g.date;
                descInput.value = g.desc || '';
                guvohnomaUploadedFiles = [];
                const uploadedFilesDiv = document.getElementById('guvohnomaUploadedFiles');
                if (uploadedFilesDiv) {
                    uploadedFilesDiv.innerHTML = '';
                    if (g.files && g.files.length > 0) {
                        g.files.forEach(file => {
                            addGuvohnomaFileToList(file);
                            guvohnomaUploadedFiles.push(file);
                        });
                    }
                }
            }
        } else {
            title.textContent = 'Yangi guvohnoma';
            idInput.value = '';
            clientInput.value = '';
            phoneInput.value = '';
            typeSelect.value = 'Ishonchnoma';
            statusSelect.value = 'Faol';
            dateInput.value = new Date().toISOString().split('T')[0];
            descInput.value = '';
            guvohnomaUploadedFiles = [];
            const uploadedFilesDiv = document.getElementById('guvohnomaUploadedFiles');
            if (uploadedFilesDiv) uploadedFilesDiv.innerHTML = '';
        }

        openModal('guvohnomaModal');
    };

    window.saveGuvohnoma = function() {
        const idInput = document.getElementById('guvohnomaId');
        const clientInput = document.getElementById('guvohnomaClient');
        const phoneInput = document.getElementById('guvohnomaPhone');
        const typeSelect = document.getElementById('guvohnomaType');
        const statusSelect = document.getElementById('guvohnomaStatus');
        const dateInput = document.getElementById('guvohnomaDate');
        const descInput = document.getElementById('guvohnomaDesc');

        if (!clientInput.value.trim()) {
            alert('Mijoz ismi kiritilishi shart!');
            return;
        }

        let guvohnomalar = getGuvohnomalarFromStorage();
        const existing = idInput.value ? guvohnomalar.find(g => g.id === idInput.value) : null;

        const guvohnomaData = {
            id: idInput.value || String(Date.now()),
            client: clientInput.value.trim(),
            phone: phoneInput.value.trim(),
            type: typeSelect.value,
            status: statusSelect.value,
            date: dateInput.value || new Date().toISOString().split('T')[0],
            desc: descInput.value.trim(),
            files: idInput.value ? [...(existing?.files || []), ...guvohnomaUploadedFiles] : guvohnomaUploadedFiles
        };

        if (idInput.value) {
            const index = guvohnomalar.findIndex(g => g.id === idInput.value);
            if (index !== -1) {
                guvohnomalar[index] = guvohnomaData;
            }
        } else {
            guvohnomalar.unshift(guvohnomaData);
            addNotification('success', 'Yangi guvohnoma', clientInput.value.trim() + ' uchun yangi guvohnoma qoshildi', '#section-guvohnomalar');
        }

        saveGuvohnomalarToStorage(guvohnomalar);
        renderGuvohnomalar();
        guvohnomaUploadedFiles = [];
        document.getElementById('guvohnomaUploadedFiles').innerHTML = '';
        closeModal('guvohnomaModal');
        alert('Guvohnoma muvaffaqiyatli saqlandi!');
    };

    let guvohnomaUploadedFiles = [];

    window.viewGuvohnoma = function(tr) {
        const id = tr.getAttribute('data-guvohnoma-id');
        const guvohnomalar = getGuvohnomalarFromStorage();
        const g = guvohnomalar.find(x => x.id === id);
        if (!g) return;

        const filesHtml = g.files && g.files.length > 0 ? g.files.map(file => {
            let iconClass = 'fa fa-file';
            let iconColor = 'var(--gray)';
            if (file.type === 'pdf') { iconClass = 'fas fa-file-pdf'; iconColor = '#ef4444'; }
            else if (file.type === 'doc') { iconClass = 'fas fa-file-word'; iconColor = '#2563eb'; }
            else if (file.type === 'image') { iconClass = 'fas fa-file-image'; iconColor = '#10b981'; }
            return `<div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--bg); border-radius: 8px; margin-bottom: 8px;">
                <i class="${iconClass}" style="font-size: 24px; color: ${iconColor};"></i>
                <div style="flex: 1;">
                    <div style="font-weight: 500; color: var(--dark);">${file.name}</div>
                    <div style="font-size: 12px; color: var(--gray);">${file.size}</div>
                </div>
                <button class="action-btn" onclick="downloadGuvohnomaFile('${file.name}')" title="Yuklab olish"><i class="fas fa-download"></i></button>
            </div>`;
        }).join('') : '<p style="color: var(--gray); font-size: 13px; text-align: center; padding: 20px;">Hujjatlar mavjud emas</p>';

        const viewModal = document.createElement('div');
        viewModal.className = 'modal';
        viewModal.id = 'viewGuvohnomaModal';
        viewModal.innerHTML = `
            <div class="modal-content premium-form-modal" style="max-width: 600px;">
                <div class="premium-form-header" style="background: linear-gradient(135deg, #059669 0%, #047857 100%);">
                    <div class="premium-form-icon" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%);">
                        <i class="fas fa-stamp"></i>
                    </div>
                    <div class="premium-form-title">
                        <h3>${g.type}</h3>
                        <p>${generateGuvohnomaNumberFromId(g.id)}</p>
                    </div>
                    <button class="modal-close" onclick="closeModal('viewGuvohnomaModal')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="premium-form-body" style="max-height: 70vh; overflow-y: auto;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px;">
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Mijoz</div>
                            <div style="font-weight: 600; color: var(--dark);">${g.client}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Turi</div>
                            <div style="font-weight: 600; color: var(--dark);">${g.type}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Telefon</div>
                            <div style="font-weight: 600; color: var(--dark);">${g.phone || 'Kiritilmagan'}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Sana</div>
                            <div style="font-weight: 600; color: var(--dark);">${formatGuvohnomaDate(g.date)}</div>
                        </div>
                        <div style="background: var(--bg); padding: 16px; border-radius: 10px; grid-column: span 2;">
                            <div style="font-size: 12px; color: var(--gray); margin-bottom: 4px;">Status</div>
                            <span class="status-badge ${guvohnomaStatusStyles[g.status] || 'info'}">${g.status}</span>
                        </div>
                    </div>
                    ${g.desc ? `<div style="background: var(--bg); padding: 16px; border-radius: 10px; margin-bottom: 20px;">
                        <div style="font-size: 12px; color: var(--gray); margin-bottom: 8px;">Izoh</div>
                        <p style="margin: 0; color: var(--dark); font-size: 14px;">${g.desc}</p>
                    </div>` : ''}
                    <div style="background: var(--bg); padding: 16px; border-radius: 10px;">
                        <div style="font-size: 14px; font-weight: 600; color: var(--dark); margin-bottom: 12px;">
                            <i class="fas fa-paperclip" style="color: #059669; margin-right: 8px;"></i>Hujjatlar (${g.files ? g.files.length : 0})
                        </div>
                        ${filesHtml}
                    </div>
                </div>
                <div class="premium-form-footer">
                    <button class="btn btn-outline" onclick="closeModal('viewGuvohnomaModal')">
                        <i class="fas fa-times"></i>
                        Yopish
                    </button>
                    <button class="btn btn-primary" onclick="closeModal('viewGuvohnomaModal'); editGuvohnomaFromId('${id}')" style="background: linear-gradient(135deg, #059669 0%, #047857 100%);">
                        <i class="fas fa-edit"></i>
                        Tahrirlash
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(viewModal);
        openModal('viewGuvohnomaModal');
    };

    window.editGuvohnoma = function(btn) {
        const tr = btn.closest('tr');
        const id = tr.getAttribute('data-guvohnoma-id');
        openGuvohnomaModal(id);
    };

    window.editGuvohnomaFromId = function(id) {
        openGuvohnomaModal(id);
    };

    window.deleteGuvohnoma = function(btn) {
        if (!confirm('Bu guvohnomani o\'chirishni tasdiqlaysizmi?')) return;

        const tr = btn.closest('tr');
        const id = tr.getAttribute('data-guvohnoma-id');
        let guvohnomalar = getGuvohnomalarFromStorage();
        guvohnomalar = guvohnomalar.filter(g => g.id !== id);
        saveGuvohnomalarToStorage(guvohnomalar);
        renderGuvohnomalar();
        alert('Guvohnoma o\'chirildi!');
    };

    window.downloadGuvohnomaFile = function(fileName) {
        alert(`"${fileName}" faylini yuklab olish.\n\n(Eslatma: Haqiqiy yuklab olish uchun server kerak)`);
    };

    // Guvohnoma file upload handlers
    const guvohnomaFileUpload = document.getElementById('guvohnomaFileUpload');
    const guvohnomaFileInput = document.getElementById('guvohnomaFileInput');

    if (guvohnomaFileUpload && guvohnomaFileInput) {
        guvohnomaFileUpload.addEventListener('click', function() {
            guvohnomaFileInput.click();
        });

        guvohnomaFileUpload.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });

        guvohnomaFileUpload.addEventListener('dragleave', function() {
            this.classList.remove('dragover');
        });

        guvohnomaFileUpload.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            handleGuvohnomaFiles(e.dataTransfer.files);
        });

        guvohnomaFileInput.addEventListener('change', function() {
            handleGuvohnomaFiles(this.files);
        });
    }

    function handleGuvohnomaFiles(files) {
        const maxSize = 10 * 1024 * 1024;
        const allowedTypes = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];

        for (let file of files) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (file.size > maxSize) {
                alert(`${file.name} fayli 10MB dan katta!`);
                continue;
            }
            if (!allowedTypes.includes(ext)) {
                alert(`${file.name} fayli ruxsat etilgan formatda emas!`);
                continue;
            }

            const fileObj = {
                name: file.name,
                size: formatFileSize(file.size),
                type: ext
            };

            if (!guvohnomaUploadedFiles.find(f => f.name === file.name)) {
                guvohnomaUploadedFiles.push(fileObj);
                addGuvohnomaFileToList(fileObj);
            }
        }
    }

    function addGuvohnomaFileToList(file) {
        const uploadedFilesDiv = document.getElementById('guvohnomaUploadedFiles');
        if (!uploadedFilesDiv) return;

        let iconClass = 'fa fa-file';
        let iconColor = 'var(--gray)';
        if (file.type === 'pdf') { iconClass = 'fas fa-file-pdf'; iconColor = '#ef4444'; }
        else if (['doc', 'docx'].includes(file.type)) { iconClass = 'fas fa-file-word'; iconColor = '#2563eb'; }
        else if (['jpg', 'jpeg', 'png'].includes(file.type)) { iconClass = 'fas fa-file-image'; iconColor = '#10b981'; }

        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <div class="file-icon"><i class="${iconClass}" style="color: ${iconColor};"></i></div>
            <div class="file-info">
                <div class="file-name">${file.name}</div>
                <div class="file-size">${file.size}</div>
            </div>
            <button class="file-remove" onclick="removeGuvohnomaFile(this, '${file.name}')">
                <i class="fas fa-times"></i>
            </button>
        `;

        uploadedFilesDiv.appendChild(fileItem);
    }

    window.removeGuvohnomaFile = function(btn, fileName) {
        btn.closest('.uploaded-file-item').remove();
        guvohnomaUploadedFiles = guvohnomaUploadedFiles.filter(f => f.name !== fileName);
    };

    // Initialize Guvohnomalar
    renderGuvohnomalar();

    // =====================
    // JOBS (Ishlar) helper for statistics
    // =====================

    function getJobsFromStorage() {
        const cards = document.querySelectorAll('.kanban-card');
        const jobs = [];
        cards.forEach((card, index) => {
            jobs.push({
                id: card.getAttribute('data-job-id') || `ISH-${String(index + 1).padStart(3, '0')}`,
                title: card.getAttribute('data-job-title') || '',
                client: card.getAttribute('data-job-client') || '',
                status: card.getAttribute('data-job-status') || '',
                priority: card.getAttribute('data-job-priority') || '',
                type: card.getAttribute('data-job-type') || '',
                amount: card.getAttribute('data-job-amount') || '',
                date: card.getAttribute('data-job-date') || '',
                assignee: card.getAttribute('data-job-assignee') || ''
            });
        });
        return jobs;
    }

    // =====================
    // STATISTIKA (Statistics) Section
    // =====================

    let statChart = null;
    let typeChart = null;
    let arizaStatusChart = null;

    function updateStatistics() {
        const filter = document.getElementById('statFilter')?.value || 'month';

        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();
        const jobs = getJobsFromStorage();

        const now = new Date();
        let startDate;

        if (filter === 'month') {
            startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        } else if (filter === 'quarter') {
            const quarter = Math.floor(now.getMonth() / 3);
            startDate = new Date(now.getFullYear(), quarter * 3, 1);
        } else {
            startDate = new Date(now.getFullYear(), 0, 1);
        }

        const filteredArizalar = arizalar.filter(a => new Date(a.date) >= startDate);
        const filteredGuvohnomalar = guvohnomalar.filter(g => new Date(g.date) >= startDate);
        const completedJobs = jobs.filter(j => j.status === 'Yakunlangan').length;
        const totalJobs = jobs.length;

        const statJobsCompleted = document.getElementById('statJobsCompleted');
        const statSuccessRate = document.getElementById('statSuccessRate');
        const statTotalArizalar = document.getElementById('statTotalArizalar');
        const statTotalContracts = document.getElementById('statTotalContracts');

        if (statJobsCompleted) statJobsCompleted.textContent = completedJobs;
        if (statSuccessRate) statSuccessRate.textContent = totalJobs > 0 ? Math.round((completedJobs / totalJobs) * 100) + '%' : '0%';
        if (statTotalArizalar) statTotalArizalar.textContent = filteredArizalar.length;
        if (statTotalContracts) statTotalContracts.textContent = filteredGuvohnomalar.length;

        updateStatChart(filteredArizalar, filter);
        updateTypeChart(arizalar, guvohnomalar, jobs);
        updateArizaStatusChart(arizalar);
        updateUpcomingDeadlines(arizalar, guvohnomalar);
    }

    function updateStatChart(arizalar, filter) {
        const ctx = document.getElementById('statChart');
        if (!ctx) return;

        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
        const now = new Date();

        let labels = [];
        let data = [];

        if (filter === 'month') {
            const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
            for (let i = 1; i <= daysInMonth; i++) {
                labels.push(i);
            }
            const counts = new Array(daysInMonth).fill(0);
            arizalar.forEach(a => {
                const date = new Date(a.date);
                if (date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()) {
                    counts[date.getDate() - 1]++;
                }
            });
            data = counts;
        } else if (filter === 'quarter') {
            const quarter = Math.floor(now.getMonth() / 3);
            for (let i = 0; i < 3; i++) {
                labels.push(months[quarter * 3 + i]);
            }
            const counts = [0, 0, 0];
            arizalar.forEach(a => {
                const date = new Date(a.date);
                if (Math.floor(date.getMonth() / 3) === quarter && date.getFullYear() === now.getFullYear()) {
                    counts[date.getMonth() % 3]++;
                }
            });
            data = counts;
        } else {
            for (let i = 0; i <= now.getMonth(); i++) {
                labels.push(months[i]);
            }
            const counts = new Array(now.getMonth() + 1).fill(0);
            arizalar.forEach(a => {
                const date = new Date(a.date);
                if (date.getFullYear() === now.getFullYear()) {
                    counts[date.getMonth()]++;
                }
            });
            data = counts;
        }

        if (statChart) {
            statChart.data.labels = labels;
            statChart.data.datasets[0].data = data;
            statChart.update();
        } else {
            statChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Arizalar soni',
                        data: data,
                        borderColor: '#c9a84c',
                        backgroundColor: 'rgba(201, 168, 76, 0.1)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#c9a84c',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
        }
    }

    function updateTypeChart(arizalar, guvohnomalar, jobs) {
        const ctx = document.getElementById('typeChart');
        if (!ctx) return;

        const arizaTypes = {};
        arizalar.forEach(a => {
            arizaTypes[a.type] = (arizaTypes[a.type] || 0) + 1;
        });

        guvohnomalar.forEach(g => {
            arizaTypes[g.type] = (arizaTypes[g.type] || 0) + 1;
        });

        jobs.forEach(j => {
            arizaTypes[j.type] = (arizaTypes[j.type] || 0) + 1;
        });

        const labels = Object.keys(arizaTypes);
        const data = Object.values(arizaTypes);
        const colors = [
            '#c9a84c', '#8b5cf6', '#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#ec4899'
        ];

        if (typeChart) {
            typeChart.data.labels = labels;
            typeChart.data.datasets[0].data = data;
            typeChart.update();
        } else {
            typeChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: labels,
                    datasets: [{
                        data: data,
                        backgroundColor: colors.slice(0, labels.length),
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'right',
                            labels: { boxWidth: 12, padding: 15 }
                        }
                    }
                }
            });
        }
    }

    function updateArizaStatusChart(arizalar) {
        const ctx = document.getElementById('arizaStatusChart');
        if (!ctx) return;

        const statuses = {
            'Yangi': 0,
            'Ko\'rib chiqilmoqda': 0,
            'Tasdiqlangan': 0,
            'Bekor qilingan': 0
        };

        arizalar.forEach(a => {
            if (statuses.hasOwnProperty(a.status)) {
                statuses[a.status]++;
            }
        });

        if (arizaStatusChart) {
            arizaStatusChart.data.datasets[0].data = Object.values(statuses);
            arizaStatusChart.update();
        } else {
            arizaStatusChart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: Object.keys(statuses),
                    datasets: [{
                        data: Object.values(statuses),
                        backgroundColor: ['#3b82f6', '#f59e0b', '#10b981', '#ef4444'],
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
        }
    }

    function updateUpcomingDeadlines(arizalar, guvohnomalar) {
        const container = document.getElementById('upcomingDeadlines');
        if (!container) return;

        const now = new Date();
        const twoWeeksLater = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

        const items = [];

        arizalar.filter(a => {
            const date = new Date(a.date);
            return date >= now && date <= twoWeeksLater;
        }).forEach(a => {
            items.push({
                type: 'ariza',
                title: a.title,
                client: a.client,
                date: a.date,
                priority: a.status === 'Yangi' ? 'high' : 'normal'
            });
        });

        guvohnomalar.filter(g => {
            const date = new Date(g.date);
            return date >= now && date <= twoWeeksLater;
        }).forEach(g => {
            items.push({
                type: 'guvohnoma',
                title: g.type,
                client: g.client,
                date: g.date,
                priority: g.status === 'Kutilmoqda' ? 'high' : 'normal'
            });
        });

        items.sort((a, b) => new Date(a.date) - new Date(b.date));

        if (items.length === 0) {
            container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 40px;">Yaqin muddatlar yo\'q</p>';
            return;
        }

        container.innerHTML = items.slice(0, 5).map(item => {
            const date = new Date(item.date);
            const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
            const dateStr = date.getDate() + ' ' + months[date.getMonth()];
            const borderColor = item.priority === 'high' ? '#ef4444' : '#c9a84c';
            const icon = item.type === 'ariza' ? 'fa-file-alt' : 'fa-stamp';

            return `<div style="display: flex; gap: 12px; padding: 14px; background: var(--bg); border-radius: 10px; margin-bottom: 10px; border-left: 4px solid ${borderColor};">
                <div style="width: 40px; height: 40px; background: rgba(201,168,76,0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                    <i class="fas ${icon}" style="color: #c9a84c;"></i>
                </div>
                <div style="flex: 1;">
                    <div style="font-weight: 600; color: var(--dark); font-size: 13px;">${item.title}</div>
                    <div style="color: var(--gray); font-size: 12px;">${item.client}</div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 600; color: var(--dark); font-size: 12px;">${dateStr}</div>
                    <div style="color: var(--gray); font-size: 11px;">${item.type === 'ariza' ? 'Ariza' : 'Guvohnoma'}</div>
                </div>
            </div>`;
        }).join('');
    }

    window.exportStatistics = function() {
        const filter = document.getElementById('statFilter')?.value || 'month';
        let period = 'Bu oy';
        if (filter === 'quarter') period = 'Oxirgi chorak';
        if (filter === 'year') period = 'Bu yil';

        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();
        const jobs = getJobsFromStorage();

        const completedJobs = jobs.filter(j => j.status === 'Yakunlangan').length;
        const totalJobs = jobs.length;
        const successRate = totalJobs > 0 ? Math.round((completedJobs / totalJobs) * 100) : 0;

        let report = `ALIJANOVA STATISTIKA HISOBOTI\n`;
        report += `${'='.repeat(40)}\n`;
        report += `Davr: ${period}\n`;
        report += `Sana: ${new Date().toLocaleDateString('uz-UZ')}\n\n`;

        report += `ASOSIY KO'RSATKICHLAR:\n`;
        report += `-`.repeat(30) + `\n`;
        report += `Bajarilgan ishlar: ${completedJobs}\n`;
        report += `Jami ishlar: ${totalJobs}\n`;
        report += `G'alaba darajasi: ${successRate}%\n`;
        report += `Jami arizalar: ${arizalar.length}\n`;
        report += `Jami guvohnomalar: ${guvohnomalar.length}\n\n`;

        report += `ARIZALAR HOLATI:\n`;
        report += `-`.repeat(30) + `\n`;
        report += `Yangi: ${arizalar.filter(a => a.status === 'Yangi').length}\n`;
        report += `Ko'rib chiqilmoqda: ${arizalar.filter(a => a.status === 'Ko\'rib chiqilmoqda').length}\n`;
        report += `Tasdiqlangan: ${arizalar.filter(a => a.status === 'Tasdiqlangan').length}\n`;
        report += `Bekor qilingan: ${arizalar.filter(a => a.status === 'Bekor qilingan').length}\n\n`;

        report += `GUVOHNOMALAR HOLATI:\n`;
        report += `-`.repeat(30) + `\n`;
        report += `Faol: ${guvohnomalar.filter(g => g.status === 'Faol').length}\n`;
        report += `Kutilmoqda: ${guvohnomalar.filter(g => g.status === 'Kutilmoqda').length}\n`;
        report += `Bekor qilingan: ${guvohnomalar.filter(g => g.status === 'Bekor qilingan').length}\n`;

        const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `statistika_${new Date().toISOString().split('T')[0]}.txt`;
        link.click();

        alert('Statistika yuklab olindi!');
    };

    // Initialize Statistics when page loads
    setTimeout(() => {
        if (typeof Chart === 'undefined') {
            console.log('Chart.js not loaded');
        } else {
            updateStatistics();
        }
    }, 500);

    // Re-update statistics when navigating to the page
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-statistika' && mutation.target.classList.contains('active')) {
                updateStatistics();
            }
        });
    });

    const statSection = document.getElementById('section-statistika');
    if (statSection) {
        observer.observe(statSection, { attributes: true, attributeFilter: ['class'] });
    }

    // =====================
    // KALENDAR (Calendar) Section
    // =====================

    let currentMonth = new Date().getMonth();
    let currentYear = new Date().getFullYear();

    const eventTypeConfig = {
        'meeting': { icon: 'fa-handshake', color: '#3b82f6', label: 'Uchrashuv' },
        'court': { icon: 'fa-gavel', color: '#ef4444', label: 'Sud majlisi' },
        'deadline': { icon: 'fa-clock', color: '#f59e0b', label: 'Muddat' },
        'reminder': { icon: 'fa-bell', color: '#8b5cf6', label: 'Eslatma' },
        'ariza': { icon: 'fa-file-alt', color: '#c9a84c', label: 'Ariza' },
        'guvohnoma': { icon: 'fa-stamp', color: '#10b981', label: 'Guvohnoma' },
        'other': { icon: 'fa-calendar', color: '#6b7280', label: 'Boshqa' }
    };

    function getEventsFromStorage() {
        const stored = localStorage.getItem('alijanova_events');
        if (stored) return JSON.parse(stored);
        return [
            { id: '1', title: 'Sud majlisi', date: '2026-04-17', time: '10:00', type: 'court', client: 'Toshkent sud', desc: 'Mulk huquqi ishi', color: '#ef4444' },
            { id: '2', title: 'Mijoz uchrashuvi', date: '2026-04-17', time: '14:00', type: 'meeting', client: 'Nodira Saidova', desc: 'Maslahat uchrashuvi', color: '#3b82f6' },
            { id: '3', title: 'Shartnoma muddati', date: '2026-04-20', time: '17:00', type: 'deadline', client: '"Sanoat" MChJ', desc: 'Ijara shartnomasi', color: '#f59e0b' },
            { id: '4', title: 'Ariza ko\'rib chiqish', date: '2026-04-18', time: '11:00', type: 'ariza', client: 'Karimov Botir', desc: 'Ish haqlari talabi', color: '#c9a84c' }
        ];
    }

    function saveEventsToStorage(events) {
        localStorage.setItem('alijanova_events', JSON.stringify(events));
    }

    window.renderCalendar = function() {
        const calendarGrid = document.getElementById('calendarGrid');
        if (!calendarGrid) return;

        const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
        const monthTitle = document.getElementById('calendarMonthTitle');
        if (monthTitle) monthTitle.textContent = `${months[currentMonth]} ${currentYear}`;

        const events = getEventsFromStorage();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const startDayOfWeek = (firstDay.getDay() + 6) % 7;
        const daysInMonth = lastDay.getDate();

        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();

        let html = `
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Du</div>
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Se</div>
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Ch</div>
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Pa</div>
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Ju</div>
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Sh</div>
            <div style="font-size: 11px; font-weight: 600; color: var(--gray); padding: 8px;">Ya</div>
        `;

        for (let i = 0; i < startDayOfWeek; i++) {
            const prevDay = new Date(currentYear, currentMonth, -startDayOfWeek + i + 1);
            html += `<div style="padding: 12px; font-size: 13px; color: var(--gray-light);">${prevDay.getDate()}</div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentYear, currentMonth, day);
            const dateStr = date.toISOString().split('T')[0];
            const isToday = date.getTime() === today.getTime();
            const isPast = date < today;

            const dayEvents = events.filter(e => e.date === dateStr);
            const dayArizalar = arizalar.filter(a => a.date === dateStr);
            const dayGuvohnomalar = guvohnomalar.filter(g => g.date === dateStr);

            const hasEvents = dayEvents.length > 0 || dayArizalar.length > 0 || dayGuvohnomalar.length > 0;

            let bgStyle = '';
            if (isToday) bgStyle = 'background: var(--primary); color: var(--dark); border-radius: 8px; font-weight: 600;';
            else if (isPast) bgStyle = 'color: var(--gray-light);';

            let eventsHtml = '';
            if (hasEvents && !isPast) {
                const allDayEvents = [...dayEvents, ...dayArizalar.map(a => ({...a, type: 'ariza', title: a.title, time: '00:00'})), ...dayGuvohnomalar.map(g => ({...g, type: 'guvohnoma', title: g.type, time: '00:00'}))];
                eventsHtml = allDayEvents.slice(0, 3).map(e => {
                    const config = eventTypeConfig[e.type] || eventTypeConfig.other;
                    return `<div style="position: absolute; bottom: 2px; left: 2px; right: 2px; height: 4px; background: ${config.color}; border-radius: 2px;"></div>`;
                }).join('');
            }

            html += `
                <div style="position: relative; padding: 12px; font-size: 13px; color: ${isPast ? 'var(--gray-light)' : 'var(--dark)'}; cursor: pointer; ${bgStyle}" onclick="showDayEvents('${dateStr}')">
                    ${day}
                    ${eventsHtml}
                </div>
            `;
        }

        calendarGrid.innerHTML = html;
        renderTodayEvents();
        renderUpcomingEvents();
    }

    window.changeMonth = function(delta) {
        currentMonth += delta;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        } else if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    }

    // Dashboard Calendar Functions
    let dashboardMonth = new Date().getMonth();
    let dashboardYear = new Date().getFullYear();

    window.renderDashboardCalendar = function() {
        const calendarDays = document.getElementById('calendarDays');
        const currentMonthSpan = document.getElementById('currentMonth');
        if (!calendarDays) return;

        const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
        if (currentMonthSpan) currentMonthSpan.textContent = `${months[dashboardMonth]} ${dashboardYear}`;

        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const firstDay = new Date(dashboardYear, dashboardMonth, 1);
        const lastDay = new Date(dashboardYear, dashboardMonth + 1, 0);
        const startDayOfWeek = (firstDay.getDay() + 6) % 7;
        const daysInMonth = lastDay.getDate();

        let html = '';

        for (let i = 0; i < startDayOfWeek; i++) {
            const prevDay = new Date(dashboardYear, dashboardMonth, -startDayOfWeek + i + 1);
            html += `<div style="padding: 8px; font-size: 12px; color: var(--gray-light); text-align: center;">${prevDay.getDate()}</div>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(dashboardYear, dashboardMonth, day);
            const dateStr = date.toISOString().split('T')[0];
            const isToday = date.getTime() === today.getTime();
            const isPast = date < today;

            const dayEvents = events.filter(e => e.date === dateStr);
            const dayArizalar = arizalar.filter(a => a.date === dateStr);
            const hasEvents = dayEvents.length > 0 || dayArizalar.length > 0;

            let bgStyle = '';
            let textColor = 'var(--dark)';
            if (isToday) {
                bgStyle = 'background: var(--primary); border-radius: 8px; font-weight: 600; color: white;';
                textColor = 'white';
            } else if (isPast) {
                textColor = 'var(--gray-light)';
            }

            let dotHtml = '';
            if (hasEvents && !isPast) {
                const colors = [];
                if (dayEvents.length > 0) colors.push('#3b82f6');
                if (dayArizalar.length > 0) colors.push('#10b981');
                dotHtml = '<div style="position: absolute; bottom: 4px; left: 50%; transform: translateX(-50%); display: flex; gap: 2px;">' +
                    colors.map(c => `<span style="width: 5px; height: 5px; background: ${c}; border-radius: 50%;"></span>`).join('') +
                    '</div>';
            }

            html += `
                <div style="position: relative; padding: 8px; font-size: 12px; color: ${textColor}; text-align: center; cursor: pointer; ${bgStyle}" onclick="showDashboardDayEvents('${dateStr}')">
                    ${day}
                    ${dotHtml}
                </div>
            `;
        }

        calendarDays.innerHTML = html;
        renderDashboardUpcomingEvents();
    }

    window.changeDashboardMonth = function(delta) {
        dashboardMonth += delta;
        if (dashboardMonth > 11) {
            dashboardMonth = 0;
            dashboardYear++;
        } else if (dashboardMonth < 0) {
            dashboardMonth = 11;
            dashboardYear--;
        }
        renderDashboardCalendar();
    }

    window.renderDashboardUpcomingEvents = function() {
        const container = document.querySelector('.upcoming-events');
        if (!container) return;

        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const weekLater = new Date(today);
        weekLater.setDate(weekLater.getDate() + 14);

        const upcomingEvents = [...events, ...arizalar.map(a => ({...a, type: 'ariza', title: a.title}))].filter(e => {
            if (!e.date) return false;
            const eventDate = new Date(e.date);
            eventDate.setHours(0, 0, 0, 0);
            return eventDate >= today && eventDate <= weekLater;
        }).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 3);

        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

        if (upcomingEvents.length === 0) {
            container.innerHTML = '<h4>Yaqin voqealar</h4><p style="color: var(--gray); text-align: center; padding: 20px;">Yaqin voqealar yoq</p>';
            return;
        }

        container.innerHTML = '<h4>Yaqin voqealar</h4>' + upcomingEvents.map(event => {
            const config = eventTypeConfig[event.type] || eventTypeConfig.other;
            const date = new Date(event.date);
            const dateStr = `${date.getDate()} ${months[date.getMonth()]}`;
            return `
                <div class="event-item" style="cursor: pointer;" onclick="navigateToPage('kalendar')">
                    <div class="event-date">
                        <span class="day">${date.getDate()}</span>
                        <span class="month">${months[date.getMonth()]}</span>
                    </div>
                    <div class="event-info">
                        <p>${escapeHtml(event.title || event.client)}</p>
                        <span>${event.time || '09:00'}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.showDashboardDayEvents = function(dateStr) {
        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
        const date = new Date(dateStr);
        const dateFormatted = `${date.getDate()} ${months[date.getMonth()]}`;

        const dayEvents = events.filter(e => e.date === dateStr);
        const dayArizalar = arizalar.filter(a => a.date === dateStr);
        const allEvents = [...dayEvents, ...dayArizalar.map(a => ({...a, type: 'ariza', title: a.title}))];

        if (allEvents.length === 0) {
            alert(dateFormatted + ' kuni voqealar yoq');
            return;
        }

        const listHtml = allEvents.map(e => {
            const config = eventTypeConfig[e.type] || eventTypeConfig.other;
            return '<div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--bg); border-radius: 8px; margin-bottom: 8px;"><span style="width: 10px; height: 10px; background: ' + config.color + '; border-radius: 50%;"></span><div><div style="font-weight: 600;">' + escapeHtml(e.title) + '</div><div style="font-size: 12px; color: var(--gray);">' + (e.time || '09:00') + '</div></div></div>';
        }).join('');

        document.getElementById('dashboardDayEventsContent').innerHTML = '<div style="padding: 20px;"><h3 style="margin: 0 0 16px;">' + dateFormatted + '</h3>' + listHtml + '<button class="btn btn-primary" style="width: 100%; margin-top: 12px;" onclick="closeModal(\'dashboardDayEventsModal\'); navigateToPage(\'kalendar\')"><i class="fas fa-calendar"></i> Kalendarga otish</button></div>';
        openModal('dashboardDayEventsModal');
    }

    // Initialize dashboard calendar
    renderDashboardCalendar();

    function renderTodayEvents() {
        const container = document.getElementById('todayEventsList');
        if (!container) return;

        const today = new Date().toISOString().split('T')[0];
        const todayTitle = document.getElementById('todayEventsTitle');
        if (todayTitle) {
            const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
            todayTitle.textContent = `${new Date().getDate()} ${months[new Date().getMonth()]}`;
        }

        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();

        const todayEvents = events.filter(e => e.date === today).sort((a, b) => a.time.localeCompare(b.time));
        const todayArizalar = arizalar.filter(a => a.date === today);
        const todayGuvohnomalar = guvohnomalar.filter(g => g.date === today);

        const allTodayEvents = [
            ...todayEvents.map(e => ({...e, eventType: e.type})),
            ...todayArizalar.map(a => ({...a, type: 'ariza', time: '09:00', eventType: 'ariza', title: a.title, client: a.client})),
            ...todayGuvohnomalar.map(g => ({...g, type: 'guvohnoma', time: '10:00', eventType: 'guvohnoma', title: g.type, client: g.client}))
        ].sort((a, b) => a.time.localeCompare(b.time));

        if (allTodayEvents.length === 0) {
            container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 20px;">Bugungi voqealar yo\'q</p>';
            return;
        }

        container.innerHTML = allTodayEvents.map((event, index) => {
            const config = eventTypeConfig[event.type] || eventTypeConfig.other;
            const eventKey = event.id ? `event_${event.id}` : `ariza_${event.id || index}`;
            return `
                <div style="display: flex; gap: 12px; padding: 14px; background: var(--bg); border-radius: 10px; border-left: 4px solid ${config.color}; cursor: pointer;" onclick="showEventDetail('${eventKey}')">
                    <div style="width: 44px; text-align: center;">
                        <span style="display: block; font-size: 18px; font-weight: 700; color: ${config.color};">${event.time}</span>
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                            <i class="fas ${config.icon}" style="font-size: 12px; color: ${config.color};"></i>
                            <span style="font-size: 11px; color: ${config.color}; font-weight: 500;">${config.label}</span>
                        </div>
                        <div style="font-weight: 600; color: var(--dark); font-size: 13px;">${event.title}</div>
                        <div style="font-size: 12px; color: var(--gray);">${event.client || ''}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    function renderUpcomingEvents() {
        const container = document.getElementById('upcomingEventsList');
        if (!container) return;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const weekLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();

        const upcomingEvents = [
            ...events.map(e => ({...e, sortDate: new Date(e.date)})),
            ...arizalar.map(a => ({...a, type: 'ariza', time: '09:00', sortDate: new Date(a.date), title: a.title})),
            ...guvohnomalar.map(g => ({...g, type: 'guvohnoma', time: '10:00', sortDate: new Date(g.date), title: g.type}))
        ].filter(e => {
            const eventDate = new Date(e.date);
            eventDate.setHours(0, 0, 0, 0);
            return eventDate >= today && eventDate <= weekLater;
        }).sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5);

        if (upcomingEvents.length === 0) {
            container.innerHTML = '<p style="color: var(--gray); text-align: center; padding: 20px;">Yaqin voqealar yo\'q</p>';
            return;
        }

        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

        container.innerHTML = upcomingEvents.map((event, index) => {
            const config = eventTypeConfig[event.type] || eventTypeConfig.other;
            const date = new Date(event.date);
            const dateStr = `${date.getDate()} ${months[date.getMonth()]}`;
            const eventKey = event.id ? `event_${event.id}` : `ariza_${event.id || index}`;

            return `
                <div style="display: flex; gap: 12px; padding: 12px; background: var(--bg); border-radius: 10px; cursor: pointer;" onclick="showEventDetail('${eventKey}')">
                    <div style="width: 40px; height: 40px; background: ${config.color}20; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                        <i class="fas ${config.icon}" style="color: ${config.color}; font-size: 14px;"></i>
                    </div>
                    <div style="flex: 1;">
                        <div style="font-weight: 600; color: var(--dark); font-size: 13px;">${event.title}</div>
                        <div style="font-size: 12px; color: var(--gray);">${event.client || ''}</div>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-weight: 600; color: var(--dark); font-size: 12px;">${dateStr}</div>
                        <div style="font-size: 11px; color: var(--gray);">${event.time}</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.showDayEvents = function(dateStr) {
        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();

        const dayEvents = events.filter(e => e.date === dateStr);
        const dayArizalar = arizalar.filter(a => a.date === dateStr);
        const dayGuvohnomalar = guvohnomalar.filter(g => g.date === dateStr);

        const allEvents = [
            ...dayEvents,
            ...dayArizalar.map(a => ({...a, type: 'ariza', time: '09:00', title: a.title})),
            ...dayGuvohnomalar.map(g => ({...g, type: 'guvohnoma', time: '10:00', title: g.type}))
        ];

        if (allEvents.length === 0) {
            alert('Bu kunda voqealar yo\'q');
            return;
        }

        const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
        const date = new Date(dateStr);
        const dateTitle = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;

        const eventsHtml = allEvents.sort((a, b) => a.time.localeCompare(b.time)).map((event, index) => {
            const config = eventTypeConfig[event.type] || eventTypeConfig.other;
            const eventKey = event.id ? `event_${event.id}` : `ariza_${event.id || index}`;
            return `
                <div style="display: flex; gap: 12px; padding: 14px; background: var(--bg); border-radius: 10px; margin-bottom: 10px; border-left: 4px solid ${config.color}; cursor: pointer;" onclick="showEventDetail('${eventKey}')">
                    <div style="width: 50px; text-align: center;">
                        <span style="display: block; font-size: 16px; font-weight: 700; color: ${config.color};">${event.time}</span>
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                            <i class="fas ${config.icon}" style="font-size: 12px; color: ${config.color};"></i>
                            <span style="font-size: 11px; color: ${config.color}; font-weight: 500;">${config.label}</span>
                        </div>
                        <div style="font-weight: 600; color: var(--dark);">${event.title}</div>
                        <div style="font-size: 12px; color: var(--gray);">${event.client || event.desc || ''}</div>
                    </div>
                </div>
            `;
        }).join('');

        const detailModal = document.getElementById('eventDetailModal');
        const detailContent = document.getElementById('eventDetailContent');

        detailContent.innerHTML = `
            <div style="background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%); padding: 24px; border-radius: 16px 16px 0 0; text-align: center;">
                <i class="fas fa-calendar" style="font-size: 32px; color: var(--dark); margin-bottom: 8px;"></i>
                <h3 style="color: var(--dark); margin: 0;">${dateTitle}</h3>
                <p style="color: rgba(0,0,0,0.6); margin: 4px 0 0;">${allEvents.length} ta voqea</p>
            </div>
            <div style="padding: 20px; max-height: 400px; overflow-y: auto;">
                ${eventsHtml}
            </div>
            <div style="padding: 16px 20px; border-top: 1px solid var(--border); display: flex; gap: 12px;">
                <button class="btn btn-outline" style="flex: 1;" onclick="closeModal('eventDetailModal')">Yopish</button>
                <button class="btn btn-primary" style="flex: 1;" onclick="closeModal('eventDetailModal'); openEventModal(null, '${dateStr}')"><i class="fas fa-plus"></i> Qo'shish</button>
            </div>
        `;

        openModal('eventDetailModal');
    }

    window.showEventDetail = function(eventKey) {
        const events = getEventsFromStorage();
        const arizalar = getArizalarFromStorage();
        const guvohnomalar = getGuvohnomalarFromStorage();

        let event = null;
        const [type, id] = eventKey.split('_');

        if (type === 'event') {
            event = events.find(e => e.id === id);
        } else if (type === 'ariza') {
            event = arizalar.find(a => a.id === id);
            if (event) event.type = 'ariza';
        } else if (type === 'guvohnoma') {
            event = guvohnomalar.find(g => g.id === id);
            if (event) event.type = 'guvohnoma';
        }

        if (!event) return;

        const config = eventTypeConfig[event.type] || eventTypeConfig.other;
        const months = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
        const date = new Date(event.date);
        const dateStr = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;

        const detailModal = document.getElementById('eventDetailModal');
        const detailContent = document.getElementById('eventDetailContent');

        detailContent.innerHTML = `
            <div style="background: linear-gradient(135deg, ${config.color} 0%, ${config.color}cc 100%); padding: 24px; border-radius: 16px 16px 0 0; text-align: center;">
                <i class="fas ${config.icon}" style="font-size: 32px; color: white; margin-bottom: 8px;"></i>
                <h3 style="color: white; margin: 0;">${event.title}</h3>
                <p style="color: rgba(255,255,255,0.8); margin: 4px 0 0;">${config.label}</p>
            </div>
            <div style="padding: 20px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px;">
                        <div style="font-size: 11px; color: var(--gray); margin-bottom: 4px;">Sana</div>
                        <div style="font-weight: 600; color: var(--dark);">${dateStr}</div>
                    </div>
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px;">
                        <div style="font-size: 11px; color: var(--gray); margin-bottom: 4px;">Vaqt</div>
                        <div style="font-weight: 600; color: var(--dark);">${event.time || 'Belgilanmagan'}</div>
                    </div>
                    ${event.client ? `
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px; grid-column: span 2;">
                        <div style="font-size: 11px; color: var(--gray); margin-bottom: 4px;">Mijoz</div>
                        <div style="font-weight: 600; color: var(--dark);">${event.client}</div>
                    </div>
                    ` : ''}
                    ${event.desc ? `
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px; grid-column: span 2;">
                        <div style="font-size: 11px; color: var(--gray); margin-bottom: 4px;">Izoh</div>
                        <div style="font-weight: 500; color: var(--dark);">${event.desc}</div>
                    </div>
                    ` : ''}
                </div>
            </div>
            <div style="padding: 16px 20px; border-top: 1px solid var(--border); display: flex; gap: 12px;">
                <button class="btn btn-outline" style="flex: 1;" onclick="closeModal('eventDetailModal')">Yopish</button>
                ${type === 'event' ? `<button class="btn btn-danger" style="flex: 1;" onclick="deleteEvent('${id}'); closeModal('eventDetailModal')"><i class="fas fa-trash"></i> O'chirish</button>` : ''}
            </div>
        `;

        openModal('eventDetailModal');
    }

    window.openEventModal = function(eventId = null, defaultDate = null) {
        const modal = document.getElementById('eventModal');
        const title = document.getElementById('eventModalTitle');
        const idInput = document.getElementById('eventId');
        const titleInput = document.getElementById('eventTitle');
        const dateInput = document.getElementById('eventDate');
        const timeInput = document.getElementById('eventTime');
        const typeSelect = document.getElementById('eventType');
        const clientInput = document.getElementById('eventClient');
        const descInput = document.getElementById('eventDesc');

        if (eventId) {
            const events = getEventsFromStorage();
            const event = events.find(e => e.id === eventId);
            if (event) {
                title.textContent = 'Voqea tahrirlash';
                idInput.value = event.id;
                titleInput.value = event.title;
                dateInput.value = event.date;
                timeInput.value = event.time || '09:00';
                typeSelect.value = event.type;
                clientInput.value = event.client || '';
                descInput.value = event.desc || '';
            }
        } else {
            title.textContent = 'Yangi voqea';
            idInput.value = '';
            titleInput.value = '';
            dateInput.value = defaultDate || new Date().toISOString().split('T')[0];
            timeInput.value = '09:00';
            typeSelect.value = 'meeting';
            clientInput.value = '';
            descInput.value = '';
        }

        openModal('eventModal');
    };

    window.saveEvent = function() {
        const idInput = document.getElementById('eventId');
        const titleInput = document.getElementById('eventTitle');
        const dateInput = document.getElementById('eventDate');
        const timeInput = document.getElementById('eventTime');
        const typeSelect = document.getElementById('eventType');
        const clientInput = document.getElementById('eventClient');
        const descInput = document.getElementById('eventDesc');

        if (!titleInput.value.trim() || !dateInput.value) {
            alert('Voqea nomi va sanasi kiritilishi shart!');
            return;
        }

        let events = getEventsFromStorage();
        const config = eventTypeConfig[typeSelect.value] || eventTypeConfig.other;

        const eventData = {
            id: idInput.value || String(Date.now()),
            title: titleInput.value.trim(),
            date: dateInput.value,
            time: timeInput.value || '09:00',
            type: typeSelect.value,
            client: clientInput.value.trim(),
            desc: descInput.value.trim(),
            color: config.color
        };

        if (idInput.value) {
            const index = events.findIndex(e => e.id === idInput.value);
            if (index !== -1) {
                events[index] = eventData;
            }
        } else {
            events.push(eventData);
        }

        saveEventsToStorage(events);
        renderCalendar();
        closeModal('eventModal');
        alert('Voqea muvaffaqiyatli saqlandi!');
    };

    window.deleteEvent = function(eventId) {
        if (!confirm('Bu voqeani o\'chirishni tasdiqlaysizmi?')) return;

        let events = getEventsFromStorage();
        events = events.filter(e => e.id !== eventId);
        saveEventsToStorage(events);
        renderCalendar();
        alert('Voqea o\'chirildi!');
    };

    window.printCalendar = function() {
        window.print();
    };

    // Initialize Calendar
    renderCalendar();

    // Re-render calendar when navigating to the page
    const calendarObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-kalendar' && mutation.target.classList.contains('active')) {
                renderCalendar();
            }
        });
    });

    const kalendarSection = document.getElementById('section-kalendar');
    if (kalendarSection) {
        calendarObserver.observe(kalendarSection, { attributes: true, attributeFilter: ['class'] });
    }

    // =====================
    // TOLOVLAR (Payments) Section
    // =====================

    let tolovUploadedFiles = [];

    const tolovStatusStyles = {
        'To\'langan': 'success',
        'Kutilmoqda': 'warning',
        'Kechikkan': 'danger'
    };

    const tolovTypeConfig = {
        'faktura': { icon: 'fa-file-invoice', color: '#3b82f6' },
        'naqd': { icon: 'fa-money-bill', color: '#10b981' },
        'bank': { icon: 'fa-university', color: '#8b5cf6' },
        'click': { icon: 'fa-mobile-alt', color: '#06b6d4' },
        'payme': { icon: 'fa-mobile-alt', color: '#10b981' }
    };

    function getTolovlarFromStorage() {
        const stored = localStorage.getItem('alijanova_tolovlar');
        if (stored) return JSON.parse(stored);
        return [
            { id: '1', client: '"Sanoat" MChJ', amount: '15 000 000 so\'m', type: 'faktura', date: '2026-04-15', status: 'To\'langan', desc: 'Yuridik xizmatlar uchun to\'lov', files: [{ name: 'chek_001.pdf', size: '0.5 MB', type: 'application/pdf' }] },
            { id: '2', client: 'Saidova Nodira', amount: '5 000 000 so\'m', type: 'click', date: '2026-04-14', status: 'Kutilmoqda', desc: 'Konsalting xizmati', files: [] },
            { id: '3', client: 'Alieva Malika', amount: '8 000 000 so\'m', type: 'bank', date: '2026-04-12', status: 'To\'langan', desc: 'Da\'vo ish bo\'yicha', files: [] },
            { id: '4', client: '"Biznes" MChJ', amount: '12 000 000 so\'m', type: 'faktura', date: '2026-04-10', status: 'Kechikkan', desc: 'Shartnoma bo\'yicha', files: [] }
        ];
    }

    function saveTolovlarToStorage(tolovlar) {
        localStorage.setItem('alijanova_tolovlar', JSON.stringify(tolovlar));
    }

    function updateTolovStats() {
        const tolovlar = getTolovlarFromStorage();

        let jami = 0;
        let tolangan = 0;
        let kutilmoqda = 0;
        let kechikkan = 0;

        tolovlar.forEach(t => {
            const num = parseInt(t.amount.replace(/[^\d]/g, '')) || 0;
            jami += num;
            if (t.status === 'To\'langan') tolangan += num;
            else if (t.status === 'Kutilmoqda') kutilmoqda += num;
            else if (t.status === 'Kechikkan') kechikkan += num;
        });

        const formatSum = (n) => n >= 1000000 ? (n / 1000000).toFixed(1) + 'M' : (n / 1000).toFixed(0) + 'K';

        document.getElementById('tolovJami').textContent = formatSum(jami);
        document.getElementById('tolovTolangan').textContent = formatSum(tolangan);
        document.getElementById('tolovKutilmoqda').textContent = formatSum(kutilmoqda);
        document.getElementById('tolovKechikkan').textContent = formatSum(kechikkan);
    }

    function generateTolovNumber(id) {
        const year = new Date().getFullYear();
        return `INV-${year}-${String(id).padStart(3, '0')}`;
    }

    function formatTolovDate(dateStr) {
        const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
        const date = new Date(dateStr);
        return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
    }

    function renderTolovlar() {
        const tbody = document.getElementById('tolovTableBody');
        if (!tbody) return;

        const tolovlar = getTolovlarFromStorage();

        if (tolovlar.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray); padding: 40px;">Hali to\'lovlar mavjud emas</td></tr>';
            return;
        }

        tbody.innerHTML = tolovlar.map(t => `
            <tr data-tolov-id="${t.id}" onclick="viewTolov('${t.id}')" style="cursor: pointer;">
                <td><span class="case-number">#${generateTolovNumber(t.id)}</span></td>
                <td>${t.client}</td>
                <td><strong>${t.amount}</strong></td>
                <td>${formatTolovDate(t.date)}</td>
                <td><span class="status-badge ${tolovStatusStyles[t.status] || 'info'}">${t.status}</span></td>
                <td onclick="event.stopPropagation()">
                    <div class="action-buttons">
                        <button class="action-btn" onclick="editTolov('${t.id}')" title="Tahrirlash"><i class="fas fa-edit"></i></button>
                        <button class="action-btn" onclick="markTolovPaid('${t.id}')" title="To'langan deb belgilash"><i class="fas fa-check"></i></button>
                        <button class="action-btn danger" onclick="deleteTolov('${t.id}')" title="O'chirish"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');

        updateTolovStats();
    }

    window.openTolovModal = function(tolovId = null) {
        const title = document.getElementById('tolovModalTitle');
        const idInput = document.getElementById('tolovId');
        const clientInput = document.getElementById('tolovClient');
        const amountInput = document.getElementById('tolovAmount');
        const typeSelect = document.getElementById('tolovType');
        const dateInput = document.getElementById('tolovDate');
        const statusSelect = document.getElementById('tolovStatus');
        const descInput = document.getElementById('tolovDesc');

        if (tolovId) {
            const tolovlar = getTolovlarFromStorage();
            const t = tolovlar.find(x => x.id === tolovId);
            if (t) {
                title.textContent = 'To\'lov tahrirlash';
                idInput.value = t.id;
                clientInput.value = t.client;
                amountInput.value = t.amount;
                typeSelect.value = t.type;
                dateInput.value = t.date;
                statusSelect.value = t.status;
                descInput.value = t.desc || '';
                tolovUploadedFiles = [...(t.files || [])];
                renderTolovFiles();
            }
        } else {
            title.textContent = 'Yangi to\'lov';
            idInput.value = '';
            clientInput.value = '';
            amountInput.value = '';
            typeSelect.value = 'faktura';
            dateInput.value = new Date().toISOString().split('T')[0];
            statusSelect.value = 'Kutilmoqda';
            descInput.value = '';
            tolovUploadedFiles = [];
            document.getElementById('tolovUploadedFiles').innerHTML = '';
        }

        openModal('tolovModal');
    };

    function renderTolovFiles() {
        const container = document.getElementById('tolovUploadedFiles');
        if (!container) return;

        container.innerHTML = tolovUploadedFiles.map((f, i) => `
            <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: var(--bg); border-radius: 8px; margin-bottom: 8px;">
                <i class="fas fa-file-pdf" style="color: #ef4444; font-size: 20px;"></i>
                <span style="flex: 1; font-size: 13px;">${f.name}</span>
                <button onclick="removeTolovFile(${i})" style="background: none; border: none; cursor: pointer; color: var(--gray);"><i class="fas fa-times"></i></button>
            </div>
        `).join('');
    }

    window.removeTolovFile = function(index) {
        tolovUploadedFiles.splice(index, 1);
        renderTolovFiles();
    };

    window.saveTolov = function() {
        const idInput = document.getElementById('tolovId');
        const clientInput = document.getElementById('tolovClient');
        const amountInput = document.getElementById('tolovAmount');
        const typeSelect = document.getElementById('tolovType');
        const dateInput = document.getElementById('tolovDate');
        const statusSelect = document.getElementById('tolovStatus');
        const descInput = document.getElementById('tolovDesc');

        if (!clientInput.value.trim() || !amountInput.value.trim()) {
            alert('Mijoz nomi va summa kiritilishi shart!');
            return;
        }

        let tolovlar = getTolovlarFromStorage();
        const tolovData = {
            id: idInput.value || String(Date.now()),
            client: clientInput.value.trim(),
            amount: amountInput.value.trim(),
            type: typeSelect.value,
            date: dateInput.value,
            status: statusSelect.value,
            desc: descInput.value.trim(),
            files: tolovUploadedFiles
        };

        if (idInput.value) {
            const index = tolovlar.findIndex(t => t.id === idInput.value);
            if (index !== -1) tolovlar[index] = tolovData;
        } else {
            tolovlar.unshift(tolovData);
            addNotification('success', 'Yangi tolov', clientInput.value.trim() + ' dan ' + amountInput.value.trim() + ' tolov', '#section-tolovlar');
        }

        saveTolovlarToStorage(tolovlar);
        renderTolovlar();
        closeModal('tolovModal');
        alert('To\'lov muvaffaqiyatli saqlandi!');
    };

    window.viewTolov = function(tolovId) {
        const tolovlar = getTolovlarFromStorage();
        const t = tolovlar.find(x => x.id === tolovId);
        if (!t) return;

        const typeConfig = tolovTypeConfig[t.type] || tolovTypeConfig.faktura;
        const filesHtml = t.files && t.files.length > 0 ? t.files.map((f, i) => `
            <div style="display: flex; align-items: center; gap: 10px; padding: 12px; background: var(--bg); border-radius: 8px; margin-bottom: 8px;">
                <i class="fas fa-file-pdf" style="color: #ef4444; font-size: 20px;"></i>
                <div style="flex: 1;">
                    <div style="font-weight: 500; font-size: 13px;">${f.name}</div>
                    <div style="font-size: 11px; color: var(--gray);">${f.size || 'Hajmi noma\'lum'}</div>
                </div>
                <button class="action-btn" onclick="viewTolovFile('${tolovId}', ${i})" title="Ko'rish"><i class="fas fa-eye"></i></button>
            </div>
        `).join('') : '<p style="color: var(--gray); text-align: center;">Hujjatlar mavjud emas</p>';

        document.getElementById('tolovViewContent').innerHTML = `
            <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 24px; border-radius: 16px 16px 0 0; text-align: center;">
                <i class="fas fa-file-invoice-dollar" style="font-size: 40px; color: white; margin-bottom: 10px;"></i>
                <h3 style="color: white; margin: 0;">${t.client}</h3>
                <p style="color: rgba(255,255,255,0.8); margin: 4px 0 0;">#${generateTolovNumber(t.id)}</p>
            </div>
            <div style="padding: 20px;">
                <div style="text-align: center; padding: 20px; background: var(--bg); border-radius: 12px; margin-bottom: 20px;">
                    <div style="font-size: 28px; font-weight: 700; color: var(--dark);">${t.amount}</div>
                    <span class="status-badge ${tolovStatusStyles[t.status]}" style="margin-top: 8px;">${t.status}</span>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px;">
                        <div style="font-size: 11px; color: var(--gray);">Sana</div>
                        <div style="font-weight: 600;">${formatTolovDate(t.date)}</div>
                    </div>
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px;">
                        <div style="font-size: 11px; color: var(--gray);">Turi</div>
                        <div style="font-weight: 600; text-transform: capitalize;">${t.type}</div>
                    </div>
                    ${t.desc ? `
                    <div style="background: var(--bg); padding: 14px; border-radius: 10px; grid-column: span 2;">
                        <div style="font-size: 11px; color: var(--gray);">Izoh</div>
                        <div style="font-weight: 500;">${t.desc}</div>
                    </div>
                    ` : ''}
                </div>
                <div style="background: var(--bg); padding: 14px; border-radius: 10px;">
                    <div style="font-size: 13px; font-weight: 600; margin-bottom: 10px;">Hujjatlar</div>
                    ${filesHtml}
                </div>
            </div>
            <div style="padding: 16px 20px; border-top: 1px solid var(--border); display: flex; gap: 12px;">
                <button class="btn btn-outline" style="flex: 1;" onclick="closeModal('tolovViewModal')">Yopish</button>
                <button class="btn btn-primary" style="flex: 1; background: #059669;" onclick="closeModal('tolovViewModal'); editTolov('${t.id}')"><i class="fas fa-edit"></i> Tahrirlash</button>
            </div>
        `;

        openModal('tolovViewModal');
    };

    window.editTolov = function(tolovId) {
        openTolovModal(tolovId);
    };

    window.markTolovPaid = function(tolovId) {
        let tovolar = getTolovlarFromStorage();
        const t = tovolar.find(x => x.id === tolovId);
        if (t) {
            t.status = 'To\'langan';
            saveTolovlarToStorage(tovolar);
            renderTolovlar();
            alert('To\'lov to\'langan deb belgilandi!');
        }
    };

    window.deleteTolov = function(tolovId) {
        if (!confirm('Bu to\'lovni o\'chirishni tasdiqlaysizmi?')) return;
        let tovolar = getTolovlarFromStorage();
        tovolar = tovolar.filter(t => t.id !== tolovId);
        saveTolovlarToStorage(tovolar);
        renderTolovlar();
        alert('To\'lov o\'chirildi!');
    };

    window.viewTolovFile = function(tolovId, fileIndex) {
        const tolovlar = getTolovlarFromStorage();
        const t = tolovlar.find(x => x.id === tolovId);
        if (!t || !t.files || !t.files[fileIndex]) {
            alert('Fayl topilmadi!');
            return;
        }

        const file = t.files[fileIndex];
        const fileExt = file.name.split('.').pop().toLowerCase();
        const isImage = ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(fileExt);
        const isPdf = fileExt === 'pdf';
        
        let iconClass = 'fa-file';
        let iconColor = '#6b7280';
        let fileType = 'Noma\'lum';
        
        if (isPdf) {
            iconClass = 'fa-file-pdf';
            iconColor = '#ef4444';
            fileType = 'PDF hujjat';
        } else if (isImage) {
            iconClass = 'fa-file-image';
            iconColor = '#3b82f6';
            fileType = 'Rasm';
        } else if (['doc', 'docx'].includes(fileExt)) {
            iconClass = 'fa-file-word';
            iconColor = '#3b82f6';
            fileType = 'Word hujjat';
        } else if (['xls', 'xlsx'].includes(fileExt)) {
            iconClass = 'fa-file-excel';
            iconColor = '#22c55e';
            fileType = 'Excel fayl';
        }

        let previewContent = '';
        if (isImage && file.data) {
            previewContent = `
                <div style="background: var(--bg); padding: 10px; border-radius: 12px; margin-bottom: 16px; text-align: center;">
                    <img src="${file.data}" style="max-width: 100%; max-height: 200px; border-radius: 8px;" alt="${file.name}">
                </div>
            `;
        } else if (isPdf && file.data) {
            previewContent = `
                <div style="background: var(--bg); padding: 20px; border-radius: 12px; margin-bottom: 16px; text-align: center;">
                    <i class="fas fa-file-pdf" style="font-size: 60px; color: #ef4444; margin-bottom: 10px;"></i>
                    <p style="color: var(--gray); font-size: 13px;">PDF fayl yuklanmoqda...</p>
                </div>
            `;
        }

        const fileInfoHtml = `
            <div style="text-align: center; padding: 30px;">
                ${previewContent}
                <div style="width: 80px; height: 80px; background: ${iconColor}15; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                    <i class="fas ${iconClass}" style="font-size: 40px; color: ${iconColor};"></i>
                </div>
                <h3 style="margin: 0 0 8px; color: var(--dark);">${file.name}</h3>
                <p style="margin: 0 0 20px; color: var(--gray); font-size: 14px;">${fileType}</p>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: left; background: var(--bg); padding: 16px; border-radius: 12px; margin-bottom: 20px;">
                    <div>
                        <div style="font-size: 11px; color: var(--gray);">Hajmi</div>
                        <div style="font-weight: 600;">${file.size || 'Noma\'lum'}</div>
                    </div>
                    <div>
                        <div style="font-size: 11px; color: var(--gray);">Turi</div>
                        <div style="font-weight: 600;">${file.type || fileExt.toUpperCase()}</div>
                    </div>
                    <div style="grid-column: span 2;">
                        <div style="font-size: 11px; color: var(--gray);">To'lov</div>
                        <div style="font-weight: 600;">#${generateTolovNumber(tolovId)} - ${t.client}</div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 12px;">
                    <button class="btn btn-outline" style="flex: 1;" onclick="closeModal('tolovFileModal')">
                        <i class="fas fa-times"></i> Yopish
                    </button>
                    <button class="btn btn-primary" style="flex: 1; background: #059669;" onclick="downloadTolovFile('${tolovId}', ${fileIndex})">
                        <i class="fas fa-download"></i> Yuklab olish
                    </button>
                </div>
            </div>
        `;

        document.getElementById('tolovFileContent').innerHTML = fileInfoHtml;
        openModal('tolovFileModal');
    };

    window.downloadTolovFile = function(tolovId, fileIndex) {
        const tolovlar = getTolovlarFromStorage();
        const t = tolovlar.find(x => x.id === tolovId);
        if (!t || !t.files || !t.files[fileIndex]) {
            alert('Fayl topilmadi!');
            return;
        }

        const file = t.files[fileIndex];
        if (!file.data) {
            alert('Fayl ma\'lumotlari saqlanmagan!');
            return;
        }

        const link = document.createElement('a');
        link.href = file.data;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        closeModal('tolovFileModal');
    };

    window.exportTolovlar = function() {
        const tovolar = getTolovlarFromStorage();
        let report = `TO'LOVLAR HISOBOTI\n${'='.repeat(40)}\n\n`;

        tovolar.forEach(t => {
            report += `#${generateTolovNumber(t.id)}\n`;
            report += `Mijoz: ${t.client}\n`;
            report += `Summa: ${t.amount}\n`;
            report += `Sana: ${formatTolovDate(t.date)}\n`;
            report += `Status: ${t.status}\n`;
            report += `${'-'.repeat(30)}\n\n`;
        });

        const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `tolovlar_${new Date().toISOString().split('T')[0]}.txt`;
        link.click();
        alert('Hisobot yuklab olindi!');
    };

    // Tolov file upload handlers
    const tolovFileUpload = document.getElementById('tolovFileUpload');
    const tolovFileInput = document.getElementById('tolovFileInput');

    if (tolovFileUpload && tolovFileInput) {
        tolovFileUpload.addEventListener('click', () => tolovFileInput.click());
        tolovFileUpload.addEventListener('dragover', (e) => { e.preventDefault(); tolovFileUpload.classList.add('dragover'); });
        tolovFileUpload.addEventListener('dragleave', () => tolovFileUpload.classList.remove('dragover'));
        tolovFileUpload.addEventListener('drop', (e) => {
            e.preventDefault();
            tolovFileUpload.classList.remove('dragover');
            handleTolovFiles(e.dataTransfer.files);
        });
        tolovFileInput.addEventListener('change', () => handleTolovFiles(tolvFileInput.files));
    }

    function handleTolovFiles(files) {
        let processed = 0;
        for (let file of files) {
            if (file.size > 10 * 1024 * 1024) {
                alert(`${file.name} fayli 10MB dan katta!`);
                continue;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                const fileObj = { 
                    name: file.name, 
                    size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
                    type: file.type,
                    data: e.target.result
                };
                if (!tolovUploadedFiles.find(f => f.name === file.name)) {
                    tolovUploadedFiles.push(fileObj);
                    renderTolovFiles();
                }
            };
            reader.readAsDataURL(file);
        }
    }

    // Initialize Tolovlar
    renderTolovlar();

    // Re-render on page navigation
    const tolovlarObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-tolovlar' && mutation.target.classList.contains('active')) {
                renderTolovlar();
            }
        });
    });

    const tolovlarSection = document.getElementById('section-tolovlar');
    if (tolovlarSection) {
        tolovlarObserver.observe(tolovlarSection, { attributes: true, attributeFilter: ['class'] });
    }

    // ============ XABARLAR (Messages) ============
    let xabarlarData = JSON.parse(localStorage.getItem('alijanova_xabarlar')) || {
        conversations: [
            { id: '1', name: 'Nodira Saidova', initials: 'NS', status: 'online', role: 'Yurist', unread: 2, lastTime: '10:45', lastMessage: 'Toshkent sud ishi bo\'yicha hujjatlarni yubordim...' },
            { id: '2', name: 'Jasur Toshmatov', initials: 'JT', status: 'online', role: 'Yurist', unread: 0, lastTime: '09:30', lastMessage: 'Mijoz bilan uchrashuv muvaffaqiyatli o\'tdi' },
            { id: '3', name: 'Alisher Karimov', initials: 'AK', status: 'offline', role: 'Advokat', unread: 0, lastTime: 'Kecha', lastMessage: 'Shartnoma loyihasi tayyor' }
        ],
        messages: {
            '1': [
                { id: 'm1', text: 'Salom Daria! Toshkent sud ishi bo\'yicha hujjatlarni tayyorlab qo\'ydim.', time: '10:30', sent: false },
                { id: 'm2', text: 'Salom Nodira! Yaxshi, hujjatlarni ko\'rib chiqaman.', time: '10:32', sent: true },
                { id: 'm3', text: 'Tayyorlangan hujjatlar: - Shikoyat arizasi - Dalolatnomalar - Isbotlovchi hujjatlar', time: '10:33', sent: false },
                { id: 'm4', text: 'Zo\'r! Uchrashuv vaqtini belgilaysizmi?', time: '10:35', sent: true }
            ],
            '2': [
                { id: 'm5', text: 'Mijoz bilan uchrashuv muvaffaqiyatli o\'tdi', time: '09:30', sent: false }
            ],
            '3': [
                { id: 'm6', text: 'Shartnoma loyihasi tayyor', time: 'Kecha', sent: false }
            ]
        },
        activeConversation: '1'
    };

    function saveXabarlarToStorage() {
        localStorage.setItem('alijanova_xabarlar', JSON.stringify(xabarlarData));
    }

    function renderConversations() {
        const list = document.getElementById('conversationsList');
        if (!list) return;

        list.innerHTML = xabarlarData.conversations.map(c => `
            <div class="conversation-item ${c.unread > 0 ? 'unread' : ''} ${xabarlarData.activeConversation === c.id ? 'active' : ''}" 
                 onclick="selectConversation('${c.id}')">
                <div class="conversation-avatar">
                    <div class="avatar" style="width: 44px; height: 44px; font-size: 14px;">${c.initials}</div>
                    <span class="status-indicator ${c.status}"></span>
                </div>
                <div class="conversation-info">
                    <div class="name">
                        <span>${c.name}</span>
                        <span class="time">${c.lastTime}</span>
                    </div>
                    <div class="last-message">${c.lastMessage}</div>
                </div>
            </div>
        `).join('');
    }

    window.selectConversation = function(convId) {
        xabarlarData.activeConversation = convId;
        const conv = xabarlarData.conversations.find(c => c.id === convId);
        if (conv) conv.unread = 0;
        saveXabarlarToStorage();
        renderConversations();
        renderChat();
        updateXabarlarBadge();
    };

    function renderChat() {
        const conv = xabarlarData.conversations.find(c => c.id === xabarlarData.activeConversation);
        const messages = xabarlarData.messages[xabarlarData.activeConversation] || [];

        const chatHeader = document.getElementById('chatHeader');
        const chatMessages = document.getElementById('chatMessages');
        const chatInput = document.getElementById('chatInputArea');

        if (chatHeader && conv) {
            chatHeader.innerHTML = `
                <div class="chat-user">
                    <div class="avatar lg" style="background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: var(--dark);">${conv.initials}</div>
                    <div class="chat-user-info">
                        <span class="name">${conv.name}</span>
                        <span class="status ${conv.status}">${conv.status === 'online' ? 'Online' : 'Offline'} - ${conv.role}</span>
                    </div>
                </div>
                <div class="chat-actions">
                    <button class="action-btn" onclick="callUser()" title="Qo'ng'iroq qilish"><i class="fas fa-phone"></i></button>
                    <button class="action-btn" onclick="videoCall()" title="Video qo'ng'iroq"><i class="fas fa-video"></i></button>
                    <button class="action-btn" onclick="showChatOptions()" title="Ko'proq"><i class="fas fa-ellipsis-v"></i></button>
                </div>
            `;
        }

        if (chatMessages) {
            chatMessages.innerHTML = messages.map((m, idx) => {
                let messageContent = `<p>${escapeHtml(m.text)}</p>`;
                
                if (m.file && m.file.data) {
                    const isImage = m.file.type && m.file.type.startsWith('image/');
                    const fileIcon = getFileIcon(m.file.name);
                    
                    if (isImage) {
                        messageContent = `
                            <p>📎 ${escapeHtml(m.file.name)}</p>
                            <img src="${m.file.data}" style="max-width: 200px; max-height: 150px; border-radius: 8px; margin-top: 8px; cursor: pointer;" class="chat-image" data-index="${idx}">
                        `;
                    } else {
                        messageContent = `
                            <p>📎 ${escapeHtml(m.file.name)}</p>
                            <div style="background: var(--bg); padding: 8px 12px; border-radius: 8px; margin-top: 8px; display: flex; align-items: center; gap: 8px; max-width: 250px;">
                                <i class="fas ${fileIcon.icon}" style="color: ${fileIcon.color};"></i>
                                <div>
                                    <div style="font-size: 12px; font-weight: 500;">${escapeHtml(m.file.name)}</div>
                                    <div style="font-size: 10px; color: var(--gray);">${escapeHtml(m.file.size)}</div>
                                </div>
                            </div>
                        `;
                    }
                }
                
                return `
                <div class="message ${m.sent ? 'sent' : 'received'}">
                    <div class="message-bubble">
                        ${messageContent}
                        <span class="time">${m.time}</span>
                    </div>
                </div>
            `}).join('');
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            document.querySelectorAll('.chat-image').forEach(img => {
                img.addEventListener('click', function() {
                    const idx = parseInt(this.dataset.index);
                    const msg = messages[idx];
                    if (msg && msg.file && msg.file.data) {
                        viewFileInModal(msg.file.data, msg.file.type);
                    }
                });
            });
        }
        
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        if (chatInput) {
            chatInput.innerHTML = `
                <button onclick="attachFile()" title="Fayl biriktirish"><i class="fas fa-paperclip"></i></button>
                <input type="text" id="messageInput" placeholder="Xabar yozing..." onkeypress="if(event.key==='Enter')sendMessage()">
                <button onclick="sendMessage()" title="Yuborish"><i class="fas fa-paper-plane"></i></button>
            `;
        }
    }

    window.callUser = function() {
        const conv = xabarlarData.conversations.find(c => c.id === xabarlarData.activeConversation);
        if (conv) {
            alert(`${conv.name} ga qo'ng'iroq qilish...\n\nBu funksiya tizimga qo'shimcha server kerak.`);
        }
    };

    window.videoCall = function() {
        const conv = xabarlarData.conversations.find(c => c.id === xabarlarData.activeConversation);
        if (conv) {
            alert(`${conv.name} bilan video qo'ng'iroq...\n\nBu funksiya tizimga qo'shimcha server kerak.`);
        }
    };

    window.showChatOptions = function() {
        const options = prompt("Amal tanlang:\n1. Suhbatni tozalash\n2. Suhbatni ochirish\n3. Foydalanuvchi malumotlari");
        if (options === '1') {
            if (confirm('Suhbatni tozalashni tasdiqlaysizmi?')) {
                xabarlarData.messages[xabarlarData.activeConversation] = [];
                saveXabarlarToStorage();
                renderChat();
            }
        } else if (options === '2') {
            if (confirm("Suhbatni ochirishni tasdiqlaysizmi?")) {
                const convId = xabarlarData.activeConversation;
                xabarlarData.conversations = xabarlarData.conversations.filter(c => c.id !== convId);
                delete xabarlarData.messages[convId];
                xabarlarData.activeConversation = xabarlarData.conversations[0]?.id || '';
                saveXabarlarToStorage();
                renderConversations();
                renderChat();
            }
        } else if (options === '3') {
            const conv = xabarlarData.conversations.find(c => c.id === xabarlarData.activeConversation);
            if (conv) {
                alert(`Foydalanuvchi: ${conv.name}\nLavozim: ${conv.role}\nStatus: ${conv.status === 'online' ? 'Online' : 'Offline'}`);
            }
        }
    };

    let attachedFiles = [];

    window.attachFile = function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.multiple = true;
        input.accept = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif';
        input.onchange = function(e) {
            const files = e.target.files;
            if (files.length > 0) {
                for (let file of files) {
                    if (file.size > 10 * 1024 * 1024) {
                        alert(`${file.name} fayli 10MB dan katta!`);
                        continue;
                    }
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        const fileObj = {
                            name: file.name,
                            size: (file.size / 1024 / 1024).toFixed(1) + ' MB',
                            type: file.type,
                            data: event.target.result
                        };
                        attachedFiles.push(fileObj);
                        sendMessageWithFile(fileObj);
                    };
                    reader.readAsDataURL(file);
                }
            }
        };
        input.click();
    };

    window.sendMessageWithFile = function(fileObj) {
        const convId = xabarlarData.activeConversation;
        if (!xabarlarData.messages[convId]) xabarlarData.messages[convId] = [];

        const now = new Date();
        const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

        xabarlarData.messages[convId].push({
            id: 'm' + Date.now(),
            text: `📎 Fayl yuborildi: ${fileObj.name}`,
            time: time,
            sent: true,
            file: fileObj
        });

        const conv = xabarlarData.conversations.find(c => c.id === convId);
        if (conv) {
            conv.lastMessage = `📎 ${fileObj.name}`;
            conv.lastTime = time;
        }

        saveXabarlarToStorage();
        renderChat();
        renderConversations();
        simulateReply(convId);
    };

    function getFileIcon(filename) {
        const ext = filename.split('.').pop().toLowerCase();
        if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) {
            return { icon: 'fa-file-image', color: '#3b82f6' };
        } else if (ext === 'pdf') {
            return { icon: 'fa-file-pdf', color: '#ef4444' };
        } else if (['doc', 'docx'].includes(ext)) {
            return { icon: 'fa-file-word', color: '#3b82f6' };
        } else if (['xls', 'xlsx'].includes(ext)) {
            return { icon: 'fa-file-excel', color: '#22c55e' };
        }
        return { icon: 'fa-file', color: '#6b7280' };
    }

    window.sendMessage = function() {
        const input = document.getElementById('messageInput');
        if (!input || !input.value.trim()) return;

        const now = new Date();
        const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

        const convId = xabarlarData.activeConversation;
        if (!xabarlarData.messages[convId]) xabarlarData.messages[convId] = [];

        xabarlarData.messages[convId].push({
            id: 'm' + Date.now(),
            text: input.value.trim(),
            time: time,
            sent: true
        });

        const conv = xabarlarData.conversations.find(c => c.id === convId);
        if (conv) {
            conv.lastMessage = input.value.trim();
            conv.lastTime = time;
        }

        saveXabarlarToStorage();
        renderChat();
        renderConversations();
        input.value = '';

        simulateReply(convId);
    };

    function simulateReply(convId) {
        const conv = xabarlarData.conversations.find(c => c.id === convId);
        if (!conv || conv.status === 'offline') return;

        const replies = [
            'Xabar oldim, tez orada javob beraman.',
            'Tushundim, ko\'rib chiqaman.',
            'Yaxshi, rahmat!',
            'Zarur, ko\'rib chiqaman.',
            'Qabul qildim!',
            'Tayyorman, kutyapman.',
            'Yaxshi, davom etamiz.'
        ];

        const replyText = replies[Math.floor(Math.random() * replies.length)];
        const replyTime = new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

        setTimeout(() => {
            const isActive = xabarlarData.activeConversation === convId;
            xabarlarData.messages[convId].push({
                id: 'm' + Date.now(),
                text: replyText,
                time: replyTime,
                sent: false
            });
            conv.lastMessage = replyText;
            conv.lastTime = replyTime;
            
            if (!isActive) {
                conv.unread = (conv.unread || 0) + 1;
                addNotification('info', 'Yangi xabar', conv.name + ' dan: ' + replyText, '#section-xabarlar');
            }
            
            saveXabarlarToStorage();
            renderChat();
            renderConversations();
            updateXabarlarBadge();
        }, 1500 + Math.random() * 2000);
    }

    window.newConversation = function() {
        const name = prompt('Yangi suhbat uchun ism kiriting:');
        if (!name || !name.trim()) return;

        const initials = name.trim().split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
        const newId = String(Date.now());

        xabarlarData.conversations.unshift({
            id: newId,
            name: name.trim(),
            initials: initials,
            status: 'online',
            role: 'Foydalanuvchi',
            unread: 0,
            lastTime: 'Hozir',
            lastMessage: 'Suhbat boshlandi'
        });
        xabarlarData.messages[newId] = [];

        saveXabarlarToStorage();
        renderConversations();
        selectConversation(newId);
    };

    window.viewFileInModal = function(fileData, fileType) {
        document.getElementById('imagePreview').src = fileData;
        document.getElementById('imagePreviewTitle').textContent = 'Rasm ko\'rish';
        openModal('imagePreviewModal');
    };

    function updateXabarlarBadge() {
        const totalUnread = xabarlarData.conversations.reduce((sum, c) => sum + c.unread, 0);
        const menuItem = document.querySelector('[data-page="xabarlar"] .menu-badge');
        if (menuItem) {
            if (totalUnread > 0) {
                menuItem.textContent = totalUnread;
                menuItem.style.display = 'inline';
            } else {
                menuItem.style.display = 'none';
            }
        }
    }

    // ============ BILDIRISHNOMALAR (Notifications) ============
    function saveBildirishnomalarToStorage() {
        localStorage.setItem('alijanova_bildirishnomalar', JSON.stringify(bildirishnomalarData));
    }

    function renderBildirishnomalar() {
        const container = document.getElementById('bildirishnomalarList');
        if (!container) return;

        const typeStyles = {
            success: { bg: 'var(--success-10)', color: 'var(--success)', border: 'var(--success)' },
            info: { bg: 'var(--info-10)', color: 'var(--info)', border: 'var(--info)' },
            warning: { bg: 'var(--warning-10)', color: 'var(--warning)', border: 'var(--warning)' },
            danger: { bg: 'var(--danger-10)', color: 'var(--danger)', border: 'var(--danger)' }
        };

        if (bildirishnomalarData.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 60px 20px;">
                    <i class="fas fa-bell-slash" style="font-size: 60px; color: var(--gray); margin-bottom: 16px;"></i>
                    <h3 style="color: var(--gray); margin-bottom: 8px;">Bildirishnomalar yoq</h3>
                    <p style="color: var(--gray); font-size: 14px;">Yangi bildirishnoma qoshish uchun "Yangi" tugmasini bosing</p>
                </div>
            `;
        } else {
            container.innerHTML = bildirishnomalarData.map(b => {
                const style = typeStyles[b.type] || typeStyles.info;
                return `
                    <div class="bildirishnoma-item ${!b.read ? 'unread' : ''}" style="display: flex; align-items: flex-start; gap: 16px; padding: 20px; border-bottom: 1px solid var(--bg-2); transition: all 0.2s;" onmouseover="this.style.background='var(--bg)'" onmouseout="this.style.background='${!b.read ? 'var(--primary-10)' : 'transparent'}'">
                        <div style="width: 44px; height: 44px; background: ${style.bg}; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; border-left: 3px solid ${style.border};">
                            <i class="fas ${b.icon}" style="font-size: 20px; color: ${style.color};"></i>
                        </div>
                        <div style="flex: 1; cursor: pointer;" onclick="viewBildirishnoma('${b.id}')">
                            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                                <h4 style="font-size: 14px; font-weight: 600; color: var(--dark);">${escapeHtml(b.title)}</h4>
                                <span style="font-size: 11px; color: var(--gray);">${b.time}</span>
                            </div>
                            <p style="font-size: 13px; color: var(--gray); margin: 0;">${escapeHtml(b.text)}</p>
                            ${b.link ? `<a href="${b.link}" onclick="event.stopPropagation(); viewBildirishnoma('${b.id}')" style="font-size: 12px; color: var(--primary); margin-top: 8px; display: inline-block;"><i class="fas fa-arrow-right"></i> Boglangan sahifa</a>` : ''}
                        </div>
                        <div style="display: flex; gap: 4px; align-items: flex-start;">
                            ${!b.read ? '<span style="width: 8px; height: 8px; background: var(--primary); border-radius: 50%; flex-shrink: 0; margin-top: 6px;"></span>' : ''}
                            <button class="action-btn" onclick="event.stopPropagation(); deleteBildirishnoma('${b.id}')" title=" Ochirish" style="color: var(--danger);"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        updateBildirishnomalarStats();
        updateBildirishnomalarBadge();
    }

    function updateBildirishnomalarStats() {
        const jami = bildirishnomalarData.length;
        const oqilmagan = bildirishnomalarData.filter(b => !b.read).length;
        const oqilgan = jami - oqilmagan;

        const jamiEl = document.getElementById('bildirishnomalarJami');
        const oqilmaganEl = document.getElementById('bildirishnomalarOqilmagan');
        const oqilganEl = document.getElementById('bildirishnomalarOqilgan');

        if (jamiEl) jamiEl.textContent = jami;
        if (oqilmaganEl) oqilmaganEl.textContent = oqilmagan;
        if (oqilganEl) oqilganEl.textContent = oqilgan;
    }

    window.viewBildirishnoma = function(id) {
        const notif = bildirishnomalarData.find(b => b.id === id);
        if (!notif) return;

        const typeStyles = {
            success: { bg: 'var(--success-10)', color: 'var(--success)' },
            info: { bg: 'var(--info-10)', color: 'var(--info)' },
            warning: { bg: 'var(--warning-10)', color: 'var(--warning)' },
            danger: { bg: 'var(--danger-10)', color: 'var(--danger)' }
        };
        const style = typeStyles[notif.type] || typeStyles.info;

        document.getElementById('bildirishnomaViewContent').innerHTML = `
            <div style="padding: 24px;">
                <div style="display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px;">
                    <div style="width: 56px; height: 56px; background: ${style.bg}; border-radius: 14px; display: flex; align-items: center; justify-content: center;">
                        <i class="fas ${notif.icon}" style="font-size: 28px; color: ${style.color};"></i>
                    </div>
                    <div style="flex: 1;">
                        <h3 style="margin: 0 0 4px; color: var(--dark);">${escapeHtml(notif.title)}</h3>
                        <span style="font-size: 12px; color: var(--gray);">${notif.time}</span>
                    </div>
                </div>
                <div style="background: var(--bg); padding: 16px; border-radius: 12px; margin-bottom: 20px;">
                    <p style="margin: 0; color: var(--gray); line-height: 1.6;">${escapeHtml(notif.text)}</p>
                </div>
                ${notif.link ? `
                <a href="${notif.link}" class="btn btn-primary" style="display: block; text-align: center; margin-bottom: 16px;" onclick="closeModal('bildirishnomaViewModal')">
                    <i class="fas fa-external-link-alt"></i> Boglangan sahifaga otish
                </a>
                ` : ''}
                <div style="display: flex; gap: 12px;">
                    ${!notif.read ? `<button class="btn btn-outline" style="flex: 1;" onclick="markBildirishnomaRead('${notif.id}'); closeModal('bildirishnomaViewModal')"><i class="fas fa-check"></i> Oqilgan deb belgilash</button>` : ''}
                    <button class="btn btn-outline" style="flex: 1; color: var(--danger); border-color: var(--danger);" onclick="deleteBildirishnoma('${notif.id}'); closeModal('bildirishnomaViewModal')"><i class="fas fa-trash"></i> Ochirish</button>
                </div>
            </div>
        `;

        if (!notif.read) {
            notif.read = true;
            saveBildirishnomalarToStorage();
            renderBildirishnomalar();
        }

        openModal('bildirishnomaViewModal');
    };

    window.markBildirishnomaRead = function(id) {
        const notif = bildirishnomalarData.find(b => b.id === id);
        if (notif) {
            notif.read = true;
            saveBildirishnomalarToStorage();
            renderBildirishnomalar();
        }
    };

    window.markAllBildirishnomalarRead = function() {
        if (bildirishnomalarData.length === 0) {
            alert('Bildirishnomalar yoq');
            return;
        }
        if (!confirm('Barcha bildirishnomalarni oqilgan deb belgilashni tasdiqlaysizmi?')) return;
        bildirishnomalarData.forEach(b => b.read = true);
        saveBildirishnomalarToStorage();
        renderBildirishnomalar();
        alert('Barcha bildirishnomalar oqilgan deb belgilandi!');
    };

    window.deleteBildirishnoma = function(id) {
        if (!confirm('Bu bildirishnomani ochirishni tasdiqlaysizmi?')) return;
        bildirishnomalarData = bildirishnomalarData.filter(b => b.id !== id);
        saveBildirishnomalarToStorage();
        renderBildirishnomalar();
    };

    function updateBildirishnomalarBadge() {
        const unreadCount = bildirishnomalarData.filter(b => !b.read).length;
        const menuItem = document.querySelector('[data-page="bildirishnomalar"] .menu-badge');
        if (menuItem) {
            if (unreadCount > 0) {
                menuItem.textContent = unreadCount;
                menuItem.style.display = 'inline';
            } else {
                menuItem.style.display = 'none';
            }
        }
    }

    window.addNotification = function(type, title, text, link = null) {
        const typeConfig = {
            success: { icon: 'fa-check-circle' },
            info: { icon: 'fa-info-circle' },
            warning: { icon: 'fa-exclamation-triangle' },
            danger: { icon: 'fa-exclamation-circle' }
        };

        const newNotif = {
            id: String(Date.now()),
            type: type,
            icon: typeConfig[type]?.icon || 'fa-bell',
            title: title,
            text: text,
            link: link,
            time: 'Shu daqiqa',
            read: false
        };

        bildirishnomalarData.unshift(newNotif);
        saveBildirishnomalarToStorage();
        renderBildirishnomalar();
        updateBildirishnomalarBadge();
    };

    // ============ SOZLAMALAR (Settings) ============
    let sozlamalarData = JSON.parse(localStorage.getItem('alijanova_sozlamalar')) || {
        firstName: 'Daria',
        lastName: 'Alijonova',
        email: 'daria@alijanova.uz',
        phone: '+998 90 123 45 67',
        emailNotifications: true,
        systemNotifications: true
    };

    function saveSozlamalarToStorage() {
        localStorage.setItem('alijanova_sozlamalar', JSON.stringify(sozlamalarData));
    }

    function loadSozlamalar() {
        document.getElementById('settingFirstName').value = sozlamalarData.firstName;
        document.getElementById('settingLastName').value = sozlamalarData.lastName;
        document.getElementById('settingEmail').value = sozlamalarData.email;
        document.getElementById('settingPhone').value = sozlamalarData.phone;
        document.getElementById('settingEmailNotif').checked = sozlamalarData.emailNotifications;
        document.getElementById('settingSystemNotif').checked = sozlamalarData.systemNotifications;
    }

    window.saveSozlamalar = function() {
        sozlamalarData.firstName = document.getElementById('settingFirstName').value;
        sozlamalarData.lastName = document.getElementById('settingLastName').value;
        sozlamalarData.email = document.getElementById('settingEmail').value;
        sozlamalarData.phone = document.getElementById('settingPhone').value;
        sozlamalarData.emailNotifications = document.getElementById('settingEmailNotif').checked;
        sozlamalarData.systemNotifications = document.getElementById('settingSystemNotif').checked;
        saveSozlamalarToStorage();
        alert('Sozlamalar saqlandi!');
    };

    // ============ SAYTNI BOSHQARISH (Site Management) ============
    let saytContent = JSON.parse(localStorage.getItem('alijanova_sayt')) || [
        { id: 'hero_title', category: 'hero', title: 'Hero Sarlavha', content: 'Daria Alijonova', type: 'text', desc: 'Bosh sahifa sarlavhasi' },
        { id: 'hero_subtitle', category: 'hero', title: 'Hero Izoh', content: 'Huquqshunoslik boyicha advokat', type: 'text', desc: 'Bosh sahifa izohi' },
        { id: 'hero_desc', category: 'hero', title: 'Hero Tavsif', content: 'Daria Alijonova Ozbekistondagi eng yaxshi advokatlar qatoriga kiradi.', type: 'textarea', desc: 'Bosh sahifa tavsifi' },
        { id: 'about_title', category: 'about', title: 'About Sarlavha', content: 'Men Haqimda', type: 'text', desc: 'About bo\'limi sarlavhasi' },
        { id: 'about_content', category: 'about', title: 'About Matn', content: '10 yildan ortiq tajriba. Yuzlab muvaffaq ishlar.', type: 'textarea', desc: 'About bo\'limi matni' },
        { id: 'contact_phone', category: 'contact', title: 'Telefon', content: '+998 90 123 45 67', type: 'text', desc: 'Aloqa telefoni' },
        { id: 'contact_email', category: 'contact', title: 'Email', content: 'info@alijanova.uz', type: 'text', desc: 'Aloqa emaili' },
        { id: 'contact_address', category: 'contact', title: 'Manzil', content: 'Toshkent shahri', type: 'text', desc: 'Aloqa manzili' },
        { id: 'main_image', category: 'images', title: 'Asosiy Rasm', content: '../image/lawyer.jpg', type: 'image', desc: 'Bosh sahifa rasmi' },
        { id: 'office_image', category: 'images', title: 'Ofis Rasmi', content: '../image/ofice.jpg', type: 'image', desc: 'Ofis rasmi' },
        { id: 'quick_guide_title', category: 'hero', title: 'Tezkor Qo\'llanma Sarlavha', content: 'Tezkor Qo\'llanma', type: 'text', desc: 'Tezkor qo\'llanma sarlavhasi' },
        { id: 'quick_guide_text', category: 'hero', title: 'Tezkor Qo\'llanma Matn', content: 'Daria Alijonova Ozbekistondagi eng yaxshi advokatlar qatoriga kiradi. Bizning nomimizning ozi sugurta kompaniyalarini qorqitadi.', type: 'textarea', desc: 'Tezkor qo\'llanma matni' }
    ];

    function saveSaytContent() {
        localStorage.setItem('alijanova_sayt', JSON.stringify(saytContent));
    }

    function renderSaytContent(filter = 'all') {
        const container = document.getElementById('saytContentList');
        if (!container) return;

        const filtered = filter === 'all' ? saytContent : saytContent.filter(c => c.category === filter);

        if (filtered.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 40px;">Bu kategoriyada kontent yoq</p>';
            return;
        }

        const categoryLabels = {
            hero: { icon: 'fa-home', label: 'Hero', color: '#3b82f6' },
            about: { icon: 'fa-user', label: 'About', color: '#8b5cf6' },
            services: { icon: 'fa-briefcase', label: 'Xizmatlar', color: '#10b981' },
            contact: { icon: 'fa-phone', label: 'Aloqa', color: '#f59e0b' },
            images: { icon: 'fa-images', label: 'Rasmlar', color: '#ec4899' }
        };

        container.innerHTML = filtered.map(item => {
            const cat = categoryLabels[item.category] || { icon: 'fa-file', label: item.category, color: '#6b7280' };
            let contentDisplay = '';

            if (item.type === 'image') {
                contentDisplay = `
                    <div style="margin-top: 8px;">
                        <img src="${item.content}" style="max-width: 200px; max-height: 120px; border-radius: 8px; object-fit: cover;" onerror="this.src='../image/lawyer.jpg'">
                    </div>
                `;
            } else if (item.type === 'textarea') {
                contentDisplay = `<p style="margin: 8px 0 0; color: var(--gray); font-size: 13px; line-height: 1.5;">${escapeHtml(item.content.substring(0, 100))}${item.content.length > 100 ? '...' : ''}</p>`;
            } else {
                contentDisplay = `<p style="margin: 8px 0 0; color: var(--gray); font-size: 13px;">${escapeHtml(item.content)}</p>`;
            }

            return `
                <div class="sayt-card" style="background: white; border-radius: 12px; padding: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); margin-bottom: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                        <div>
                            <span style="background: ${cat.color}15; color: ${cat.color}; padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 600;">
                                <i class="fas ${cat.icon}" style="margin-right: 4px;"></i>${cat.label}
                            </span>
                            <h3 style="margin: 8px 0 0; font-size: 16px; color: var(--dark);">${escapeHtml(item.title)}</h3>
                            <p style="margin: 4px 0 0; font-size: 12px; color: var(--gray);">${escapeHtml(item.desc)}</p>
                        </div>
                        <div style="display: flex; gap: 4px;">
                            <button class="action-btn" onclick="editSaytItem('${item.id}')" title="Tahrirlash"><i class="fas fa-edit"></i></button>
                            <button class="action-btn danger" onclick="deleteSaytItem('${item.id}')" title="Ochirish"><i class="fas fa-trash"></i></button>
                        </div>
                    </div>
                    ${contentDisplay}
                </div>
            `;
        }).join('');
    }

    window.filterSaytContent = function(filter, btn) {
        document.querySelectorAll('.sayt-tabs .btn').forEach(b => {
            b.classList.remove('active');
            b.style.background = '';
            b.style.color = '';
        });
        btn.classList.add('active');
        btn.style.background = 'var(--primary)';
        btn.style.color = 'white';
        renderSaytContent(filter);
    };

    window.openSaytModal = function(mode, itemId = null) {
        let item = null;
        let title = 'Yangi Kontent';

        if (mode === 'edit' && itemId) {
            item = saytContent.find(c => c.id === itemId);
            title = 'Kontentni Tahrirlash';
        }

        const categories = ['hero', 'about', 'services', 'contact', 'images'];
        const categoryLabels = { hero: 'Hero', about: 'About', services: 'Xizmatlar', contact: 'Aloqa', images: 'Rasmlar' };
        const types = [{ value: 'text', label: 'Matn' }, { value: 'textarea', label: 'Katta matn' }, { value: 'image', label: 'Rasm URL' }];

        document.getElementById('saytModalTitle').textContent = title;
        document.getElementById('saytItemId').value = item ? item.id : '';
        document.getElementById('saytItemTitle').value = item ? item.title : '';
        document.getElementById('saytItemDesc').value = item ? item.desc : '';
        document.getElementById('saytItemContent').value = item ? item.content : '';
        document.getElementById('saytItemCategory').value = item ? item.category : 'hero';
        document.getElementById('saytItemType').value = item ? item.type : 'text';

        openModal('saytModal');
    };

    window.editSaytItem = function(id) {
        openSaytModal('edit', id);
    };

    window.saveSaytItem = function() {
        const id = document.getElementById('saytItemId').value;
        const title = document.getElementById('saytItemTitle').value.trim();
        const desc = document.getElementById('saytItemDesc').value.trim();
        const content = document.getElementById('saytItemContent').value.trim();
        const category = document.getElementById('saytItemCategory').value;
        const type = document.getElementById('saytItemType').value;

        if (!title || !content) {
            alert('Sarlavha va kontent kiritilishi shart!');
            return;
        }

        const itemData = { id: id || 'item_' + Date.now(), title, desc, content, category, type };

        if (id) {
            const index = saytContent.findIndex(c => c.id === id);
            if (index !== -1) saytContent[index] = itemData;
        } else {
            saytContent.push(itemData);
        }

        saveSaytContent();
        renderSaytContent();
        closeModal('saytModal');
        addNotification('success', 'Kontent yangilandi', title + ' muvaffaqiyatli saqlandi', '#section-sayt');
        alert('Kontent muvaffaqiyatli saqlandi!');
    };

    window.deleteSaytItem = function(id) {
        if (!confirm('Bu kontentni ochirishni tasdiqlaysizmi?')) return;
        saytContent = saytContent.filter(c => c.id !== id);
        saveSaytContent();
        renderSaytContent();
        addNotification('warning', 'Kontent ochirildi', 'Kontent muvaffaqiyatli ochirildi', '#section-sayt');
    };

    // ============ INITIALIZE SECTIONS ============
    renderXabarlarSection();
    renderBildirishnomalar();
    loadSozlamalar();

    function renderXabarlarSection() {
        const conversationsList = document.getElementById('conversationsList');
        if (conversationsList) {
            const convList = xabarlarData.conversations.map(c => `
                <div class="conversation-item ${c.unread > 0 ? 'unread' : ''} ${xabarlarData.activeConversation === c.id ? 'active' : ''}" 
                     onclick="selectConversation('${c.id}')">
                    <div class="conversation-avatar">
                        <div class="avatar" style="width: 44px; height: 44px; font-size: 14px;">${c.initials}</div>
                        <span class="status-indicator ${c.status}"></span>
                    </div>
                    <div class="conversation-info">
                        <div class="name">
                            <span>${c.name}</span>
                            <span class="time">${c.lastTime}</span>
                        </div>
                        <div class="last-message">${c.lastMessage}</div>
                    </div>
                </div>
            `).join('');
            conversationsList.innerHTML = `
                <div class="conversations-header"><h3>Xabarlar</h3></div>
                ${convList}
            `;
        }
        renderChat();
        updateXabarlarBadge();
    }

    const xabarlarObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-xabarlar' && mutation.target.classList.contains('active')) {
                renderXabarlarSection();
            }
        });
    });
    const xabarlarSection = document.getElementById('section-xabarlar');
    if (xabarlarSection) {
        xabarlarObserver.observe(xabarlarSection, { attributes: true, attributeFilter: ['class'] });
    }

    const bildirishnomalarObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-bildirishnomalar' && mutation.target.classList.contains('active')) {
                renderBildirishnomalar();
            }
        });
    });
    const bildirishnomalarSection = document.getElementById('section-bildirishnomalar');
    if (bildirishnomalarSection) {
        bildirishnomalarObserver.observe(bildirishnomalarSection, { attributes: true, attributeFilter: ['class'] });
    }

    const sozlamalarObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-sozlamalar' && mutation.target.classList.contains('active')) {
                loadSozlamalar();
            }
        });
    });
    const sozlamalarSection = document.getElementById('section-sozlamalar');
    if (sozlamalarSection) {
        sozlamalarObserver.observe(sozlamalarSection, { attributes: true, attributeFilter: ['class'] });
    }

    const saytObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.target.id === 'section-sayt' && mutation.target.classList.contains('active')) {
                renderSaytContent();
            }
        });
    });
    const saytSection = document.getElementById('section-sayt');
    if (saytSection) {
        saytObserver.observe(saytSection, { attributes: true, attributeFilter: ['class'] });
    }

    // Sayt kontenti Export/Import
    window.exportSaytContent = function() {
        const data = JSON.stringify(saytContent, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'sayt_content_backup.json';
        link.click();
        alert('Kontent eksport qilindi!');
    };

    window.importSaytContent = function() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    try {
                        const imported = JSON.parse(event.target.result);
                        if (Array.isArray(imported)) {
                            saytContent = imported;
                            saveSaytContent();
                            renderSaytContent();
                            alert('Kontent import qilindi!');
                        } else {
                            alert('Notogri fayl formati!');
                        }
                    } catch (err) {
                        alert('Faylni yuklab bolmadi!');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    };
});
