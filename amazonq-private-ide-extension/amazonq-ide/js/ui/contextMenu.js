class ContextMenu {
    constructor(ide) {
        this.ide = ide;
        this.activeMenu = null;
    }

    initialize() {
        this.setupContextMenus();
    }

    setupContextMenus() {
        document.addEventListener('contextmenu', (e) => {
            const target = e.target.closest('[data-context-menu]');
            if (target) {
                e.preventDefault();
                const menuType = target.dataset.contextMenu;
                this.show(menuType, e.clientX, e.clientY, target);
            }
        });

        document.addEventListener('click', () => this.hide());
    }

    show(type, x, y, target) {
        this.hide();

        const menu = document.createElement('div');
        menu.className = 'context-menu';
        menu.style.left = x + 'px';
        menu.style.top = y + 'px';

        const items = this.getMenuItems(type, target);
        items.forEach(item => {
            if (item.separator) {
                const sep = document.createElement('div');
                sep.className = 'context-separator';
                menu.appendChild(sep);
            } else {
                const menuItem = document.createElement('div');
                menuItem.className = 'context-item';
                menuItem.innerHTML = `<span>${item.label}</span>${item.shortcut ? `<span class="shortcut">${item.shortcut}</span>` : ''}`;
                menuItem.addEventListener('click', () => {
                    item.action(target);
                    this.hide();
                });
                menu.appendChild(menuItem);
            }
        });

        document.body.appendChild(menu);
        this.activeMenu = menu;
    }

    hide() {
        if (this.activeMenu) {
            this.activeMenu.remove();
            this.activeMenu = null;
        }
    }

    getMenuItems(type, target) {
        const menus = {
            file: [
                { label: 'Open', action: () => this.ide.openFile(target.dataset.path) },
                { label: 'Rename', action: () => this.ide.fileManager.renameFile(target.dataset.path), shortcut: 'F2' },
                { label: 'Delete', action: () => this.ide.fileManager.deleteFile(target.dataset.path), shortcut: 'Del' },
                { separator: true },
                { label: 'Copy Path', action: () => navigator.clipboard.writeText(target.dataset.path) },
                { label: 'Copy Relative Path', action: () => navigator.clipboard.writeText(target.dataset.path) }
            ],
            folder: [
                { label: 'New File', action: () => this.ide.fileManager.createFileInDirectory(target.dataset.path) },
                { label: 'New Folder', action: () => this.ide.fileManager.createFolderInDirectory(target.dataset.path) },
                { separator: true },
                { label: 'Rename', action: () => this.ide.fileManager.renameFile(target.dataset.path), shortcut: 'F2' },
                { label: 'Delete', action: () => this.ide.fileManager.deleteFile(target.dataset.path), shortcut: 'Del' },
                { separator: true },
                { label: 'Copy Path', action: () => navigator.clipboard.writeText(target.dataset.path) }
            ],
            editor: [
                { label: 'Cut', action: () => document.execCommand('cut'), shortcut: 'Ctrl+X' },
                { label: 'Copy', action: () => document.execCommand('copy'), shortcut: 'Ctrl+C' },
                { label: 'Paste', action: () => document.execCommand('paste'), shortcut: 'Ctrl+V' },
                { separator: true },
                { label: 'Format Document', action: () => this.ide.formatDocument(), shortcut: 'Shift+Alt+F' },
                { separator: true },
                { label: 'Explain Code', action: () => this.ide.explainSelectedCode() },
                { label: 'Explain Error', action: () => this.ide.explainError() },
                { label: 'Optimize Code', action: () => this.ide.optimizeSelectedCode() },
                { label: 'Refactor Code', action: () => this.ide.refactorCode() },
                { label: 'Generate Tests', action: () => this.ide.generateTests() },
                { label: 'Generate Docs', action: () => this.ide.generateDocumentation() },
                { label: 'Code Quality', action: () => this.ide.improveCodeQuality() },
                { label: 'AWS Best Practices', action: () => this.ide.awsBestPractices() },
                { label: 'Security Review', action: () => this.ide.securityReview() }
            ],
            tab: [
                { label: 'Close', action: (t) => this.ide.tabManager.closeTab(t.dataset.path), shortcut: 'Ctrl+W' },
                { label: 'Close Others', action: (t) => this.closeOtherTabs(t.dataset.path) },
                { label: 'Close All', action: () => this.ide.tabManager.closeAll(), shortcut: 'Ctrl+K W' },
                { separator: true },
                { label: 'Split Right', action: () => this.ide.layoutManager.splitEditorVertical() }
            ]
        };

        return menus[type] || [];
    }

    closeOtherTabs(keepPath) {
        const tabs = Array.from(this.ide.tabManager.tabs.keys());
        tabs.forEach(path => {
            if (path !== keepPath) {
                this.ide.tabManager.closeTab(path);
            }
        });
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContextMenu;
}
