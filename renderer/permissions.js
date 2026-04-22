class PermissionsUI {
    constructor() {
        this.permissionsModal = document.getElementById('permissionsModal');
        this.historyModal = document.getElementById('historyModal');
        this.settingsModal = document.getElementById('settingsModal');

        this.setupEventListeners();
        this.loadPermissions();
        this.setupPersonalitySelector();
        this.setupPetTypeSelector();
    }

    setupEventListeners() {
        // Permissions Modal
        document.getElementById('permissionsBtn').addEventListener('click', () => {
            this.showPermissionsModal();
        });
        document.getElementById('addFolderBtn').addEventListener('click', () => {
            this.selectFolder();
        });

        // History Modal
        document.getElementById('historyBtn').addEventListener('click', () => {
            this.showHistoryModal();
        });

        // Settings Modal
        document.getElementById('settingsBtn').addEventListener('click', () => {
            this.showSettingsModal();
        });

        // Close buttons
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.add('hidden');
            });
        });

        // Close on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.add('hidden');
                }
            });
        });
    }

    async loadPermissions() {
        try {
            const folders = await window.petAPI.getAllowedFolders();
            this.displayFolders(folders);
        } catch (error) {
            console.error('Error loading permissions:', error);
        }
    }

    displayFolders(folders) {
        const container = document.getElementById('allowedFolders');
        container.innerHTML = '';

        if (folders.length === 0) {
            container.innerHTML = '<p style="color: #999; text-align: center;">No folders selected yet</p>';
            return;
        }

        folders.forEach(folder => {
            const folderItem = document.createElement('div');
            folderItem.className = 'folder-item';

            const pathSpan = document.createElement('div');
            pathSpan.className = 'folder-item-path';
            pathSpan.textContent = folder;
            pathSpan.title = folder;

            const revokeBtn = document.createElement('button');
            revokeBtn.className = 'folder-item-btn';
            revokeBtn.textContent = 'Revoke';
            revokeBtn.addEventListener('click', () => this.revokeFolder(folder));

            folderItem.appendChild(pathSpan);
            folderItem.appendChild(revokeBtn);
            container.appendChild(folderItem);
        });
    }

    async selectFolder() {
        try {
            const result = await window.petAPI.selectFolder();

            if (result.success) {
                pet.speak('📂 Folder selected!');
                this.loadPermissions();
            }
        } catch (error) {
            console.error('Error selecting folder:', error);
            alert('Error selecting folder');
        }
    }

    async revokeFolder(folderPath) {
        if (confirm(`Remove access to:\n${folderPath}?`)) {
            try {
                await window.petAPI.revokeFolder(folderPath);
                this.loadPermissions();
                pet.speak('🔒 Access revoked!');
            } catch (error) {
                console.error('Error revoking folder:', error);
            }
        }
    }

    async showPermissionsModal() {
        await this.loadPermissions();
        this.permissionsModal.classList.remove('hidden');
    }

    async showHistoryModal() {
        try {
            const history = await window.petAPI.getActionHistory(50);
            this.displayHistory(history);
            this.historyModal.classList.remove('hidden');
        } catch (error) {
            console.error('Error loading history:', error);
        }
    }

    displayHistory(history) {
        const container = document.getElementById('historyList');
        container.innerHTML = '';

        if (history.length === 0) {
            container.innerHTML = '<p style="color: #999; text-align: center;">No actions yet</p>';
            return;
        }

        history.forEach(entry => {
            const item = document.createElement('div');
            item.className = 'history-item';

            const time = new Date(entry.timestamp).toLocaleTimeString();
            const status = entry.status === 'error' ? '❌' : '✅';

            let content = `${status} <span class="history-action">${entry.action}</span>`;
            if (entry.error) {
                content += ` - <span style="color: #ff6b6b;">${entry.error}</span>`;
            }

            item.innerHTML = `${content}<br><span class="history-time">${time}</span>`;
            container.appendChild(item);
        });
    }

    showSettingsModal() {
        this.settingsModal.classList.remove('hidden');
    }

    setupPersonalitySelector() {
        const select = document.getElementById('personalitySelect');
        select.value = localStorage.getItem('petPersonality') || 'fun';

        select.addEventListener('change', (e) => {
            const personality = e.target.value;
            localStorage.setItem('petPersonality', personality);
            pet.speak(`Personality: ${personality.toUpperCase()} 🎭`);
        });
    }

    setupPetTypeSelector() {
        const select = document.getElementById('petTypeSelect');
        select.value = localStorage.getItem('petType') || 'cat';

        select.addEventListener('change', (e) => {
            const type = e.target.value;
            localStorage.setItem('petType', type);
            pet.setPetType(type);
            pet.speak('Changed pet type! 🐾');
        });
    }
}

// Initialize permissions UI
const permissionsUI = new PermissionsUI();
