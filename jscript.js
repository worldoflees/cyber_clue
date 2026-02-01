        // ===== CYBER BACKGROUND EFFECTS =====
        function initializeCyberBackground() {
            console.log('🔄 Initializing cyber background effects...');
            
            // Create background elements
            createScanningLines();
            createDataNodes();
            createBinaryRain();
            createNetworkVisualization();
            createFloatingCode();
            createDataFlow();
            
            // Start animations
            startBackgroundAnimations();
        }

        function createScanningLines() {
            const scanningLines = document.createElement('div');
            scanningLines.className = 'scanning-lines';
            document.body.appendChild(scanningLines);
        }

        function createDataNodes() {
            const dataNodes = document.createElement('div');
            dataNodes.className = 'data-nodes';
            
            // Create 50 random data nodes
            for (let i = 0; i < 50; i++) {
                const node = document.createElement('div');
                node.className = 'data-node';
                
                // Random position
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                
                node.style.left = `${x}vw`;
                node.style.top = `${y}vh`;
                
                // Random animation delay
                node.style.animationDelay = `${Math.random() * 2}s`;
                
                dataNodes.appendChild(node);
                
                // Occasionally create connection lines
                if (i % 5 === 0 && i > 0) {
                    createConnectionLine(dataNodes, i, x, y);
                }
            }
            
            document.body.appendChild(dataNodes);
        }

        function createConnectionLine(container, index, x, y) {
            const line = document.createElement('div');
            line.className = 'connection-line';
            
            // Connect to previous node (simplified)
            const prevX = (index - 5) * 2;
            const prevY = (index - 5) * 1.5;
            
            const distance = Math.sqrt(Math.pow(x - prevX, 2) + Math.pow(y - prevY, 2));
            const angle = Math.atan2(y - prevY, x - prevX) * (180 / Math.PI);
            
            line.style.width = `${distance}vw`;
            line.style.left = `${prevX}vw`;
            line.style.top = `${prevY}vh`;
            line.style.transform = `rotate(${angle}deg)`;
            line.style.animationDelay = `${Math.random() * 3}s`;
            
            container.appendChild(line);
        }

        function createBinaryRain() {
            const binaryRain = document.createElement('div');
            binaryRain.className = 'binary-rain';
            
            // Create 20 columns of binary rain
            for (let i = 0; i < 20; i++) {
                const column = document.createElement('div');
                column.className = 'binary-column';
                column.style.left = `${(i * 5) + Math.random() * 5}%`;
                column.style.animationDuration = `${5 + Math.random() * 10}s`;
                column.style.animationDelay = `${Math.random() * 5}s`;
                
                // Fill column with random binary
                let binaryContent = '';
                for (let j = 0; j < 50; j++) {
                    binaryContent += Math.random() > 0.5 ? '1' : '0';
                    if (j % 10 === 9) binaryContent += '<br>';
                }
                
                column.innerHTML = binaryContent;
                binaryRain.appendChild(column);
            }
            
            document.body.appendChild(binaryRain);
        }

        function createNetworkVisualization() {
            const networkViz = document.createElement('div');
            networkViz.className = 'network-visualization';
            
            // Create network nodes
            for (let i = 0; i < 30; i++) {
                const node = document.createElement('div');
                node.className = 'network-node';
                
                node.style.left = `${Math.random() * 100}vw`;
                node.style.top = `${Math.random() * 100}vh`;
                node.style.animationDelay = `${Math.random() * 2}s`;
                
                networkViz.appendChild(node);
            }
            
            // Create data packets
            for (let i = 0; i < 10; i++) {
                setTimeout(() => {
                    createDataPacket(networkViz);
                }, i * 1000);
            }
            
            document.body.appendChild(networkViz);
        }

        function createDataPacket(container) {
            const packet = document.createElement('div');
            packet.className = 'data-packet';
            
            // Random start position
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            
            // Random end position
            const endX = Math.random() * 100;
            const endY = Math.random() * 100;
            
            packet.style.left = `${startX}vw`;
            packet.style.top = `${startY}vh`;
            packet.style.setProperty('--packet-end', `translate(${endX - startX}vw, ${endY - startY}vh)`);
            packet.style.animationDuration = `${3 + Math.random() * 7}s`;
            
            container.appendChild(packet);
            
            // Remove packet after animation
            setTimeout(() => {
                if (packet.parentNode) {
                    packet.parentNode.removeChild(packet);
                }
            }, 10000);
            
            // Create new packet periodically
            setTimeout(() => {
                createDataPacket(container);
            }, 3000 + Math.random() * 7000);
        }

        function createFloatingCode() {
            const codeSnippets = [
                '01001000 01000001 01000011 01001011', // HACK in binary
                'root@cyber-triage:~#',
                '> scanning_system()',
                'malware_detected = True',
                'threat_level = "CRITICAL"',
                'evidence_analyzed++',
                'C2_connection = blocked',
                'encryption_key = found',
                'forensic_timeline.generate()',
                'IOC_extracted.add()'
            ];
            
            // Create floating code elements
            for (let i = 0; i < 15; i++) {
                setTimeout(() => {
                    const code = document.createElement('div');
                    code.className = 'floating-code';
                    code.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
                    
                    // Random position and animation
                    code.style.left = `${Math.random() * 100}vw`;
                    code.style.animationDuration = `${15 + Math.random() * 20}s`;
                    code.style.animationDelay = `${Math.random() * 5}s`;
                    
                    document.body.appendChild(code);
                    
                    // Remove after animation
                    setTimeout(() => {
                        if (code.parentNode) {
                            code.parentNode.removeChild(code);
                        }
                    }, 30000);
                }, i * 2000);
            }
        }

        function createDataFlow() {
            const dataFlow = document.createElement('div');
            dataFlow.className = 'data-flow';
            
            // Create multiple flow lines
            for (let i = 0; i < 8; i++) {
                const line = document.createElement('div');
                line.className = 'flow-line';
                
                // Random vertical position
                const top = Math.random() * 100;
                
                line.style.top = `${top}vh`;
                line.style.width = `${30 + Math.random() * 50}%`;
                line.style.animationDuration = `${8 + Math.random() * 12}s`;
                line.style.animationDelay = `${Math.random() * 5}s`;
                line.style.opacity = `${0.1 + Math.random() * 0.2}`;
                
                dataFlow.appendChild(line);
            }
            
            document.body.appendChild(dataFlow);
        }

        function createHolographicGrid() {
            const grid = document.createElement('div');
            grid.className = 'holographic-grid';
            document.body.appendChild(grid);
        }

        function createCyberHexGrid() {
            const hexGrid = document.createElement('div');
            hexGrid.className = 'cyber-hex-grid';
            document.body.appendChild(hexGrid);
        }

        function createSecurityShield() {
            const shield = document.createElement('div');
            shield.className = 'security-shield';
            
            // Create multiple rings
            for (let i = 0; i < 3; i++) {
                const ring = document.createElement('div');
                ring.className = 'shield-ring';
                ring.style.width = `${100 - i * 30}%`;
                ring.style.height = `${100 - i * 30}%`;
                ring.style.top = `${i * 15}%`;
                ring.style.left = `${i * 15}%`;
                ring.style.animationDelay = `${i * 0.5}s`;
                
                shield.appendChild(ring);
            }
            
            document.body.appendChild(shield);
        }

        function createRadarScan() {
            const radar = document.createElement('div');
            radar.className = 'radar-scan';
            document.body.appendChild(radar);
        }

        function startBackgroundAnimations() {
            // Pulsing effects for critical elements
            setInterval(() => {
                const criticalItems = document.querySelectorAll('.critical, .severity-critical');
                criticalItems.forEach(item => {
                    item.style.boxShadow = `0 0 ${10 + Math.random() * 10}px rgba(247, 37, 133, 0.5)`;
                });
            }, 1000);
            
            // Random data updates simulation
            setInterval(() => {
                updateLiveData();
            }, 3000);
            
            // Network activity simulation
            setInterval(() => {
                simulateNetworkActivity();
            }, 5000);
        }

        function updateLiveData() {
            // Update random stats
            const stats = ['critical', 'cases', 'evidence', 'analysis'];
            stats.forEach(stat => {
                const element = document.querySelector(`.stat-card.${stat} .stat-value`);
                if (element) {
                    const current = parseInt(element.textContent);
                    const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
                    const newValue = Math.max(0, current + change);
                    element.textContent = newValue;
                    
                    // Add visual feedback
                    if (change > 0) {
                        element.classList.add('positive-change');
                        setTimeout(() => element.classList.remove('positive-change'), 1000);
                    } else if (change < 0) {
                        element.classList.add('negative-change');
                        setTimeout(() => element.classList.remove('negative-change'), 1000);
                    }
                }
            });
        }

        function simulateNetworkActivity() {
            // Create temporary network activity indicator
            const activityIndicator = document.createElement('div');
            activityIndicator.style.position = 'fixed';
            activityIndicator.style.bottom = '20px';
            activityIndicator.style.right = '20px';
            activityIndicator.style.width = '10px';
            activityIndicator.style.height = '10px';
            activityIndicator.style.background = '#4cc9f0';
            activityIndicator.style.borderRadius = '50%';
            activityIndicator.style.boxShadow = '0 0 10px #4cc9f0';
            activityIndicator.style.animation = 'pulseNode 1s';
            activityIndicator.style.zIndex = '1000';
            
            document.body.appendChild(activityIndicator);
            
            // Remove after animation
            setTimeout(() => {
                if (activityIndicator.parentNode) {
                    activityIndicator.parentNode.removeChild(activityIndicator);
                }
            }, 1000);
        }

        // Add CSS for visual feedback
        const style = document.createElement('style');
        style.textContent = `
            .positive-change {
                color: #10b981 !important;
                transform: scale(1.1);
                transition: all 0.3s ease;
            }
            
            .negative-change {
                color: #f72585 !important;
                transform: scale(0.9);
                transition: all 0.3s ease;
            }
            
            .data-stream {
                position: relative;
                overflow: hidden;
            }
            
            .data-stream::after {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(76, 201, 240, 0.3), transparent);
                animation: dataStream 2s infinite;
            }
            
            @keyframes dataStream {
                0% { left: -100%; }
                100% { left: 100%; }
            }
            
            .cyber-pulse {
                animation: cyberPulse 2s infinite alternate;
            }
            
            @keyframes cyberPulse {
                0% {
                    box-shadow: 0 0 5px rgba(67, 97, 238, 0.5);
                }
                100% {
                    box-shadow: 0 0 20px rgba(67, 97, 238, 0.8);
                }
            }
            
            .matrix-fall {
                position: absolute;
                font-family: 'Courier New', monospace;
                color: rgba(76, 201, 240, 0.7);
                animation: matrixFall linear infinite;
            }
            
            @keyframes matrixFall {
                0% {
                    transform: translateY(-100%);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Initialize cyber background when DOM is loaded
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(() => {
                initializeCyberBackground();
                createHolographicGrid();
                createCyberHexGrid();
                createSecurityShield();
                createRadarScan();
            }, 1000);
        });

        // Add interactive cyber effects
        function addCyberEffects() {
            // Add click effects to buttons
            document.querySelectorAll('.btn-primary, .action-btn').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    createClickEffect(e.clientX, e.clientY);
                });
            });
            
            // Add hover effects to cards
            document.querySelectorAll('.stat-card, .case-card, .action-card').forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.classList.add('cyber-pulse');
                });
                
                card.addEventListener('mouseleave', function() {
                    this.classList.remove('cyber-pulse');
                });
            });
            
            // Add typing effect to search input
            const searchInput = document.getElementById('globalSearch');
            if (searchInput) {
                searchInput.addEventListener('focus', function() {
                    this.classList.add('data-stream');
                });
                
                searchInput.addEventListener('blur', function() {
                    this.classList.remove('data-stream');
                });
            }
        }

        function createClickEffect(x, y) {
            const effect = document.createElement('div');
            effect.style.position = 'fixed';
            effect.style.left = `${x}px`;
            effect.style.top = `${y}px`;
            effect.style.width = '0';
            effect.style.height = '0';
            effect.style.borderRadius = '50%';
            effect.style.background = 'radial-gradient(circle, rgba(67, 97, 238, 0.8), transparent)';
            effect.style.transform = 'translate(-50%, -50%)';
            effect.style.zIndex = '9999';
            effect.style.pointerEvents = 'none';
            
            document.body.appendChild(effect);
            
            // Animate the ripple effect
            let size = 0;
            const animation = setInterval(() => {
                size += 10;
                effect.style.width = `${size}px`;
                effect.style.height = `${size}px`;
                effect.style.opacity = `${1 - size / 100}`;
                
                if (size > 100) {
                    clearInterval(animation);
                    if (effect.parentNode) {
                        effect.parentNode.removeChild(effect);
                    }
                }
            }, 16);
        }

        // Initialize interactive effects
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(addCyberEffects, 2000);
        });

        // Add matrix rain on demand
        function triggerMatrixRain(duration = 5000) {
            const matrixContainer = document.createElement('div');
            matrixContainer.style.position = 'fixed';
            matrixContainer.style.top = '0';
            matrixContainer.style.left = '0';
            matrixContainer.style.width = '100%';
            matrixContainer.style.height = '100%';
            matrixContainer.style.pointerEvents = 'none';
            matrixContainer.style.zIndex = '9998';
            
            document.body.appendChild(matrixContainer);
            
            // Create multiple falling characters
            for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                    const char = document.createElement('div');
                    char.className = 'matrix-fall';
                    char.textContent = Math.random() > 0.5 ? '1' : '0';
                    char.style.left = `${Math.random() * 100}vw`;
                    char.style.fontSize = `${12 + Math.random() * 8}px`;
                    char.style.animationDuration = `${2 + Math.random() * 3}s`;
                    
                    matrixContainer.appendChild(char);
                    
                    // Remove character after animation
                    setTimeout(() => {
                        if (char.parentNode) {
                            char.parentNode.removeChild(char);
                        }
                    }, 5000)}, i * 200);
            
            // Remove matrix container after duration
            setTimeout(() => {
                if (matrixContainer.parentNode) {
                    matrixContainer.parentNode.removeChild(matrixContainer);
                }
            }, duration);
        }
        }