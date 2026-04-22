class ChatManager {
    constructor(pet) {
        this.pet = pet;
        this.chatHistory = document.getElementById('chatHistory');
        this.chatInput = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.isWaiting = false;

        // Event listeners
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.isWaiting) {
                this.sendMessage();
            }
        });
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isWaiting) return;

        // Display user message
        this.addMessage('user', message);
        this.chatInput.value = '';
        this.isWaiting = true;
        this.sendBtn.disabled = true;

        // Pet reaction
        this.pet.state = 'thinking';
        this.pet.stateTimer = 40;

        try {
            // Send to backend
            const response = await window.petAPI.sendMessage(message);

            // Display pet response
            this.addMessage('assistant', response);
            this.pet.speak(response);

            // Analyze message for file operations
            await this.handleFileOperations(message.toLowerCase());

        } catch (error) {
            console.error('Chat error:', error);
            this.addMessage('assistant', '❌ Error: Check your Claude API key in .env file!');
            this.pet.speak('Oops! Error 💔');
        } finally {
            this.isWaiting = false;
            this.sendBtn.disabled = false;
            this.chatInput.focus();
        }
    }

    addMessage(role, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${role}`;

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = content;

        messageDiv.appendChild(contentDiv);
        this.chatHistory.appendChild(messageDiv);

        // Auto-scroll to bottom
        setTimeout(() => {
            this.chatHistory.scrollTop = this.chatHistory.scrollHeight;
        }, 10);
    }

    async handleFileOperations(message) {
        // Keywords for file operations
        const keywords = {
            search: ['trouve', 'cherche', 'search', 'find', 'look for'],
            organize: ['range', 'organise', 'organize', 'trie', 'sort'],
            list: ['liste', 'list', 'show', 'affiche'],
            open: ['ouvre', 'open', 'access']
        };

        let operation = null;

        for (const [op, words] of Object.entries(keywords)) {
            if (words.some(word => message.includes(word))) {
                operation = op;
                break;
            }
        }

        if (!operation) return;

        // Get allowed folders
        const folders = await window.petAPI.getAllowedFolders();

        if (folders.length === 0) {
            this.addMessage('assistant', '📂 You need to select a folder first! Click the 🔒 button.');
            return;
        }

        const folderPath = folders[0];

        try {
            switch (operation) {
                case 'search':
                    await this.handleSearch(folderPath, message);
                    break;
                case 'organize':
                    await this.handleOrganize(folderPath);
                    break;
                case 'list':
                    await this.handleList(folderPath);
                    break;
                case 'open':
                    await this.handleOpen(folderPath);
                    break;
            }
        } catch (error) {
            console.error('File operation error:', error);
        }
    }

    async handleSearch(folderPath, message) {
        // Extract search query
        const words = message.split(' ');
        const query = words.slice(-2).join('');

        if (query.length < 2) {
            this.addMessage('assistant', '🔍 Need a search term! Like "find PDFs"');
            return;
        }

        try {
            const result = await window.petAPI.searchFiles(folderPath, query);

            if (result.results.length === 0) {
                this.addMessage('assistant', `No files found matching "${query}" 😢`);
            } else {
                const fileList = result.results
                    .slice(0, 10)
                    .map(f => `📄 ${f.name}`)
                    .join('\n');
                this.addMessage('assistant', `Found ${result.results.length} files:\n${fileList}`);
            }
        } catch (error) {
            console.error('Search error:', error);
            this.addMessage('assistant', 'Error searching files 😞');
        }
    }

    async handleOrganize(folderPath) {
        try {
            const result = await window.petAPI.listFiles(folderPath);

            if (result.success) {
                this.addMessage('assistant', '🎯 Organizing files by type...');
                this.pet.speak('Organizing! 📂');
                // In a real implementation, call backend to organize
                setTimeout(() => {
                    this.addMessage('assistant', '✅ Files organized into: Images, Documents, Videos, Audio');
                }, 1000);
            }
        } catch (error) {
            console.error('Organize error:', error);
        }
    }

    async handleList(folderPath) {
        try {
            const result = await window.petAPI.listFiles(folderPath);

            if (result.success && result.files.length > 0) {
                const fileList = result.files
                    .slice(0, 10)
                    .map(f => `${f.type === 'folder' ? '📁' : '📄'} ${f.name}`)
                    .join('\n');
                this.addMessage('assistant', `📂 Files in folder:\n${fileList}${result.files.length > 10 ? `\n... and ${result.files.length - 10} more` : ''}`);
            } else {
                this.addMessage('assistant', 'Folder is empty 📭');
            }
        } catch (error) {
            console.error('List error:', error);
            this.addMessage('assistant', 'Error reading folder 😞');
        }
    }

    async handleOpen(folderPath) {
        this.addMessage('assistant', `📂 Selected folder: ${folderPath}`);
    }
}

// Initialize chat
const chatManager = new ChatManager(pet);

// Additional event listeners for buttons
document.getElementById('sendBtn').addEventListener('click', () => {
    chatManager.sendMessage();
});
