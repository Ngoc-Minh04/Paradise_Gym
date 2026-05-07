document.addEventListener('DOMContentLoaded', () => {
    initSidebar();
    renderContent('tong-quan'); // Default view
});

function initSidebar() {
    const dropdownHeaders = document.querySelectorAll('.nav-dropdown-header');
    dropdownHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            const dropdown = header.parentElement;
            dropdown.classList.toggle('open');
        });
    });

    const navItems = document.querySelectorAll('.nav-item[data-page], .sub-item[data-page]');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.getAttribute('data-page');
            
            // Remove active class from all
            document.querySelectorAll('.nav-item, .sub-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
            
            renderContent(page);
        });
    });
}

function renderContent(page) {
    const contentArea = document.getElementById('main-content');
    contentArea.innerHTML = ''; // Clear current content

    // Sync Sidebar Active State
    document.querySelectorAll('.nav-item, .sub-item').forEach(el => {
        el.classList.remove('active');
        if (el.getAttribute('data-page') === page) {
            el.classList.add('active');
            
            // If it's a sub-item, make sure parent dropdown is open
            const dropdown = el.closest('.nav-dropdown');
            if (dropdown) dropdown.classList.add('open');
        }
    });

    switch (page) {
        case 'tong-quan':
            renderDashboard(contentArea);
            break;
        case 'danh-sach-hoi-vien':
            renderMemberList(contentArea);
            break;
        case 'vao-ra':
            renderCheckInOut(contentArea);
            break;
        case 'them-moi':
            renderAddMember(contentArea);
            break;
        case 'danh-sach-het-han':
            renderExpiredList(contentArea);
            break;
        case 'lich-dao-tao-pt':
            renderPTTraining(contentArea);
            break;
        case 'dang-ky-pt':
            renderPTRegistration(contentArea);
            break;
        case 'goi-tap':
            renderPackageList(contentArea);
            break;
        case 'sinh-nhat':
            renderBirthdays(contentArea);
            break;
        case 'cham-cong':
            renderAttendanceDownload(contentArea);
            break;
        case 'xoa-ho-so':
            renderDeleteRecords(contentArea);
            break;
        default:
            contentArea.innerHTML = `<h2>${page} - Giao diện đang được phát triển</h2>`;
    }
}

// --- Render Views ---

function renderDashboard(container) {
    container.innerHTML = `
        <div class="dashboard-grid">
            <div class="dashboard-main">
                <!-- Top Stats -->
                <div class="stats-row">
                    <div class="stat-card-small">
                        <div class="icon-box" style="background: rgba(66, 133, 244, 0.1); color: #4285f4;">
                            <span class="material-symbols-outlined">person_add</span>
                        </div>
                        <div>
                            <p style="font-size: 0.75rem; color: gray;">Hội viên mới</p>
                            <h3 style="font-size: 1.25rem;">0</h3>
                        </div>
                    </div>
                    <div class="stat-card-small">
                        <div class="icon-box" style="background: rgba(255, 152, 0, 0.1); color: #ff9800;">
                            <span class="material-symbols-outlined">warning</span>
                        </div>
                        <div>
                            <p style="font-size: 0.75rem; color: gray;">Sắp hết hạn</p>
                            <h3 style="font-size: 1.25rem;">1</h3>
                        </div>
                    </div>
                    <div class="stat-card-small">
                        <div class="icon-box" style="background: rgba(156, 39, 176, 0.1); color: #9c27b0;">
                            <span class="material-symbols-outlined">calendar_today</span>
                        </div>
                        <div>
                            <p style="font-size: 0.75rem; color: gray;">Lịch tập PT hôm nay</p>
                            <h3 style="font-size: 1.25rem;">0</h3>
                        </div>
                    </div>
                    <div class="stat-card-small">
                        <div class="icon-box" style="background: rgba(244, 67, 54, 0.1); color: #f44336;">
                            <span class="material-symbols-outlined">person_off</span>
                        </div>
                        <div>
                            <p style="font-size: 0.75rem; color: gray;">Đã hết hạn</p>
                            <h3 style="font-size: 1.25rem;">4</h3>
                        </div>
                    </div>
                </div>

                <!-- Revenue Chart -->
                <div class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">Thống kê doanh thu</div>
                    </div>
                    <svg class="chart-placeholder" viewBox="0 0 800 150">
                        <path class="line-chart-path" d="M0,120 Q100,100 200,60 T400,40 T600,130 L800,130" />
                        <circle cx="50" cy="120" r="3" fill="#4285f4" />
                        <circle cx="200" cy="60" r="3" fill="#4285f4" />
                        <circle cx="400" cy="40" r="3" fill="#4285f4" />
                    </svg>
                </div>

                <!-- Registration Packages Chart -->
                <div class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">Số lượng gói đăng ký</div>
                        <div style="display: flex; gap: 8px;">
                            <select style="padding: 4px 8px; font-size: 0.75rem; width: auto;">
                                <option>Tháng này</option>
                            </select>
                        </div>
                    </div>
                    <svg class="chart-placeholder" viewBox="0 0 800 150">
                        <rect x="50" y="100" width="80" height="50" class="bar-green" />
                        <rect x="150" y="40" width="80" height="110" class="bar-green" />
                        <rect x="250" y="70" width="80" height="80" class="bar-green" />
                        <rect x="350" y="120" width="80" height="30" class="bar-green" />
                        <rect x="450" y="80" width="80" height="70" class="bar-green" />
                        <rect x="550" y="50" width="80" height="100" class="bar-green" />
                        <rect x="650" y="110" width="80" height="40" class="bar-green" />
                    </svg>
                </div>

                <!-- Hourly Member Attendance -->
                <div class="chart-card">
                    <div class="chart-header">
                        <div class="chart-title">Số lượng hội viên đến tập theo khung giờ</div>
                    </div>
                    <svg class="chart-placeholder" viewBox="0 0 800 150">
                        <path class="area-chart-path" d="M0,150 L50,80 L100,120 L150,140 L200,150 L400,150 L500,130 L600,140 L800,150 Z" />
                    </svg>
                </div>
            </div>

            <!-- Side Member List -->
            <div class="member-side-list">
                <div class="chart-title" style="margin-bottom: 16px;">
                    <span class="material-symbols-outlined" style="font-size: 18px;">group</span>
                    Hội viên đến tập hôm nay
                </div>
                <div class="scroll-list" style="max-height: none; flex: 1;">
                    ${mockData.members.map(m => `
                        <div class="member-side-item">
                            <img src="${m.image}" class="avatar" style="width: 32px; height: 32px;">
                            <div style="flex: 1;">
                                <p style="font-size: 0.8rem; font-weight: 600;">${m.name}</p>
                                <p style="font-size: 0.7rem; color: gray;">08:30 AM</p>
                            </div>
                            <span class="status-label ${m.status === 'Active' ? 'status-active' : 'status-done'}">
                                ${m.status === 'Active' ? 'Đang tập' : 'Đã về'}
                            </span>
                        </div>
                    `).join('')}
                </div>
            </div>
    `;
}

function renderMemberList(container, activeTab = 'member') {
    const totalMembers = mockData.members.length;
    const totalPTs = mockData.personalTrainers.length;
    const newMembers = 86; // Mock value
    const expiringMembers = mockData.members.filter(m => m.status === 'Expired').length;

    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <!-- Statistic Widgets -->
            <section class="stats-row-3">
                <div class="card" style="display: flex; align-items: center; gap: 20px; padding: 24px;">
                    <div class="icon-circle" style="background: rgba(0, 110, 42, 0.1); color: var(--primary);">
                        <span class="material-symbols-outlined" style="font-size: 32px; font-variation-settings: 'FILL' 1;">groups</span>
                    </div>
                    <div>
                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--on-surface-variant);">Tổng số ${activeTab === 'member' ? 'hội viên' : 'PT'}</p>
                        <p style="font-size: 1.5rem; font-weight: 700; margin-top: 4px;">${activeTab === 'member' ? totalMembers.toLocaleString() : totalPTs.toLocaleString()}</p>
                    </div>
                </div>
                <div class="card" style="display: flex; align-items: center; gap: 20px; padding: 24px;">
                    <div class="icon-circle" style="background: rgba(148, 239, 221, 0.2); color: #00695c;">
                        <span class="material-symbols-outlined" style="font-size: 32px; font-variation-settings: 'FILL' 1;">person_add</span>
                    </div>
                    <div>
                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--on-surface-variant);">Thêm mới tháng này</p>
                        <p style="font-size: 1.5rem; font-weight: 700; margin-top: 4px;">+${activeTab === 'member' ? 86 : 5}</p>
                    </div>
                </div>
                <div class="card" style="display: flex; align-items: center; gap: 20px; padding: 24px;">
                    <div class="icon-circle" style="background: rgba(254, 214, 91, 0.2); color: #745c00;">
                        <span class="material-symbols-outlined" style="font-size: 32px; font-variation-settings: 'FILL' 1;">running_with_errors</span>
                    </div>
                    <div>
                        <p style="font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--on-surface-variant);">Đang hoạt động</p>
                        <p style="font-size: 1.5rem; font-weight: 700; margin-top: 4px;">${activeTab === 'member' ? (totalMembers - expiringMembers) : totalPTs}</p>
                    </div>
                </div>
            </section>

            <div class="tabs-header">
                <div class="tab-item ${activeTab === 'member' ? 'active' : ''}" onclick="renderMemberList(document.getElementById('main-content'), 'member')">Hội viên</div>
                <div class="tab-item ${activeTab === 'pt' ? 'active' : ''}" onclick="renderMemberList(document.getElementById('main-content'), 'pt')">PT</div>
            </div>

            <!-- Table Actions -->
            <div class="table-actions">
                <div class="search-container" style="max-width: 400px;">
                    <span class="material-symbols-outlined" style="color: gray;">search</span>
                    <input type="text" placeholder="Tìm kiếm ${activeTab === 'member' ? 'hội viên' : 'PT'} theo tên..." style="width: 100%;">
                </div>
                <div class="filter-group">
                    <select style="width: auto;">
                        <option>${activeTab === 'member' ? 'Gói tập' : 'Chuyên môn'}: Tất cả</option>
                        ${activeTab === 'member' ? `
                            <option>Platinum</option>
                            <option>Yoga 1-on-1</option>
                        ` : `
                            <option>Yoga</option>
                            <option>HIIT</option>
                            <option>Boxing</option>
                        `}
                    </select>
                    <button class="btn btn-primary" style="display: flex; align-items: center; gap: 8px;" onclick="renderContent('them-moi')">
                        <span class="material-symbols-outlined">add</span>
                        Thêm ${activeTab === 'member' ? 'hội viên' : 'PT'} mới
                    </button>
                </div>
            </div>

            <!-- Content Table -->
            <div class="card" style="padding: 0; overflow: hidden;">
                <table class="member-table">
                    <thead>
                        <tr>
                            <th>Họ tên</th>
                            <th>${activeTab === 'member' ? 'Gói dịch vụ' : 'Chuyên môn'}</th>
                            <th>${activeTab === 'member' ? 'Ngày tham gia' : 'ID Nhân viên'}</th>
                            <th>Trạng thái</th>
                            <th style="text-align: right;">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${activeTab === 'member' ? renderMembersTable() : renderPTTable()}
                    </tbody>
                </table>

                <!-- Pagination -->
                <div class="pagination">
                    <p style="font-size: 0.85rem; color: var(--on-surface-variant);">
                        Hiển thị <span style="font-weight: 700;">1-${activeTab === 'member' ? mockData.members.length : mockData.personalTrainers.length}</span> trong <span style="font-weight: 700;">${activeTab === 'member' ? '1,284' : '15'}</span> ${activeTab === 'member' ? 'hội viên' : 'PT'}
                    </p>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button class="page-btn" disabled><span class="material-symbols-outlined">chevron_left</span></button>
                        <button class="page-btn active">1</button>
                        <button class="page-btn"><span class="material-symbols-outlined">chevron_right</span></button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderMembersTable(membersList = mockData.members) {
    return membersList.map(m => {
        let statusColor = 'var(--primary)';
        let statusText = 'Đang hoạt động';
        let dotColor = 'var(--primary)';
        let textColor = 'inherit';
        let bgColor = 'transparent';

        if (m.status === 'Expired') {
            statusColor = 'var(--error)';
            statusText = 'Đã hết hạn';
            dotColor = 'var(--error)';
        } else if (m.isExpiringSoon) {
            statusColor = 'var(--warning)';
            statusText = 'Sắp hết hạn';
            dotColor = 'var(--warning)';
        } else if (m.status === 'Unregistered') {
            statusColor = 'var(--on-surface-variant)';
            statusText = 'Chưa đăng ký';
            dotColor = '#ccc';
            textColor = 'var(--on-unregistered)';
            bgColor = 'var(--unregistered)';
        }

        return `
            <tr onclick="showDetailModal('member', ${m.id})" style="cursor: pointer; background: ${bgColor}; color: ${textColor};">
                <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <img src="${m.image}" class="avatar">
                        <div>
                            <p style="font-weight: 700; display: flex; align-items: center; gap: 4px;">
                                ${m.name}
                                ${m.hasPT ? '<span class="material-symbols-outlined" style="font-size: 16px; color: #fbc02d; font-variation-settings: \'FILL\' 1;">star</span>' : ''}
                            </p>
                            <p style="font-size: 0.75rem; color: var(--on-surface-variant);">ID: #PG-2024-${m.id.toString().padStart(3, '0')}</p>
                        </div>
                    </div>
                </td>
                <td>
                    <span style="padding: 4px 12px; border-radius: 20px; background: rgba(115, 92, 0, 0.1); color: var(--secondary); font-size: 13px; font-weight: 700; border: 1px solid rgba(115, 92, 0, 0.1);">
                        ${m.package}
                    </span>
                </td>
                <td style="font-size: 0.85rem; color: var(--on-surface-variant);">${m.joinDate}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 6px; color: ${statusColor};">
                        <span style="width: 8px; height: 8px; border-radius: 50%; background: ${dotColor};"></span>
                        <span style="font-size: 0.85rem; font-weight: 600;">${statusText}</span>
                    </div>
                </td>
                <td style="text-align: right;">
                    <div style="display: flex; justify-content: flex-end; gap: 8px;">
                        <button class="btn-icon" onclick="event.stopPropagation(); showDetailModal('member', ${m.id})"><span class="material-symbols-outlined">edit</span></button>
                        <button class="btn-icon" onclick="event.stopPropagation(); showDetailModal('member', ${m.id})"><span class="material-symbols-outlined">visibility</span></button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function renderExpiredList(container) {
    const expiredMembers = mockData.members.filter(m => m.status === 'Expired' || m.isExpiringSoon);

    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <div class="header-title" style="margin-bottom: 32px;">
                <h2 style="font-size: 1.75rem; font-weight: 700;">Danh sách hội viên hết hạn</h2>
                <p style="color: var(--on-surface-variant);">Theo dõi và quản lý gia hạn cho hội viên</p>
            </div>

            <!-- Table Actions -->
            <div class="table-actions">
                <div class="search-container" style="max-width: 400px;">
                    <span class="material-symbols-outlined" style="color: gray;">search</span>
                    <input type="text" placeholder="Tìm kiếm hội viên theo tên..." style="width: 100%;">
                </div>
                <div class="filter-group">
                    <select style="width: auto;">
                        <option>Tất cả trạng thái hết hạn</option>
                        <option>Đã hết hạn</option>
                        <option>Sắp hết hạn</option>
                    </select>
                </div>
            </div>

            <!-- Content Table -->
            <div class="card" style="padding: 0; overflow: hidden;">
                <table class="member-table">
                    <thead>
                        <tr>
                            <th>Họ tên</th>
                            <th>Gói dịch vụ</th>
                            <th>Ngày tham gia</th>
                            <th>Trạng thái</th>
                            <th style="text-align: right;">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${expiredMembers.length > 0 ? renderMembersTable(expiredMembers) : '<tr><td colspan="5" style="text-align: center; padding: 40px; color: gray;">Không có hội viên nào hết hạn.</td></tr>'}
                    </tbody>
                </table>

                <!-- Pagination -->
                <div class="pagination">
                    <p style="font-size: 0.85rem; color: var(--on-surface-variant);">
                        Hiển thị <span style="font-weight: 700;">${expiredMembers.length}</span> trong <span style="font-weight: 700;">${expiredMembers.length}</span> hội viên
                    </p>
                </div>
            </div>
        </div>
    `;
}

function renderPTTraining(container) {
    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <div class="header-title" style="margin-bottom: 32px;">
                <h2 style="font-size: 1.75rem; font-weight: 700;">Lịch đào tạo PT</h2>
                <p style="color: var(--on-surface-variant);">Quản lý lịch trình huấn luyện của các PT tại Paradise Gym</p>
            </div>

            <!-- Enhanced Header Actions -->
            <div class="table-actions" style="background: white; padding: 16px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.02); margin-bottom: 24px;">
                <div style="display: flex; gap: 16px; flex: 1; align-items: center;">
                    <div class="search-container" style="max-width: 350px; flex: 1;">
                        <span class="material-symbols-outlined" style="color: gray;">search</span>
                        <input type="text" placeholder="Tìm kiếm tên PT hoặc hội viên..." style="width: 100%;">
                    </div>
                    
                    <button class="btn" style="display: flex; align-items: center; gap: 8px; background: var(--surface-container); border: 1px solid var(--surface-variant); padding: 8px 16px; border-radius: 10px; cursor: pointer; transition: 0.2s;">
                        <span class="material-symbols-outlined" style="font-size: 20px;">filter_list</span>
                        <span style="font-weight: 600; font-size: 0.9rem;">Bộ lọc</span>
                    </button>
                    
                    <button class="btn" id="reload-pt-btn" style="display: flex; align-items: center; gap: 8px; background: var(--surface-container); border: 1px solid var(--surface-variant); padding: 8px 16px; border-radius: 10px; cursor: pointer; transition: 0.2s;" onclick="reloadPTContent(this)">
                        <span class="material-symbols-outlined" style="font-size: 20px;">refresh</span>
                        <span style="font-weight: 600; font-size: 0.9rem;">Tải lại</span>
                    </button>
                </div>
                
                <button class="btn btn-primary" style="display: flex; align-items: center; gap: 8px;">
                    <span class="material-symbols-outlined">event</span>
                    Xếp lịch mới
                </button>
            </div>

            <!-- Training Schedule Table -->
            <div class="card" style="padding: 0; overflow: hidden;">
                <table class="member-table">
                    <thead>
                        <tr>
                            <th>Huấn luyện viên</th>
                            <th>Hội viên</th>
                            <th>Ngày tập</th>
                            <th>Thời gian</th>
                            <th>Nội dung tập luyện</th>
                            <th style="text-align: right;">Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${mockData.trainingSchedules.map(s => {
                            const pt = mockData.personalTrainers.find(p => p.name === s.ptName);
                            const member = mockData.members.find(m => m.name === s.memberName);
                            const formattedDate = s.date.split('-').reverse().join('/');
                            
                            return `
                                <tr>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 12px;">
                                            <img src="${pt ? pt.image : 'https://via.placeholder.com/40'}" class="avatar" style="width: 32px; height: 32px;">
                                            <p style="font-weight: 600; font-size: 0.9rem;">${s.ptName}</p>
                                        </div>
                                    </td>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 12px;">
                                            <img src="${member ? member.image : 'https://via.placeholder.com/40'}" class="avatar" style="width: 32px; height: 32px;">
                                            <p style="font-size: 0.9rem;">${s.memberName}</p>
                                        </div>
                                    </td>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 6px; color: var(--on-surface-variant); font-size: 0.85rem; font-weight: 600;">
                                            <span class="material-symbols-outlined" style="font-size: 16px; color: var(--primary);">calendar_month</span>
                                            ${formattedDate}
                                        </div>
                                    </td>
                                    <td>
                                        <div style="display: flex; align-items: center; gap: 6px; color: var(--on-surface-variant); font-size: 0.85rem;">
                                            <span class="material-symbols-outlined" style="font-size: 16px;">schedule</span>
                                            ${s.time} - ${s.endTime}
                                        </div>
                                    </td>
                                    <td>
                                        <span style="padding: 4px 10px; border-radius: 8px; background: rgba(0, 110, 42, 0.05); color: var(--primary); font-size: 0.8rem; font-weight: 700; border: 1px solid rgba(0, 110, 42, 0.1);">
                                            ${s.type}
                                        </span>
                                    </td>
                                    <td style="text-align: right;">
                                        <span style="display: inline-flex; align-items: center; gap: 6px; color: var(--primary); font-size: 0.8rem; font-weight: 700;">
                                            <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--primary);"></span>
                                            Đã xác nhận
                                        </span>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

window.reloadPTContent = function(btn) {
    const icon = btn.querySelector('.material-symbols-outlined');
    icon.style.transition = 'transform 0.5s ease';
    icon.style.transform = 'rotate(360deg)';
    
    // Simulate reloading
    setTimeout(() => {
        renderPTTraining(document.getElementById('main-content'));
    }, 500);
}

window.updateWards = function(district) {
    const wardSelect = document.getElementById('select-ward');
    if (!wardSelect) return;

    // Clear current options
    wardSelect.innerHTML = '<option value="">Chọn Phường/Xã</option>';

    if (district && mockData.addressData[district]) {
        mockData.addressData[district].forEach(ward => {
            const option = document.createElement('option');
            option.value = ward;
            option.textContent = ward;
            wardSelect.appendChild(option);
        });
    }
}

function renderPTRegistration(container) {
    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <div class="header-title" style="margin-bottom: 32px;">
                <h2 style="font-size: 1.75rem; font-weight: 700;">Đăng ký lịch tập PT</h2>
                <p style="color: var(--on-surface-variant);">Sắp xếp và quản lý các buổi huấn luyện cá nhân</p>
            </div>

            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 32px; align-items: start;">
                <!-- Registration Form -->
                <div class="card" style="padding: 32px;">
                    <h3 style="margin-bottom: 24px; font-weight: 700;">Thông tin lịch tập mới</h3>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px;">
                        <!-- PT Selection -->
                        <div>
                            <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 12px;">1. Chọn Huấn luyện viên</label>
                            <div class="search-container" style="margin-bottom: 12px;">
                                <span class="material-symbols-outlined" style="font-size: 18px; color: gray;">search</span>
                                <input type="text" placeholder="Tìm tên PT..." style="font-size: 0.85rem; padding: 8px;">
                            </div>
                            <div style="max-height: 200px; overflow-y: auto; border: 1px solid var(--surface-variant); border-radius: 12px; padding: 8px;">
                                ${mockData.personalTrainers.map(pt => `
                                    <div class="nav-item" style="padding: 8px; font-size: 0.85rem; border-radius: 8px; margin-bottom: 4px; display: flex; align-items: center; gap: 10px; cursor: pointer;">
                                        <img src="${pt.image}" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;">
                                        <span style="font-weight: 500;">${pt.name}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Member Selection -->
                        <div>
                            <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 12px;">2. Chọn Hội viên</label>
                            <div class="search-container" style="margin-bottom: 12px;">
                                <span class="material-symbols-outlined" style="font-size: 18px; color: gray;">search</span>
                                <input type="text" placeholder="Tìm tên hội viên..." style="font-size: 0.85rem; padding: 8px;">
                            </div>
                            <div style="max-height: 200px; overflow-y: auto; border: 1px solid var(--surface-variant); border-radius: 12px; padding: 8px;">
                                ${mockData.members.map(m => `
                                    <div class="nav-item" style="padding: 8px; font-size: 0.85rem; border-radius: 8px; margin-bottom: 4px; display: flex; align-items: center; gap: 10px; cursor: pointer;">
                                        <img src="${m.image}" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;">
                                        <span style="font-weight: 500;">${m.name}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <!-- Details Selection -->
                    <div class="form-grid" style="grid-template-columns: repeat(3, 1fr); gap: 20px;">
                        <div class="form-group">
                            <label>3. Loại hình tập</label>
                            <select>
                                <option>Hatha Yoga</option>
                                <option>HIIT Intensity</option>
                                <option>Boxing Foundation</option>
                                <option>Weight Loss</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>4. Chọn ngày</label>
                            <div class="input-with-icon">
                                <span class="material-symbols-outlined">calendar_today</span>
                                <input type="text" id="pt-date-picker" placeholder="Chọn ngày tập">
                            </div>
                        </div>
                        <div class="form-group">
                            <label>5. Khung giờ</label>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <input type="time" value="08:00">
                                <span>-</span>
                                <input type="time" value="09:30">
                            </div>
                        </div>
                    </div>

                    <button class="btn btn-primary" style="width: 100%; margin-top: 40px; padding: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 10px;" onclick="alert('Đã xếp lịch huấn luyện thành công!')">
                        <span class="material-symbols-outlined">verified</span>
                        Xác nhận đặt lịch
                    </button>
                </div>

                <!-- Recent Summary -->
                <div class="card" style="padding: 32px; background: var(--surface-container-lowest);">
                    <h4 style="margin-bottom: 20px; font-weight: 700; display: flex; align-items: center; gap: 8px;">
                        <span class="material-symbols-outlined" style="color: var(--primary);">history</span>
                        Lịch đã đặt gần đây
                    </h4>
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        ${mockData.trainingSchedules.slice(0, 5).map(s => `
                            <div style="padding: 16px; background: white; border-radius: 12px; border: 1px solid var(--surface-variant); border-left: 4px solid var(--primary);">
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                                    <span style="font-size: 0.75rem; font-weight: 700; color: var(--primary);">${s.type}</span>
                                    <span style="font-size: 0.7rem; color: gray;">${s.date.split('-').reverse().join('/')}</span>
                                </div>
                                <p style="font-weight: 600; font-size: 0.9rem; margin-bottom: 4px;">${s.memberName}</p>
                                <p style="font-size: 0.8rem; color: var(--on-surface-variant);">PT: ${s.ptName} | ${s.time}</p>
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn" style="width: 100%; margin-top: 24px; font-size: 0.85rem; color: var(--primary); font-weight: 600; background: transparent; border: 1px dashed var(--primary);" onclick="renderContent('lich-dao-tao-pt')">
                        Xem tất cả lịch đào tạo
                    </button>
                </div>
            </div>
        </div>
    `;

    // Initialize Air Datepicker for PT Registration
    const localeVi = {
        days: ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'],
        daysShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        daysMin: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        months: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        monthsShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        today: 'Hôm nay',
        clear: 'Xóa',
        dateFormat: 'dd/mm/yyyy',
        timeFormat: 'HH:mm',
        firstDay: 1
    };

    new AirDatepicker('#pt-date-picker', {
        locale: localeVi,
        autoClose: true,
        selectedDates: [new Date()],
        navTitles: {
            days: 'Tháng <i>M</i>&nbsp;năm <i>yyyy</i>',
            months: 'Năm <i>yyyy</i>'
        },
        onRenderCell({date, cellType}) {
            if (cellType === 'month') {
                return {
                    html: `<div style="font-size: 0.85rem;">Tháng</div><div style="font-size: 1.1rem; font-weight: 700;">${date.getMonth() + 1}</div>`
                }
            }
            if (cellType === 'year') {
                return {
                    html: `<div style="font-size: 1.1rem; font-weight: 700;">${date.getFullYear()}</div>`
                }
            }
        }
    });
}

function renderPTTable() {
    return mockData.personalTrainers.map(pt => `
        <tr onclick="showDetailModal('pt', ${pt.id})" style="cursor: pointer;">
            <td>
                <div style="display: flex; align-items: center; gap: 12px;">
                    <img src="${pt.image}" class="avatar">
                    <div>
                        <p style="font-weight: 700; color: var(--on-surface);">${pt.name}</p>
                        <p style="font-size: 0.75rem; color: var(--on-surface-variant);">ID: #PT-00${pt.id}</p>
                    </div>
                </div>
            </td>
            <td>
                <span style="padding: 4px 12px; border-radius: 20px; background: rgba(0, 110, 42, 0.1); color: var(--primary); font-size: 13px; font-weight: 700; border: 1px solid rgba(0, 110, 42, 0.1);">
                    ${pt.specialty}
                </span>
            </td>
            <td style="font-size: 0.85rem; color: var(--on-surface-variant);">NV-00${pt.id}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 6px; color: var(--primary);">
                    <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--primary);"></span>
                    <span style="font-size: 0.85rem; font-weight: 600;">Đang làm việc</span>
                </div>
            </td>
            <td style="text-align: right;">
                <div style="display: flex; justify-content: flex-end; gap: 8px;">
                    <button class="btn-icon" onclick="event.stopPropagation(); showDetailModal('pt', ${pt.id})"><span class="material-symbols-outlined">edit</span></button>
                    <button class="btn-icon" onclick="event.stopPropagation(); showDetailModal('pt', ${pt.id})"><span class="material-symbols-outlined">visibility</span></button>
                </div>
            </td>
        </tr>
    `).join('');
}

// --- Modal Functions ---

window.closeModal = function() {
    const modal = document.getElementById('detail-modal');
    if (modal) {
        modal.classList.remove('show');
        // Ensure it's hidden after transition
        setTimeout(() => {
            if (!modal.classList.contains('show')) {
                modal.style.display = 'none';
            }
        }, 300);
    }
}

window.showDetailModal = function(type, id) {
    const modal = document.getElementById('detail-modal');
    const modalBody = document.getElementById('modal-body');
    const modalTitle = document.getElementById('modal-title');
    
    if (!modal || !modalBody) return;

    let data;
    if (type === 'member') {
        data = mockData.members.find(m => m.id === id);
        modalTitle.innerText = 'Chi tiết hội viên';
        modalBody.innerHTML = `
            <div style="text-align: center; margin-bottom: 24px;">
                <img src="${data.image}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid var(--primary-container);">
                <h2 style="margin-top: 16px;">${data.name}</h2>
                <p style="color: gray;">${data.email}</p>
            </div>
            <div class="detail-row"><span class="detail-label">Mã hội viên</span><span class="detail-value">#PG-2024-${data.id.toString().padStart(3, '0')}</span></div>
            <div class="detail-row"><span class="detail-label">Gói dịch vụ</span><span class="detail-value">${data.package}</span></div>
            <div class="detail-row"><span class="detail-label">Ngày tham gia</span><span class="detail-value">${data.joinDate}</span></div>
            <div class="detail-row"><span class="detail-label">Ngày hết hạn</span><span class="detail-value">${data.expiryDate}</span></div>
            <div class="detail-row"><span class="detail-label">Trạng thái</span><span class="detail-value" style="color: ${data.status === 'Active' ? 'var(--primary)' : 'var(--error)'}">${data.status === 'Active' ? 'Đang hoạt động' : 'Đã hết hạn'}</span></div>
        `;
    } else {
        data = mockData.personalTrainers.find(pt => pt.id === id);
        modalTitle.innerText = 'Chi tiết Huấn luyện viên';
        modalBody.innerHTML = `
            <div style="text-align: center; margin-bottom: 24px;">
                <img src="${data.image}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 4px solid var(--primary-container);">
                <h2 style="margin-top: 16px;">HLV. ${data.name}</h2>
                <p style="color: gray;">Chuyên gia fitness</p>
            </div>
            <div class="detail-row"><span class="detail-label">Mã nhân viên</span><span class="detail-value">NV-00${data.id}</span></div>
            <div class="detail-row"><span class="detail-label">Chuyên môn</span><span class="detail-value">${data.specialty}</span></div>
            <div class="detail-row"><span class="detail-label">Trạng thái</span><span class="detail-value" style="color: var(--primary)">Đang làm việc</span></div>
            <div class="detail-row"><span class="detail-label">Kinh nghiệm</span><span class="detail-value">5 năm</span></div>
        `;
    }

    modal.style.display = 'flex';
    // Trigger reflow for transition
    modal.offsetHeight;
    modal.classList.add('show');
    
    // Close modal when clicking outside
    modal.onclick = function(event) {
        if (event.target == modal) closeModal();
    }
}

function renderAddMember(container, activeSection = 'info') {
    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <div class="header-title" style="margin-bottom: 32px;">
                <h2 style="font-size: 1.75rem; font-weight: 700;">Thêm mới hội viên</h2>
                <p style="color: var(--on-surface-variant);">Tạo hồ sơ và đăng ký gói tập cho hội viên mới</p>
            </div>

            <div class="section-toggle">
                <div class="toggle-item ${activeSection === 'info' ? 'active' : ''}" onclick="renderAddMember(document.getElementById('main-content'), 'info')">Đăng ký hội viên</div>
                <div class="toggle-item ${activeSection === 'package' ? 'active' : ''}" onclick="renderAddMember(document.getElementById('main-content'), 'package')">Đăng ký gói tập</div>
            </div>

            <div class="card" style="padding: 32px;">
                <div style="display: flex; gap: 40px;">
                    <div class="profile-upload-container">
                        <input type="file" id="member-photo-input" accept="image/*" style="display: none;">
                        <div class="avatar-wrapper" onclick="document.getElementById('member-photo-input').click()" style="cursor: pointer;">
                            <div class="avatar-preview" id="photo-preview">
                                <span class="material-symbols-outlined" style="font-size: 48px; color: #ccc;">person</span>
                            </div>
                            <div class="camera-btn">
                                <span class="material-symbols-outlined" style="font-size: 20px;">photo_camera</span>
                            </div>
                        </div>
                        <p style="font-size: 0.8rem; color: var(--on-surface-variant); text-align: center; margin-top: 12px;">Tải lên ảnh chân dung</p>
                    </div>

                    ${activeSection === 'info' ? `
                        <div style="flex: 1;">
                            <div class="form-grid">
                                <div class="form-group"><label>Mã hội viên</label><input type="text" placeholder="HV-0001"></div>
                                <div class="form-group"><label>Họ và tên</label><input type="text" placeholder="Nhập tên hội viên"></div>
                                <div class="form-group">
                                    <label>Ngày sinh</label>
                                    <div class="input-with-icon">
                                        <span class="material-symbols-outlined">calendar_today</span>
                                        <input type="text" id="birthday-picker" placeholder="Chọn ngày sinh">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Giới tính</label>
                                    <select><option>Nam</option><option>Nữ</option><option>Khác</option></select>
                                </div>
                                <div class="form-group"><label>Số điện thoại</label><input type="tel" placeholder="0123 456 789"></div>
                                <div class="form-group"><label>Email</label><input type="email" placeholder="email@example.com"></div>
                                <div class="form-group"><label>Chi nhánh</label><select><option>Paradise Gym Quận 1</option><option>Paradise Gym Quận 7</option></select></div>
                                <div class="form-group"><label>Phòng tập</label><select><option>Phòng A</option><option>Phòng B</option></select></div>
                                <div class="form-group"><label>Loại hồ sơ</label><select><option>Hội viên mới</option><option>Chuyển nhượng</option></select></div>
                                <div class="form-group">
                                    <label>Ngày đăng ký</label>
                                    <div class="input-with-icon">
                                        <span class="material-symbols-outlined">event_available</span>
                                        <input type="text" id="join-date-picker" placeholder="Chọn ngày đăng ký">
                                    </div>
                                </div>
                                <div class="form-group"><label>Nơi sinh</label><input type="text" placeholder="Hồ Chí Minh"></div>
                                <div class="form-group"><label>Tỉnh/Thành phố</label><select><option>TP. Hồ Chí Minh</option><option>Hà Nội</option></select></div>
                                <div class="form-group">
                                    <label>Quận/Huyện</label>
                                    <select id="select-district" onchange="updateWards(this.value)">
                                        <option value="">Chọn Quận/Huyện</option>
                                        ${Object.keys(mockData.addressData).map(d => `<option value="${d}">${d}</option>`).join('')}
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Phường/Xã</label>
                                    <select id="select-ward">
                                        <option value="">Chọn Phường/Xã</option>
                                    </select>
                                </div>
                                <div class="form-group" style="grid-column: span 2;"><label>Số nhà/Đường</label><input type="text"></div>
                            </div>
                            <button class="btn btn-primary" style="margin-top: 32px; width: 200px;">Lưu thông tin</button>
                        </div>
                    ` : `
                        <div style="flex: 1;">
                            <div class="form-grid">
                                <div class="form-group"><label>Tên gói tập</label><select><option>Platinum - 12 Tháng</option><option>Gold - 6 Tháng</option></select></div>
                                <div class="form-group"><label>Giá gói tập</label><input type="text" placeholder="5,000,000"></div>
                                <div class="form-group">
                                    <label>Từ ngày</label>
                                    <div class="input-with-icon">
                                        <span class="material-symbols-outlined">calendar_today</span>
                                        <input type="text" id="start-date-picker" placeholder="Chọn ngày bắt đầu">
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Đến ngày</label>
                                    <div class="input-with-icon">
                                        <span class="material-symbols-outlined">event_busy</span>
                                        <input type="text" id="end-date-picker" placeholder="Chọn ngày kết thúc">
                                    </div>
                                </div>
                                <div class="form-group"><label>Trạng thái đăng ký</label><select><option>Chờ thanh toán</option><option>Đã kích hoạt</option></select></div>
                                <div class="form-group"><label>Mã giảm giá</label><input type="text"></div>
                                <div class="form-group"><label>Cần thanh toán</label><input type="text" readonly value="5,000,000"></div>
                                <div class="form-group"><label>Tiền khách đưa</label><input type="text"></div>
                                <div class="form-group">
                                    <label>Ngày thanh toán</label>
                                    <div class="input-with-icon">
                                        <span class="material-symbols-outlined">payments</span>
                                        <input type="text" id="payment-date-picker" placeholder="Chọn ngày thanh toán">
                                    </div>
                                </div>
                                <div class="form-group"><label>Khách nợ</label><input type="text" value="0"></div>
                                <div class="form-group" style="grid-column: span 3;"><label>Ghi chú</label><textarea rows="3"></textarea></div>
                            </div>
                            <button class="btn btn-primary" style="margin-top: 32px; width: 200px;">Hoàn tất đăng ký</button>
                        </div>
                    `}
                </div>
            </div>
        </div>
    `;

    // Initialize photo upload listener
    const photoInput = document.getElementById('member-photo-input');
    const photoPreview = document.getElementById('photo-preview');
    if (photoInput && photoPreview) {
        photoInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    photoPreview.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
                }
                reader.readAsDataURL(file);
            }
        });
    }

    // Initialize Air Datepicker
    const localeVi = {
        days: ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'],
        daysShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        daysMin: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
        months: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        monthsShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
        today: 'Hôm nay',
        clear: 'Xóa',
        dateFormat: 'dd/mm/yyyy',
        timeFormat: 'HH:mm',
        firstDay: 1
    };

    if (activeSection === 'info') {
        new AirDatepicker('#birthday-picker', {
            locale: localeVi,
            autoClose: true,
            navTitles: {
                days: 'Tháng <i>M</i>&nbsp;năm <i>yyyy</i>',
                months: 'Năm <i>yyyy</i>'
            },
            onRenderCell({date, cellType}) {
                if (cellType === 'month') {
                    return {
                        html: `<div style="font-size: 0.85rem;">Tháng</div><div style="font-size: 1.1rem; font-weight: 700;">${date.getMonth() + 1}</div>`
                    }
                }
                if (cellType === 'year') {
                    return {
                        html: `<div style="font-size: 1.1rem; font-weight: 700;">${date.getFullYear()}</div>`
                    }
                }
            }
        });
        
        new AirDatepicker('#join-date-picker', {
            locale: localeVi,
            autoClose: true,
            selectedDates: [new Date()],
            navTitles: {
                days: 'Tháng <i>M</i>&nbsp;năm <i>yyyy</i>',
                months: 'Năm <i>yyyy</i>'
            },
            onRenderCell({date, cellType}) {
                if (cellType === 'month') {
                    return {
                        html: `<div style="font-size: 0.85rem;">Tháng</div><div style="font-size: 1.1rem; font-weight: 700;">${date.getMonth() + 1}</div>`
                    }
                }
            }
        });
    }

    if (activeSection === 'package') {
        const commonConfig = {
            locale: localeVi,
            autoClose: true,
            navTitles: {
                days: 'Tháng <i>M</i>&nbsp;năm <i>yyyy</i>',
                months: 'Năm <i>yyyy</i>'
            },
            onRenderCell({date, cellType}) {
                if (cellType === 'month') {
                    return {
                        html: `<div style="font-size: 0.85rem;">Tháng</div><div style="font-size: 1.1rem; font-weight: 700;">${date.getMonth() + 1}</div>`
                    }
                }
                if (cellType === 'year') {
                    return {
                        html: `<div style="font-size: 1.1rem; font-weight: 700;">${date.getFullYear()}</div>`
                    }
                }
            }
        };

        new AirDatepicker('#start-date-picker', {
            ...commonConfig,
            selectedDates: [new Date()]
        });

        new AirDatepicker('#end-date-picker', commonConfig);
        
        new AirDatepicker('#payment-date-picker', {
            ...commonConfig,
            selectedDates: [new Date()]
        });
    }
}

function renderPackageList(container) {
    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <div class="header-title" style="margin-bottom: 40px;">
                <h2 style="font-size: 2rem; font-weight: 800; letter-spacing: -0.5px;">Gói dịch vụ cao cấp</h2>
                <p style="color: var(--on-surface-variant); font-size: 1.1rem;">Lựa chọn lộ trình tập luyện phù hợp nhất với mục tiêu của bạn</p>
            </div>
            
            <div class="card-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 32px;">
                ${mockData.packages.map(p => `
                    <div class="card pricing-card" style="padding: 40px 32px; display: flex; flex-direction: column; position: relative; overflow: hidden; border-top: 8px solid ${p.color}; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); background: white; border-radius: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                        <div style="margin-bottom: 32px;">
                            <div style="display: inline-block; padding: 6px 12px; border-radius: 100px; background: ${p.color}15; color: ${p.color}; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 16px;">
                                ${p.name.includes('Platinum') ? 'Phổ biến nhất' : 'Thành viên'}
                            </div>
                            <h3 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 12px; color: var(--on-surface);">${p.name}</h3>
                            <div style="display: flex; align-items: baseline; gap: 6px;">
                                <span style="font-size: 2.25rem; font-weight: 900; color: var(--on-surface);">${p.price}</span>
                                <span style="color: var(--on-surface-variant); font-size: 0.9rem; font-weight: 500;">/ ${p.duration}</span>
                            </div>
                        </div>
                        
                        <div style="flex: 1;">
                            <p style="font-weight: 700; font-size: 0.85rem; margin-bottom: 20px; text-transform: uppercase; color: var(--on-surface-variant); letter-spacing: 1px; display: flex; align-items: center; gap: 8px;">
                                <span style="width: 20px; height: 1px; background: ${p.color};"></span>
                                Quyền lợi đặc quyền
                            </p>
                            <ul style="list-style: none; padding: 0;">
                                ${p.features.map(f => `
                                    <li style="display: flex; align-items: center; gap: 14px; font-size: 0.95rem; margin-bottom: 16px; color: var(--on-surface);">
                                        <div style="min-width: 22px; height: 22px; border-radius: 50%; background: ${p.color}15; display: flex; align-items: center; justify-content: center;">
                                            <span class="material-symbols-outlined" style="font-size: 14px; color: ${p.color}; font-variation-settings: 'wght' 700;">check</span>
                                        </div>
                                        ${f}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        
                        <button class="btn btn-primary" style="width: 100%; margin-top: 40px; background: ${p.color}; border: none; padding: 16px; border-radius: 16px; font-weight: 800; color: white; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 4px 15px ${p.color}40;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 25px ${p.color}60'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px ${p.color}40'">
                            Cấu hình gói ngay
                        </button>
                    </div>
                `).join('')}
            </div>

            <!-- Modern Promotion Banner -->
            <div class="card" style="margin-top: 60px; padding: 48px; background: linear-gradient(135deg, #006e2a 0%, #004d1a 100%); color: white; border-radius: 32px; border: none; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 20px 40px rgba(0, 110, 42, 0.2);">
                <div style="position: absolute; right: -50px; top: -50px; width: 200px; height: 200px; background: rgba(255,255,255,0.1); border-radius: 50%;"></div>
                <div style="position: absolute; left: 10%; bottom: -30px; width: 100px; height: 100px; background: rgba(255,255,255,0.05); border-radius: 50%;"></div>
                
                <div style="position: relative; z-index: 1; flex: 1;">
                    <div style="display: inline-block; padding: 4px 12px; background: rgba(255,255,255,0.2); border-radius: 100px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; margin-bottom: 16px;">Chương trình đặc biệt</div>
                    <h3 style="font-size: 2rem; font-weight: 900; margin-bottom: 12px;">Ưu đãi hè rực rỡ 2024</h3>
                    <p style="font-size: 1.1rem; opacity: 0.9; max-width: 500px;">Giảm ngay <span style="font-weight: 900; color: #ffeb3b;">20%</span> cho tất cả các gói tập 12 tháng. Tặng kèm bộ quà tặng Paradise Gym trị giá 1.500.000đ.</p>
                </div>
                
                <button class="btn" style="position: relative; z-index: 1; background: white; color: #006e2a; font-weight: 800; padding: 18px 36px; border-radius: 18px; font-size: 1rem; border: none; cursor: pointer; transition: all 0.3s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
                    Tạo mã khuyến mãi
                </button>
            </div>
        </div>
    `;
}

function renderBirthdays(container) {
    const months = [
        "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
        "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
    ];

    const grouped = {};
    mockData.members.forEach(m => {
        if (m.birthday) {
            const mMonth = parseInt(m.birthday.split('-')[1]);
            if (!grouped[mMonth]) grouped[mMonth] = [];
            grouped[mMonth].push(m);
        }
    });

    container.innerHTML = `
        <div class="birthday-container">
            <!-- Confetti Rain Layer -->
            <div id="confetti-rain" class="confetti-container"></div>
            
            <!-- Glowing Background Blobs -->
            <div class="glow-blob blob-1"></div>
            <div class="glow-blob blob-2"></div>
            <div class="glow-blob blob-3"></div>

            <div class="stagger-up" style="position: relative; z-index: 1;">
                <div style="display: flex; justify-content: center; gap: 20px; margin-bottom: 20px;">
                    <span class="animated-balloon" style="font-size: 50px;">🎈</span>
                    <h1 class="bday-hero-title shimmer-text">Happy Celebration</h1>
                    <span class="animated-balloon" style="font-size: 50px; animation-delay: 0.5s;">🎈</span>
                </div>
                <p class="bday-hero-subtitle">Nơi tình thân và sức khỏe Paradise Gym hội ngộ</p>
            </div>
            
            <div class="timeline">
                ${months.map((name, index) => {
                    const mIndex = index + 1;
                    const members = grouped[mIndex] || [];
                    if (members.length === 0) return '';

                    return `
                        <div class="timeline-month stagger-up" style="animation-delay: ${index * 0.15}s">
                            <div class="timeline-node"></div>
                            <div class="timeline-month-label shimmer-text">${name}</div>
                            
                            <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 32px;">
                                ${members.map((m, mIdx) => `
                                    <div class="glass-card stagger-up" style="animation-delay: ${(index * 0.2) + (mIdx * 0.1)}s; position: relative;">
                                        <div class="birthday-star">⭐</div>
                                        <div style="display: flex; gap: 20px; align-items: center; margin-bottom: 24px;">
                                            <div style="position: relative;">
                                                <img src="${m.image}" class="avatar" style="width: 75px; height: 75px; border: 3px solid white; box-shadow: 0 5px 15px rgba(0,0,0,0.2);">
                                                <div class="animated-cake" style="position: absolute; bottom: -8px; right: -8px; background: white; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.15);">🍰</div>
                                            </div>
                                            <div>
                                                <h3 style="font-weight: 800; font-size: 1.25rem; color: var(--on-surface); margin-bottom: 4px;">${m.name}</h3>
                                                <p style="font-size: 0.95rem; color: var(--primary); font-weight: 700;">${m.birthday.split('-')[2]} ${name}</p>
                                            </div>
                                        </div>
                                        
                                        <div style="background: rgba(255,255,255,0.4); padding: 16px; border-radius: 16px; border: 1px dashed var(--primary-container);">
                                            <p style="font-size: 0.8rem; color: var(--on-surface-variant); font-weight: 600; margin-bottom: 10px; display: flex; align-items: center; gap: 5px;">
                                                <span class="animated-gift">🎁</span> Gửi lời chúc đặc biệt:
                                            </p>
                                            <textarea class="glass-input" rows="2" style="margin-top: 0;" placeholder="Chúc mừng sinh nhật ${m.name.split(' ').pop()}..."></textarea>
                                        </div>
                                        
                                        <button class="glass-btn" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;" onclick="handleSendGreeting('${m.name}')">
                                            <span>Gửi Lời Chúc</span>
                                            <span class="material-symbols-outlined" style="font-size: 20px;">send</span>
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    initGrandEffects();
}

function initGrandEffects() {
    const rainContainer = document.getElementById('confetti-rain');
    if (!rainContainer) return;

    const colors = ['#ffd700', '#ff4081', '#00c853', '#2196f3', '#ffeb3b'];
    
    // Create initial burst
    for (let i = 0; i < 50; i++) {
        createConfetti(rainContainer, colors);
    }

    // Continuous rain
    setInterval(() => {
        createConfetti(rainContainer, colors);
    }, 300);
}

function createConfetti(container, colors) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = Math.random() * 10 + 5 + 'px';
    piece.style.height = piece.style.width;
    piece.style.animationDuration = Math.random() * 3 + 2 + 's';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
}

window.handleSendGreeting = function(name) {
    // Spectacular alert logic
    const celebration = document.createElement('div');
    celebration.className = 'burst-effect';
    document.body.appendChild(celebration);
    setTimeout(() => celebration.remove(), 1000);
    alert(`💖 Lời chúc tuyệt vời đã được gửi tới hội viên ${name}!`);
}



function initSubtleAnimations() {
    const layer = document.getElementById('animation-layer');
    if (!layer) return;

    // Small subtle bubbles in background
    for (let i = 0; i < 10; i++) {
        const p = document.createElement('div');
        p.className = 'bubble';
        const size = Math.random() * 30 + 10;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.bottom = `-50px`;
        p.style.animationDuration = `${Math.random() * 12 + 8}s`;
        p.style.animationDelay = `${Math.random() * 5}s`;
        p.style.background = 'var(--primary-container)';
        p.style.opacity = '0.1';
        layer.appendChild(p);
    }
}

function initBirthdayAnimations() {
    const layer = document.getElementById('animation-layer');
    if (!layer) return;

    // Confetti
    const colors = ['#ff4081', '#ff80ab', '#ffd54f', '#4fc3f7', '#81c784'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = `${Math.random() * 4}s`;
        confetti.style.width = `${Math.random() * 8 + 5}px`;
        confetti.style.height = confetti.style.width;
        layer.appendChild(confetti);
    }

    // Bubbles
    for (let i = 0; i < 15; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 40 + 20;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration = `${Math.random() * 8 + 6}s`;
        bubble.style.animationDelay = `${Math.random() * 3}s`;
        layer.appendChild(bubble);
    }
}

function initBirthdayAnimations() {
    const layer = document.getElementById('animation-layer');
    if (!layer) return;

    // Bubbles
    for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        const size = Math.random() * 60 + 20;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration = `${Math.random() * 10 + 5}s`;
        bubble.style.animationDelay = `${Math.random() * 5}s`;
        layer.appendChild(bubble);
    }

    // Occasional Fireworks
    setInterval(() => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        createFirework(x, y);
    }, 2000);
}

function createFirework(x, y) {
    const layer = document.getElementById('animation-layer');
    if (!layer) return;

    for (let i = 0; i < 12; i++) {
        const p = document.createElement('div');
        p.className = 'firework-particle';
        p.style.left = `${x}%`;
        p.style.top = `${y}%`;
        const angle = (i * 30) * (Math.PI / 180);
        const velocity = 50 + Math.random() * 50;
        p.style.transform = `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px)`;
        layer.appendChild(p);
        setTimeout(() => p.remove(), 1000);
    }
}

function renderAttendanceDownload(container) {
    container.innerHTML = `
        <div style="max-width: 800px; margin: 0 auto; text-align: center; padding: 60px 0;">
            <span class="material-symbols-outlined" style="font-size: 80px; color: var(--primary); margin-bottom: 24px;">download_for_offline</span>
            <h2 style="font-size: 2rem; font-weight: 800;">Tải dữ liệu chấm công</h2>
            <p style="color: var(--on-surface-variant); margin-bottom: 40px;">Xuất file báo cáo lịch sử vào ra của hội viên và nhân viên</p>
            
            <div class="card" style="max-width: 400px; margin: 0 auto; text-align: left;">
                <div class="form-group" style="margin-bottom: 20px;">
                    <label>Khoảng thời gian</label>
                    <select><option>Hôm nay</option><option>Tháng này</option><option>Tùy chọn...</option></select>
                </div>
                <div class="form-group" style="margin-bottom: 20px;">
                    <label>Định dạng file</label>
                    <select><option>Excel (.xlsx)</option><option>PDF (.pdf)</option></select>
                </div>
                <button class="btn btn-primary" style="width: 100%;">Tải xuống ngay</button>
            </div>
        </div>
    `;
}

function renderDeleteRecords(container) {
    container.innerHTML = `
        <div style="max-width: 800px; margin: 0 auto; text-align: center; padding: 60px 0;">
            <span class="material-symbols-outlined" style="font-size: 80px; color: var(--error); margin-bottom: 24px;">auto_delete</span>
            <h2 style="font-size: 2rem; font-weight: 800;">Xóa hồ sơ hội viên</h2>
            <p style="color: var(--on-surface-variant); margin-bottom: 40px;">Cẩn thận! Hành động này sẽ xóa vĩnh viễn hồ sơ khỏi hệ thống</p>
            
            <div class="card" style="max-width: 500px; margin: 0 auto; border-color: rgba(255,0,0,0.1);">
                <div class="search-container" style="margin-bottom: 24px;">
                    <span class="material-symbols-outlined">search</span>
                    <input type="text" placeholder="Nhập tên hoặc mã hội viên để xóa...">
                </div>
                <div style="padding: 20px; background: #fff5f5; border-radius: 12px; color: #c53030; font-size: 0.85rem; text-align: left;">
                    <p style="font-weight: 700; margin-bottom: 8px;">⚠️ Lưu ý quan trọng:</p>
                    <ul style="padding-left: 20px;">
                        <li>Hồ sơ không thể khôi phục sau khi xóa.</li>
                        <li>Mọi gói tập đang hoạt động sẽ bị hủy.</li>
                        <li>Lịch sử thanh toán sẽ được lưu trữ ẩn.</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
}

function renderCheckInOut(container) {
    container.innerHTML = `
        <div style="max-width: 1200px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px;">
                <div class="header-title">
                    <h2 style="font-size: 1.75rem; font-weight: 700;">Nhật ký Vào - Ra</h2>
                    <p style="color: var(--on-surface-variant);">Theo dõi hoạt động check-in thời gian thực</p>
                </div>
                <div class="card" style="padding: 12px 24px; display: flex; align-items: center; gap: 16px; background: var(--primary); color: white; border-radius: 16px;">
                    <span class="material-symbols-outlined" style="font-size: 32px;">login</span>
                    <div>
                        <p style="font-size: 0.75rem; opacity: 0.8; text-transform: uppercase;">Tổng check-in hôm nay</p>
                        <h3 style="font-size: 1.5rem; font-weight: 800;">${mockData.checkIns.length} lượt</h3>
                    </div>
                </div>
            </div>

            <!-- Today's Check-ins Grid -->
            <div class="card" style="margin-bottom: 32px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h4 style="font-weight: 700; display: flex; align-items: center; gap: 8px;">
                        <span class="material-symbols-outlined" style="color: var(--primary);">person_pin_circle</span>
                        Hội viên vừa đến tập
                    </h4>
                    <span style="font-size: 0.85rem; color: var(--primary); font-weight: 600; cursor: pointer;">Xem tất cả nhật ký</span>
                </div>
                <div class="checkin-grid">
                    ${mockData.checkIns.map(c => `
                        <div class="checkin-card-mini">
                            <img src="${c.image}" class="avatar" style="width: 44px; height: 44px; border: 2px solid #eee;">
                            <div style="flex: 1; min-width: 0;">
                                <p style="font-weight: 700; font-size: 0.9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--on-surface);">${c.memberName}</p>
                                <span class="checkin-time-badge">${c.time}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Hourly Statistics Chart -->
            <div class="card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <h4 style="font-weight: 700; display: flex; align-items: center; gap: 8px;">
                        <span class="material-symbols-outlined" style="color: var(--primary);">bar_chart</span>
                        Thống kê lưu lượng theo giờ
                    </h4>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <p style="font-size: 0.85rem; color: var(--on-surface-variant);">Thống kê theo:</p>
                        <select style="padding: 6px 12px; font-size: 0.85rem; width: auto; border-radius: 8px;">
                            <option>Hôm nay</option>
                            <option>Tuần này</option>
                            <option>Tháng này</option>
                        </select>
                    </div>
                </div>
                
                <div class="horizontal-bar-container">
                    ${[
                        { hour: '06:00', count: 12 },
                        { hour: '08:00', count: 45 },
                        { hour: '10:00', count: 28 },
                        { hour: '12:00', count: 15 },
                        { hour: '14:00', count: 22 },
                        { hour: '16:00', count: 56 },
                        { hour: '18:00', count: 84 },
                        { hour: '20:00', count: 35 }
                    ].map(d => `
                        <div class="h-bar-row">
                            <div class="h-bar-label">${d.hour}</div>
                            <div class="h-bar-track">
                                <div class="h-bar-fill" style="width: ${(d.count / 90) * 100}%"></div>
                            </div>
                            <div class="h-bar-value">${d.count}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div style="display: flex; justify-content: center; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--surface-container);">
                    <div style="display: flex; gap: 24px; font-size: 0.8rem; color: var(--on-surface-variant);">
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="width: 12px; height: 12px; background: var(--primary); border-radius: 3px;"></span>
                            Số người check-in
                        </div>
                        <div style="display: flex; align-items: center; gap: 6px;">
                            <span style="width: 12px; height: 12px; background: var(--surface-container); border-radius: 3px;"></span>
                            Sức chứa trung bình
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderExpiredList(container) {
    const expired = mockData.members.filter(m => m.status === 'Expired');
    container.innerHTML = `
        <header>
            <div class="header-title">
                <h2>Danh Sách Hết Hạn</h2>
                <p>Các hội viên cần gia hạn gói tập.</p>
            </div>
        </header>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Hội viên</th>
                        <th>Gói dịch vụ</th>
                        <th>Ngày hết hạn</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    ${expired.map(m => `
                        <tr>
                            <td>
                                <div style="display: flex; align-items: center; gap: 12px;">
                                    <img src="${m.image}" class="avatar">
                                    <div>
                                        <p style="font-weight: 600;">${m.name}</p>
                                        <p style="font-size: 0.8rem; color: gray;">${m.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td>${m.package}</td>
                            <td><span style="color: var(--error); font-weight: 600;">${m.expiryDate}</span></td>
                            <td><button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.8rem;">Gửi thông báo</button></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}
