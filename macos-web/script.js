// macOS Web Operating System
// Main JavaScript File

class MacOS {
    constructor() {
        this.windows = [];
        this.zIndexCounter = 1000;
        this.fileSystem = this.initFileSystem();
        this.init();
    }

    init() {
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
        this.setupDock();
        this.setupContextMenu();
        this.setupDesktop();
    }

    updateTime() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        document.getElementById('current-time').textContent = `${hours}:${minutes}`;
    }

    initFileSystem() {
        return {
            '/': {
                type: 'folder',
                name: 'Macintosh HD',
                children: {
                    'Applications': {
                        type: 'folder',
                        name: 'Applications',
                        children: {
                            'Safari.app': { type: 'app', name: 'Safari' },
                            'Terminal.app': { type: 'app', name: 'Terminal' }
                        }
                    },
                    'Documents': {
                        type: 'folder',
                        name: 'Documents',
                        children: {
                            'example.txt': { type: 'file', name: 'example.txt', content: 'Hello macOS!' },
                            'readme.md': { type: 'file', name: 'readme.md', content: '# Welcome to macOS Web' }
                        }
                    },
                    'Downloads': {
                        type: 'folder',
                        name: 'Downloads',
                        children: {}
                    },
                    'Desktop': {
                        type: 'folder',
                        name: 'Desktop',
                        children: {}
                    }
                }
            }
        };
    }

    setupDock() {
        const dockItems = document.querySelectorAll('.dock-item');
        dockItems.forEach(item => {
            item.addEventListener('click', () => {
                const appName = item.getAttribute('data-app');
                if (appName) {
                    this.openApp(appName);
                    item.classList.add('active');
                }
            });
        });

        // Dock magnification effect
        const dock = document.querySelector('.dock');
        dockItems.forEach((item, index) => {
            item.addEventListener('mousemove', (e) => {
                dockItems.forEach((otherItem, otherIndex) => {
                    const distance = Math.abs(index - otherIndex);
                    if (distance === 0) {
                        otherItem.style.transform = 'translateY(-12px) scale(1.3)';
                    } else if (distance === 1) {
                        otherItem.style.transform = 'translateY(-8px) scale(1.15)';
                    } else if (distance === 2) {
                        otherItem.style.transform = 'translateY(-4px) scale(1.05)';
                    } else {
                        otherItem.style.transform = '';
                    }
                });
            });
        });

        dock.addEventListener('mouseleave', () => {
            dockItems.forEach(item => {
                item.style.transform = '';
            });
        });
    }

    setupContextMenu() {
        const contextMenu = document.getElementById('context-menu');
        const desktop = document.getElementById('desktop');

        desktop.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            contextMenu.style.display = 'block';
            contextMenu.style.left = e.clientX + 'px';
            contextMenu.style.top = e.clientY + 'px';
        });

        document.addEventListener('click', (e) => {
            if (!contextMenu.contains(e.target)) {
                contextMenu.style.display = 'none';
            }
        });

        const menuItems = contextMenu.querySelectorAll('.context-menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                const text = item.textContent;
                if (text.includes('新建文件夹')) {
                    alert('新建文件夹功能');
                } else if (text.includes('更改桌面背景')) {
                    this.changeWallpaper();
                }
                contextMenu.style.display = 'none';
            });
        });
    }

    changeWallpaper() {
        const wallpapers = [
            'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
        ];
        const randomWallpaper = wallpapers[Math.floor(Math.random() * wallpapers.length)];
        document.body.style.background = randomWallpaper;
    }

    setupDesktop() {
        const desktopIcons = document.querySelectorAll('.desktop-icon');
        desktopIcons.forEach(icon => {
            icon.addEventListener('dblclick', () => {
                const appName = icon.getAttribute('data-app');
                if (appName) {
                    this.openApp(appName);
                }
            });

            icon.addEventListener('click', () => {
                desktopIcons.forEach(i => i.classList.remove('selected'));
                icon.classList.add('selected');
            });
        });

        document.getElementById('desktop').addEventListener('click', (e) => {
            if (e.target.id === 'desktop') {
                desktopIcons.forEach(i => i.classList.remove('selected'));
            }
        });
    }

    openApp(appName) {
        // Check if window already exists
        const existingWindow = this.windows.find(w => w.appName === appName);
        if (existingWindow) {
            this.focusWindow(existingWindow.element);
            return;
        }

        let windowContent = '';
        let windowTitle = '';
        let windowClass = '';

        switch (appName) {
            case 'finder':
                windowTitle = 'Finder';
                windowClass = 'finder-window';
                windowContent = this.createFinderContent();
                break;
            case 'safari':
                windowTitle = 'Safari';
                windowClass = 'safari-window';
                windowContent = this.createSafariContent();
                break;
            case 'terminal':
                windowTitle = 'Terminal';
                windowClass = 'terminal-window';
                windowContent = this.createTerminalContent();
                break;
            case 'settings':
                windowTitle = '系统设置';
                windowClass = 'settings-window';
                windowContent = this.createSettingsContent();
                break;
            default:
                windowTitle = 'Unknown';
                windowContent = '<div style="padding: 20px;">应用未实现</div>';
        }

        this.createWindow(windowTitle, windowContent, windowClass, appName);
    }

    createWindow(title, content, className = '', appName = '') {
        const windowsContainer = document.getElementById('windows-container');
        const window = document.createElement('div');
        window.className = `window opening ${className}`;

        // Random position
        const maxX = windowsContainer.offsetWidth - 600;
        const maxY = windowsContainer.offsetHeight - 400;
        const x = Math.max(50, Math.random() * maxX);
        const y = Math.max(50, Math.random() * maxY);

        window.style.left = x + 'px';
        window.style.top = y + 'px';
        window.style.width = '700px';
        window.style.height = '500px';
        window.style.zIndex = ++this.zIndexCounter;

        window.innerHTML = `
            <div class="window-titlebar">
                <div class="window-controls">
                    <div class="window-control close"></div>
                    <div class="window-control minimize"></div>
                    <div class="window-control maximize"></div>
                </div>
                <div class="window-title">${title}</div>
            </div>
            <div class="window-content">
                ${content}
            </div>
        `;

        windowsContainer.appendChild(window);

        // Store window reference
        this.windows.push({
            element: window,
            appName: appName,
            title: title
        });

        // Setup window controls
        this.setupWindowControls(window, appName);
        this.makeWindowDraggable(window);
        this.makeWindowResizable(window);

        // Initialize app-specific features
        if (appName === 'terminal') {
            this.initTerminal(window);
        }
    }

    setupWindowControls(window, appName) {
        const closeBtn = window.querySelector('.window-control.close');
        const minimizeBtn = window.querySelector('.window-control.minimize');
        const maximizeBtn = window.querySelector('.window-control.maximize');

        closeBtn.addEventListener('click', () => {
            window.remove();
            this.windows = this.windows.filter(w => w.element !== window);
            // Remove active state from dock
            const dockItem = document.querySelector(`.dock-item[data-app="${appName}"]`);
            if (dockItem) {
                dockItem.classList.remove('active');
            }
        });

        minimizeBtn.addEventListener('click', () => {
            window.classList.add('minimizing');
            setTimeout(() => {
                window.style.display = 'none';
                window.classList.remove('minimizing');
            }, 300);
        });

        maximizeBtn.addEventListener('click', () => {
            if (window.style.width === '100%') {
                window.style.width = '700px';
                window.style.height = '500px';
                window.style.left = '50px';
                window.style.top = '50px';
            } else {
                window.style.width = '100%';
                window.style.height = '100%';
                window.style.left = '0';
                window.style.top = '0';
            }
        });

        // Focus on click
        window.addEventListener('mousedown', () => {
            this.focusWindow(window);
        });
    }

    focusWindow(window) {
        window.style.zIndex = ++this.zIndexCounter;
    }

    makeWindowDraggable(window) {
        const titlebar = window.querySelector('.window-titlebar');
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;

        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('window-control')) return;

            isDragging = true;
            initialX = e.clientX - window.offsetLeft;
            initialY = e.clientY - window.offsetTop;
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            window.style.left = currentX + 'px';
            window.style.top = currentY + 'px';
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    makeWindowResizable(window) {
        let isResizing = false;
        let startX, startY, startWidth, startHeight;

        window.addEventListener('mousedown', (e) => {
            const rect = window.getBoundingClientRect();
            const isRightEdge = e.clientX > rect.right - 10;
            const isBottomEdge = e.clientY > rect.bottom - 10;

            if (isRightEdge || isBottomEdge) {
                isResizing = true;
                startX = e.clientX;
                startY = e.clientY;
                startWidth = parseInt(window.style.width);
                startHeight = parseInt(window.style.height);
                e.preventDefault();
            }
        });

        document.addEventListener('mousemove', (e) => {
            if (!isResizing) return;

            const width = startWidth + (e.clientX - startX);
            const height = startHeight + (e.clientY - startY);

            if (width > 400) window.style.width = width + 'px';
            if (height > 300) window.style.height = height + 'px';
        });

        document.addEventListener('mouseup', () => {
            isResizing = false;
        });
    }

    createFinderContent() {
        return `
            <div style="display: flex; height: 100%;">
                <div class="finder-sidebar">
                    <div class="finder-sidebar-section">
                        <div class="finder-sidebar-title">个人收藏</div>
                        <div class="finder-sidebar-item active">
                            <span>📁</span> 最近使用
                        </div>
                        <div class="finder-sidebar-item">
                            <span>⭐</span> 应用程序
                        </div>
                        <div class="finder-sidebar-item">
                            <span>📄</span> 文稿
                        </div>
                        <div class="finder-sidebar-item">
                            <span>⬇️</span> 下载
                        </div>
                        <div class="finder-sidebar-item">
                            <span>🖥️</span> 桌面
                        </div>
                    </div>
                    <div class="finder-sidebar-section">
                        <div class="finder-sidebar-title">位置</div>
                        <div class="finder-sidebar-item">
                            <span>💾</span> Macintosh HD
                        </div>
                    </div>
                </div>
                <div class="finder-content">
                    <div class="window-toolbar">
                        <button class="safari-nav-button">←</button>
                        <button class="safari-nav-button">→</button>
                        <span style="flex: 1; text-align: center; font-size: 13px; color: #1d1d1f;">文稿</span>
                    </div>
                    <div class="finder-files">
                        <div class="finder-file">
                            <div class="finder-file-icon">📄</div>
                            <div class="finder-file-name">example.txt</div>
                        </div>
                        <div class="finder-file">
                            <div class="finder-file-icon">📝</div>
                            <div class="finder-file-name">readme.md</div>
                        </div>
                        <div class="finder-file">
                            <div class="finder-file-icon">📁</div>
                            <div class="finder-file-name">项目文件夹</div>
                        </div>
                        <div class="finder-file">
                            <div class="finder-file-icon">🖼️</div>
                            <div class="finder-file-name">screenshot.png</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    createSafariContent() {
        return `
            <div class="window-toolbar safari-toolbar">
                <button class="safari-nav-button" title="后退">←</button>
                <button class="safari-nav-button" title="前进">→</button>
                <div class="safari-address-bar">
                    <input type="text" placeholder="搜索或输入网站名称" value="https://www.apple.com.cn">
                </div>
            </div>
            <div class="safari-content">
                <div style="text-align: center;">
                    <div style="font-size: 48px; margin-bottom: 16px;">🌐</div>
                    <div>欢迎使用 Safari</div>
                    <div style="font-size: 13px; color: #86868b; margin-top: 8px;">
                        输入网址开始浏览
                    </div>
                </div>
            </div>
        `;
    }

    createTerminalContent() {
        return `
            <div class="terminal-content" id="terminal-output">
                <div class="terminal-line">Last login: ${new Date().toLocaleString()} on ttys000</div>
                <div class="terminal-line">
                    <span class="terminal-prompt">user@macOS-web ~ % </span>
                    <input type="text" class="terminal-input" id="terminal-input" autofocus>
                </div>
            </div>
        `;
    }

    createSettingsContent() {
        return `
            <div class="settings-container">
                <div class="settings-sidebar">
                    <div class="settings-item active">
                        <span>🎨</span> 外观
                    </div>
                    <div class="settings-item">
                        <span>🖥️</span> 桌面与程序坞
                    </div>
                    <div class="settings-item">
                        <span>🔔</span> 通知
                    </div>
                    <div class="settings-item">
                        <span>🔊</span> 声音
                    </div>
                    <div class="settings-item">
                        <span>🌐</span> 网络
                    </div>
                    <div class="settings-item">
                        <span>🔒</span> 隐私与安全性
                    </div>
                </div>
                <div class="settings-content">
                    <div class="settings-title">外观</div>
                    <div class="settings-option">
                        <div class="settings-option-label">外观</div>
                        <div class="settings-option-control">
                            <button style="padding: 8px 16px; border-radius: 6px; border: 1px solid #ccc; background: white; cursor: pointer;">浅色</button>
                            <button style="padding: 8px 16px; border-radius: 6px; border: 1px solid #ccc; background: white; cursor: pointer;">深色</button>
                            <button style="padding: 8px 16px; border-radius: 6px; border: 1px solid #ccc; background: white; cursor: pointer;">自动</button>
                        </div>
                    </div>
                    <div class="settings-option">
                        <div class="settings-option-label">强调色</div>
                        <div class="settings-option-control">
                            <div style="width: 24px; height: 24px; border-radius: 50%; background: #0066ff; cursor: pointer;"></div>
                            <div style="width: 24px; height: 24px; border-radius: 50%; background: #ff3b30; cursor: pointer;"></div>
                            <div style="width: 24px; height: 24px; border-radius: 50%; background: #34c759; cursor: pointer;"></div>
                            <div style="width: 24px; height: 24px; border-radius: 50%; background: #ff9500; cursor: pointer;"></div>
                        </div>
                    </div>
                    <div class="settings-option">
                        <div class="settings-option-label">侧边栏图标大小</div>
                        <div class="settings-option-control">
                            <input type="range" min="0" max="2" value="1" style="width: 200px;">
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    initTerminal(window) {
        const input = window.querySelector('#terminal-input');
        const output = window.querySelector('#terminal-output');
        const commands = {
            help: '可用命令: help, clear, date, echo, ls, pwd, whoami',
            clear: () => {
                output.innerHTML = '';
                return '';
            },
            date: () => new Date().toString(),
            echo: (args) => args.join(' '),
            ls: () => 'Applications  Documents  Downloads  Desktop',
            pwd: () => '/Users/user',
            whoami: () => 'user'
        };

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = input.value.trim();
                const parts = command.split(' ');
                const cmd = parts[0];
                const args = parts.slice(1);

                // Add command to output
                const line = document.createElement('div');
                line.className = 'terminal-line';
                line.innerHTML = `<span class="terminal-prompt">user@macOS-web ~ % </span>${command}`;
                output.insertBefore(line, output.lastElementChild);

                // Execute command
                let result = '';
                if (cmd in commands) {
                    if (typeof commands[cmd] === 'function') {
                        result = commands[cmd](args);
                    } else {
                        result = commands[cmd];
                    }
                } else if (cmd) {
                    result = `command not found: ${cmd}`;
                }

                if (result) {
                    const resultLine = document.createElement('div');
                    resultLine.className = 'terminal-line';
                    resultLine.textContent = result;
                    output.insertBefore(resultLine, output.lastElementChild);
                }

                input.value = '';
                output.scrollTop = output.scrollHeight;
            }
        });
    }
}

// Initialize macOS
const macos = new MacOS();

// Add some keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Cmd+Space to show Spotlight (not implemented, just show alert)
    if (e.metaKey && e.code === 'Space') {
        e.preventDefault();
        alert('Spotlight 搜索 (未实现)');
    }

    // Cmd+Tab to switch apps (not implemented)
    if (e.metaKey && e.code === 'Tab') {
        e.preventDefault();
        alert('应用切换器 (未实现)');
    }
});
