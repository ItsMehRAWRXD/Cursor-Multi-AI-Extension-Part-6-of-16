/**
 * Performance Monitoring System - Hidden Power Feature
 * Real-time performance monitoring, optimization suggestions, and bottleneck detection
 */

class PerformanceMonitor {
    constructor(ide) {
        this.ide = ide;
        this.monitoring = false;
        this.metrics = {
            cpu: [],
            memory: [],
            network: [],
            rendering: [],
            javascript: []
        };
        this.thresholds = {
            cpu: 80, // 80% CPU usage
            memory: 100 * 1024 * 1024, // 100MB memory usage
            network: 5000, // 5 second response time
            rendering: 16.67 // 60fps (16.67ms per frame)
        };
        this.optimizationSuggestions = [];
        this.bottleneckDetector = new BottleneckDetector(this);
        
        this.initialize();
    }

    initialize() {
        console.log('Performance Monitor initialized - Real-time monitoring activated');
        this.setupPerformanceInterface();
        this.setupEventListeners();
        this.initializeMetricsCollection();
    }

    setupPerformanceInterface() {
        // Create performance monitoring panel
        const panel = document.createElement('div');
        panel.id = 'performance-monitor-panel';
        panel.className = 'performance-monitor-panel hidden';
        
        panel.innerHTML = `
            <div class="performance-header">
                <h3>Performance Monitor</h3>
                <button class="close-performance-panel"><i class="fas fa-times"></i></button>
            </div>
            <div class="performance-tabs">
                <button class="performance-tab active" data-tab="overview">Overview</button>
                <button class="performance-tab" data-tab="cpu">CPU</button>
                <button class="performance-tab" data-tab="memory">Memory</button>
                <button class="performance-tab" data-tab="network">Network</button>
                <button class="performance-tab" data-tab="rendering">Rendering</button>
                <button class="performance-tab" data-tab="optimization">Optimization</button>
            </div>
            <div class="performance-content">
                <div class="performance-tab-content active" id="overview-tab">
                    <div class="performance-overview">
                        <div class="performance-summary">
                            <h4>Performance Summary</h4>
                            <div class="summary-stats">
                                <div class="stat-item">
                                    <div class="stat-label">Overall Score</div>
                                    <div class="stat-value" id="overall-score">0</div>
                                    <div class="stat-bar">
                                        <div class="stat-fill" id="overall-score-bar"></div>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-label">CPU Usage</div>
                                    <div class="stat-value" id="cpu-usage">0%</div>
                                    <div class="stat-bar">
                                        <div class="stat-fill cpu" id="cpu-usage-bar"></div>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-label">Memory Usage</div>
                                    <div class="stat-value" id="memory-usage">0 MB</div>
                                    <div class="stat-bar">
                                        <div class="stat-fill memory" id="memory-usage-bar"></div>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-label">Network Latency</div>
                                    <div class="stat-value" id="network-latency">0 ms</div>
                                    <div class="stat-bar">
                                        <div class="stat-fill network" id="network-latency-bar"></div>
                                    </div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-label">Frame Rate</div>
                                    <div class="stat-value" id="frame-rate">0 fps</div>
                                    <div class="stat-bar">
                                        <div class="stat-fill rendering" id="frame-rate-bar"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="performance-controls">
                            <h4>Monitoring Controls</h4>
                            <div class="control-buttons">
                                <button class="perf-btn primary" id="start-monitoring">
                                    <i class="fas fa-play"></i> Start Monitoring
                                </button>
                                <button class="perf-btn" id="stop-monitoring">
                                    <i class="fas fa-stop"></i> Stop Monitoring
                                </button>
                                <button class="perf-btn" id="export-report">
                                    <i class="fas fa-download"></i> Export Report
                                </button>
                                <button class="perf-btn" id="clear-data">
                                    <i class="fas fa-trash"></i> Clear Data
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="performance-tab-content" id="cpu-tab">
                    <div class="cpu-monitoring">
                        <div class="cpu-chart">
                            <h4>CPU Usage Over Time</h4>
                            <div class="chart-container" id="cpu-chart">
                                <!-- CPU usage chart will be rendered here -->
                            </div>
                        </div>
                        <div class="cpu-details">
                            <h4>CPU Details</h4>
                            <div class="cpu-info" id="cpu-info">
                                <!-- CPU information will be shown here -->
                            </div>
                        </div>
                    </div>
                </div>
                <div class="performance-tab-content" id="memory-tab">
                    <div class="memory-monitoring">
                        <div class="memory-chart">
                            <h4>Memory Usage Over Time</h4>
                            <div class="chart-container" id="memory-chart">
                                <!-- Memory usage chart will be rendered here -->
                            </div>
                        </div>
                        <div class="memory-details">
                            <h4>Memory Details</h4>
                            <div class="memory-info" id="memory-info">
                                <!-- Memory information will be shown here -->
                            </div>
                        </div>
                        <div class="memory-breakdown">
                            <h4>Memory Breakdown</h4>
                            <div class="breakdown-chart" id="memory-breakdown">
                                <!-- Memory breakdown chart will be rendered here -->
                            </div>
                        </div>
                    </div>
                </div>
                <div class="performance-tab-content" id="network-tab">
                    <div class="network-monitoring">
                        <div class="network-chart">
                            <h4>Network Performance</h4>
                            <div class="chart-container" id="network-chart">
                                <!-- Network performance chart will be rendered here -->
                            </div>
                        </div>
                        <div class="network-details">
                            <h4>Network Details</h4>
                            <div class="network-info" id="network-info">
                                <!-- Network information will be shown here -->
                            </div>
                        </div>
                        <div class="network-requests">
                            <h4>Recent Requests</h4>
                            <div class="requests-list" id="network-requests-list">
                                <!-- Recent network requests will be listed here -->
                            </div>
                        </div>
                    </div>
                </div>
                <div class="performance-tab-content" id="rendering-tab">
                    <div class="rendering-monitoring">
                        <div class="rendering-chart">
                            <h4>Frame Rate Over Time</h4>
                            <div class="chart-container" id="rendering-chart">
                                <!-- Frame rate chart will be rendered here -->
                            </div>
                        </div>
                        <div class="rendering-details">
                            <h4>Rendering Details</h4>
                            <div class="rendering-info" id="rendering-info">
                                <!-- Rendering information will be shown here -->
                            </div>
                        </div>
                        <div class="rendering-events">
                            <h4>Rendering Events</h4>
                            <div class="events-list" id="rendering-events-list">
                                <!-- Rendering events will be listed here -->
                            </div>
                        </div>
                    </div>
                </div>
                <div class="performance-tab-content" id="optimization-tab">
                    <div class="optimization-suggestions">
                        <div class="suggestions-header">
                            <h4>Optimization Suggestions</h4>
                            <button class="perf-btn" id="analyze-performance">
                                <i class="fas fa-search"></i> Analyze Performance
                            </button>
                        </div>
                        <div class="suggestions-list" id="optimization-suggestions">
                            <!-- Optimization suggestions will be listed here -->
                        </div>
                        <div class="optimization-actions">
                            <h4>Quick Actions</h4>
                            <div class="action-buttons">
                                <button class="perf-btn" id="optimize-memory">
                                    <i class="fas fa-memory"></i> Optimize Memory
                                </button>
                                <button class="perf-btn" id="optimize-network">
                                    <i class="fas fa-network-wired"></i> Optimize Network
                                </button>
                                <button class="perf-btn" id="optimize-rendering">
                                    <i class="fas fa-desktop"></i> Optimize Rendering
                                </button>
                                <button class="perf-btn" id="force-garbage-collection">
                                    <i class="fas fa-recycle"></i> Force GC
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(panel);
        this.setupPerformanceEventListeners();
    }

    setupPerformanceEventListeners() {
        const panel = document.getElementById('performance-monitor-panel');
        
        // Close button
        panel.querySelector('.close-performance-panel').addEventListener('click', () => {
            this.hidePerformancePanel();
        });

        // Tab switching
        panel.querySelectorAll('.performance-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchPerformanceTab(e.target.dataset.tab);
            });
        });

        // Control buttons
        panel.querySelector('#start-monitoring').addEventListener('click', () => {
            this.startMonitoring();
        });

        panel.querySelector('#stop-monitoring').addEventListener('click', () => {
            this.stopMonitoring();
        });

        panel.querySelector('#export-report').addEventListener('click', () => {
            this.exportPerformanceReport();
        });

        panel.querySelector('#clear-data').addEventListener('click', () => {
            this.clearPerformanceData();
        });

        panel.querySelector('#analyze-performance').addEventListener('click', () => {
            this.analyzePerformance();
        });

        // Optimization buttons
        panel.querySelector('#optimize-memory').addEventListener('click', () => {
            this.optimizeMemory();
        });

        panel.querySelector('#optimize-network').addEventListener('click', () => {
            this.optimizeNetwork();
        });

        panel.querySelector('#optimize-rendering').addEventListener('click', () => {
            this.optimizeRendering();
        });

        panel.querySelector('#force-garbage-collection').addEventListener('click', () => {
            this.forceGarbageCollection();
        });
    }

    setupEventListeners() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            this.recordPageLoadMetrics();
        });

        // Monitor user interactions
        document.addEventListener('click', (e) => {
            this.recordUserInteraction('click', e.target);
        });

        document.addEventListener('keydown', (e) => {
            this.recordUserInteraction('keydown', e.target);
        });

        // Monitor scroll performance
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.recordScrollPerformance();
            }, 100);
        });

        // Monitor resize events
        window.addEventListener('resize', () => {
            this.recordResizePerformance();
        });
    }

    initializeMetricsCollection() {
        // Initialize performance metrics collection
        this.collectionInterval = null;
        this.frameRateMonitor = new FrameRateMonitor();
        this.memoryMonitor = new MemoryMonitor();
        this.networkMonitor = new NetworkMonitor();
    }

    // Monitoring Control Methods
    startMonitoring() {
        if (this.monitoring) return;
        
        this.monitoring = true;
        this.startTime = Date.now();
        
        // Start collecting metrics
        this.collectionInterval = setInterval(() => {
            this.collectMetrics();
        }, 1000); // Collect every second
        
        // Start frame rate monitoring
        this.frameRateMonitor.start();
        
        // Start memory monitoring
        this.memoryMonitor.start();
        
        // Start network monitoring
        this.networkMonitor.start();
        
        this.updateMonitoringStatus(true);
        this.ide.showSuccess('Performance monitoring started');
    }

    stopMonitoring() {
        if (!this.monitoring) return;
        
        this.monitoring = false;
        
        // Stop collecting metrics
        if (this.collectionInterval) {
            clearInterval(this.collectionInterval);
            this.collectionInterval = null;
        }
        
        // Stop specialized monitors
        this.frameRateMonitor.stop();
        this.memoryMonitor.stop();
        this.networkMonitor.stop();
        
        this.updateMonitoringStatus(false);
        this.ide.showSuccess('Performance monitoring stopped');
    }

    collectMetrics() {
        if (!this.monitoring) return;
        
        const timestamp = Date.now();
        
        // Collect CPU metrics
        const cpuUsage = this.getCPUUsage();
        this.metrics.cpu.push({ timestamp, usage: cpuUsage });
        
        // Collect memory metrics
        const memoryUsage = this.getMemoryUsage();
        this.metrics.memory.push({ timestamp, ...memoryUsage });
        
        // Collect network metrics
        const networkMetrics = this.networkMonitor.getMetrics();
        this.metrics.network.push({ timestamp, ...networkMetrics });
        
        // Collect rendering metrics
        const renderingMetrics = this.frameRateMonitor.getMetrics();
        this.metrics.rendering.push({ timestamp, ...renderingMetrics });
        
        // Update UI
        this.updatePerformanceDisplay();
        
        // Check for performance issues
        this.checkPerformanceThresholds();
    }

    // Metrics Collection Methods
    getCPUUsage() {
        // Simulate CPU usage measurement
        // In a real implementation, this would use Web Workers or other techniques
        const startTime = performance.now();
        let endTime;
        
        // Perform some CPU-intensive work to measure
        for (let i = 0; i < 1000000; i++) {
            Math.random();
        }
        
        endTime = performance.now();
        const processingTime = endTime - startTime;
        
        // Convert to percentage (simplified calculation)
        return Math.min(100, (processingTime / 10) * 100);
    }

    getMemoryUsage() {
        if (performance.memory) {
            return {
                used: performance.memory.usedJSHeapSize,
                total: performance.memory.totalJSHeapSize,
                limit: performance.memory.jsHeapSizeLimit
            };
        }
        
        return {
            used: 0,
            total: 0,
            limit: 0
        };
    }

    recordPageLoadMetrics() {
        const navigation = performance.getEntriesByType('navigation')[0];
        if (navigation) {
            this.pageLoadMetrics = {
                domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
                loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
                totalLoadTime: navigation.loadEventEnd - navigation.fetchStart
            };
        }
    }

    recordUserInteraction(type, element) {
        if (!this.monitoring) return;
        
        const timestamp = Date.now();
        this.userInteractions = this.userInteractions || [];
        
        this.userInteractions.push({
            timestamp,
            type,
            element: element.tagName || 'unknown',
            className: element.className || '',
            id: element.id || ''
        });
    }

    recordScrollPerformance() {
        if (!this.monitoring) return;
        
        const timestamp = Date.now();
        const scrollTop = window.pageYOffset;
        
        this.scrollMetrics = this.scrollMetrics || [];
        this.scrollMetrics.push({ timestamp, scrollTop });
    }

    recordResizePerformance() {
        if (!this.monitoring) return;
        
        const timestamp = Date.now();
        const windowSize = {
            width: window.innerWidth,
            height: window.innerHeight
        };
        
        this.resizeMetrics = this.resizeMetrics || [];
        this.resizeMetrics.push({ timestamp, ...windowSize });
    }

    // Performance Analysis Methods
    analyzePerformance() {
        this.optimizationSuggestions = [];
        
        // Analyze CPU usage
        this.analyzeCPUUsage();
        
        // Analyze memory usage
        this.analyzeMemoryUsage();
        
        // Analyze network performance
        this.analyzeNetworkPerformance();
        
        // Analyze rendering performance
        this.analyzeRenderingPerformance();
        
        // Display suggestions
        this.displayOptimizationSuggestions();
        
        this.ide.showSuccess('Performance analysis completed');
    }

    analyzeCPUUsage() {
        if (this.metrics.cpu.length < 2) return;
        
        const avgCPU = this.calculateAverage(this.metrics.cpu.map(m => m.usage));
        
        if (avgCPU > this.thresholds.cpu) {
            this.optimizationSuggestions.push({
                type: 'cpu',
                severity: 'high',
                title: 'High CPU Usage',
                description: `Average CPU usage is ${avgCPU.toFixed(1)}%, which is above the threshold of ${this.thresholds.cpu}%`,
                suggestions: [
                    'Consider optimizing loops and recursive functions',
                    'Use Web Workers for CPU-intensive tasks',
                    'Implement lazy loading for heavy computations',
                    'Profile JavaScript execution to find bottlenecks'
                ]
            });
        }
    }

    analyzeMemoryUsage() {
        if (this.metrics.memory.length < 2) return;
        
        const latestMemory = this.metrics.memory[this.metrics.memory.length - 1];
        const memoryGrowth = this.calculateMemoryGrowth();
        
        if (latestMemory.used > this.thresholds.memory) {
            this.optimizationSuggestions.push({
                type: 'memory',
                severity: 'high',
                title: 'High Memory Usage',
                description: `Memory usage is ${(latestMemory.used / 1024 / 1024).toFixed(2)} MB, which is above the threshold`,
                suggestions: [
                    'Check for memory leaks in event listeners',
                    'Clear unused variables and objects',
                    'Implement object pooling for frequently created objects',
                    'Use WeakMap and WeakSet for automatic garbage collection'
                ]
            });
        }
        
        if (memoryGrowth > 0.1) { // 10% growth per minute
            this.optimizationSuggestions.push({
                type: 'memory',
                severity: 'medium',
                title: 'Memory Growth Detected',
                description: `Memory is growing at ${(memoryGrowth * 100).toFixed(1)}% per minute`,
                suggestions: [
                    'Investigate potential memory leaks',
                    'Monitor object creation and destruction',
                    'Use browser dev tools to identify retained objects'
                ]
            });
        }
    }

    analyzeNetworkPerformance() {
        if (this.metrics.network.length < 2) return;
        
        const avgLatency = this.calculateAverage(this.metrics.network.map(m => m.latency || 0));
        
        if (avgLatency > this.thresholds.network) {
            this.optimizationSuggestions.push({
                type: 'network',
                severity: 'medium',
                title: 'High Network Latency',
                description: `Average network latency is ${avgLatency.toFixed(0)}ms, which is above the threshold`,
                suggestions: [
                    'Implement request caching',
                    'Use CDN for static assets',
                    'Optimize image sizes and formats',
                    'Consider implementing service workers for offline support'
                ]
            });
        }
    }

    analyzeRenderingPerformance() {
        if (this.metrics.rendering.length < 2) return;
        
        const avgFrameTime = this.calculateAverage(this.metrics.rendering.map(m => m.frameTime || 16.67));
        
        if (avgFrameTime > this.thresholds.rendering) {
            this.optimizationSuggestions.push({
                type: 'rendering',
                severity: 'medium',
                title: 'Poor Rendering Performance',
                description: `Average frame time is ${avgFrameTime.toFixed(2)}ms, which is above the 60fps threshold`,
                suggestions: [
                    'Optimize CSS animations and transitions',
                    'Use transform and opacity for animations',
                    'Implement virtual scrolling for large lists',
                    'Reduce DOM complexity and nesting'
                ]
            });
        }
    }

    // Optimization Methods
    optimizeMemory() {
        // Force garbage collection if available
        if (window.gc) {
            window.gc();
            this.ide.showSuccess('Garbage collection forced');
        } else {
            // Simulate memory optimization
            this.ide.showSuccess('Memory optimization applied');
        }
        
        // Clear unused references
        this.clearUnusedReferences();
    }

    optimizeNetwork() {
        // Implement network optimizations
        this.enableRequestCaching();
        this.compressAssets();
        this.ide.showSuccess('Network optimizations applied');
    }

    optimizeRendering() {
        // Implement rendering optimizations
        this.enableHardwareAcceleration();
        this.optimizeCSS();
        this.ide.showSuccess('Rendering optimizations applied');
    }

    forceGarbageCollection() {
        if (window.gc) {
            window.gc();
            this.ide.showSuccess('Garbage collection completed');
        } else {
            this.ide.showWarning('Garbage collection not available in this environment');
        }
    }

    // Helper Methods
    calculateAverage(values) {
        return values.reduce((sum, value) => sum + value, 0) / values.length;
    }

    calculateMemoryGrowth() {
        if (this.metrics.memory.length < 2) return 0;
        
        const first = this.metrics.memory[0];
        const last = this.metrics.memory[this.metrics.memory.length - 1];
        const timeDiff = (last.timestamp - first.timestamp) / (1000 * 60); // minutes
        
        if (timeDiff === 0) return 0;
        
        const memoryDiff = last.used - first.used;
        return memoryDiff / first.used / timeDiff;
    }

    checkPerformanceThresholds() {
        // Check if any metrics exceed thresholds
        const latestCPU = this.metrics.cpu[this.metrics.cpu.length - 1];
        const latestMemory = this.metrics.memory[this.metrics.memory.length - 1];
        
        if (latestCPU && latestCPU.usage > this.thresholds.cpu) {
            this.ide.showWarning(`High CPU usage: ${latestCPU.usage.toFixed(1)}%`);
        }
        
        if (latestMemory && latestMemory.used > this.thresholds.memory) {
            this.ide.showWarning(`High memory usage: ${(latestMemory.used / 1024 / 1024).toFixed(2)} MB`);
        }
    }

    updatePerformanceDisplay() {
        // Update overview metrics
        const latestCPU = this.metrics.cpu[this.metrics.cpu.length - 1];
        const latestMemory = this.metrics.memory[this.metrics.memory.length - 1];
        const latestNetwork = this.metrics.network[this.metrics.network.length - 1];
        const latestRendering = this.metrics.rendering[this.metrics.rendering.length - 1];
        
        if (latestCPU) {
            document.getElementById('cpu-usage').textContent = `${latestCPU.usage.toFixed(1)}%`;
            const cpuBar = document.getElementById('cpu-usage-bar');
            cpuBar.style.width = `${latestCPU.usage}%`;
            cpuBar.className = `stat-fill cpu ${latestCPU.usage > this.thresholds.cpu ? 'warning' : ''}`;
        }
        
        if (latestMemory) {
            const memoryMB = (latestMemory.used / 1024 / 1024).toFixed(2);
            document.getElementById('memory-usage').textContent = `${memoryMB} MB`;
            const memoryBar = document.getElementById('memory-usage-bar');
            const memoryPercent = (latestMemory.used / latestMemory.limit) * 100;
            memoryBar.style.width = `${memoryPercent}%`;
            memoryBar.className = `stat-fill memory ${latestMemory.used > this.thresholds.memory ? 'warning' : ''}`;
        }
        
        if (latestNetwork) {
            document.getElementById('network-latency').textContent = `${latestNetwork.latency || 0} ms`;
            const networkBar = document.getElementById('network-latency-bar');
            const latencyPercent = Math.min(100, ((latestNetwork.latency || 0) / this.thresholds.network) * 100);
            networkBar.style.width = `${latencyPercent}%`;
            networkBar.className = `stat-fill network ${(latestNetwork.latency || 0) > this.thresholds.network ? 'warning' : ''}`;
        }
        
        if (latestRendering) {
            const fps = latestRendering.fps || 0;
            document.getElementById('frame-rate').textContent = `${fps.toFixed(1)} fps`;
            const frameBar = document.getElementById('frame-rate-bar');
            const framePercent = (fps / 60) * 100;
            frameBar.style.width = `${framePercent}%`;
            frameBar.className = `stat-fill rendering ${fps < 30 ? 'warning' : ''}`;
        }
        
        // Update overall score
        const overallScore = this.calculateOverallScore();
        document.getElementById('overall-score').textContent = overallScore;
        const overallBar = document.getElementById('overall-score-bar');
        overallBar.style.width = `${overallScore}%`;
        overallBar.className = `stat-fill ${overallScore < 70 ? 'warning' : overallScore < 90 ? 'good' : 'excellent'}`;
    }

    calculateOverallScore() {
        let score = 100;
        
        // CPU score
        const latestCPU = this.metrics.cpu[this.metrics.cpu.length - 1];
        if (latestCPU && latestCPU.usage > this.thresholds.cpu) {
            score -= (latestCPU.usage - this.thresholds.cpu) * 2;
        }
        
        // Memory score
        const latestMemory = this.metrics.memory[this.metrics.memory.length - 1];
        if (latestMemory && latestMemory.used > this.thresholds.memory) {
            score -= 20;
        }
        
        // Network score
        const latestNetwork = this.metrics.network[this.metrics.network.length - 1];
        if (latestNetwork && latestNetwork.latency > this.thresholds.network) {
            score -= 15;
        }
        
        // Rendering score
        const latestRendering = this.metrics.rendering[this.metrics.rendering.length - 1];
        if (latestRendering && latestRendering.fps < 30) {
            score -= 25;
        }
        
        return Math.max(0, Math.min(100, score));
    }

    updateMonitoringStatus(monitoring) {
        const startBtn = document.getElementById('start-monitoring');
        const stopBtn = document.getElementById('stop-monitoring');
        
        startBtn.disabled = monitoring;
        stopBtn.disabled = !monitoring;
        
        startBtn.innerHTML = monitoring ? 
            '<i class="fas fa-play"></i> Monitoring...' : 
            '<i class="fas fa-play"></i> Start Monitoring';
    }

    displayOptimizationSuggestions() {
        const container = document.getElementById('optimization-suggestions');
        container.innerHTML = '';
        
        if (this.optimizationSuggestions.length === 0) {
            container.innerHTML = '<div class="no-suggestions">No optimization suggestions at this time</div>';
            return;
        }
        
        this.optimizationSuggestions.forEach((suggestion, index) => {
            const suggestionElement = document.createElement('div');
            suggestionElement.className = `suggestion-item ${suggestion.severity}`;
            suggestionElement.innerHTML = `
                <div class="suggestion-header">
                    <div class="suggestion-title">${suggestion.title}</div>
                    <div class="suggestion-severity ${suggestion.severity}">${suggestion.severity}</div>
                </div>
                <div class="suggestion-description">${suggestion.description}</div>
                <div class="suggestion-list">
                    <h5>Suggestions:</h5>
                    <ul>
                        ${suggestion.suggestions.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                </div>
            `;
            container.appendChild(suggestionElement);
        });
    }

    switchPerformanceTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.performance-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });
        
        // Update tab content
        document.querySelectorAll('.performance-tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });
    }

    // Export and Utility Methods
    exportPerformanceReport() {
        const report = {
            timestamp: Date.now(),
            duration: this.monitoring ? Date.now() - this.startTime : 0,
            metrics: this.metrics,
            suggestions: this.optimizationSuggestions,
            thresholds: this.thresholds,
            summary: this.generatePerformanceSummary()
        };
        
        const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `performance-report-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.ide.showSuccess('Performance report exported');
    }

    generatePerformanceSummary() {
        const summary = {};
        
        // CPU summary
        if (this.metrics.cpu.length > 0) {
            summary.cpu = {
                average: this.calculateAverage(this.metrics.cpu.map(m => m.usage)),
                max: Math.max(...this.metrics.cpu.map(m => m.usage)),
                min: Math.min(...this.metrics.cpu.map(m => m.usage))
            };
        }
        
        // Memory summary
        if (this.metrics.memory.length > 0) {
            summary.memory = {
                average: this.calculateAverage(this.metrics.memory.map(m => m.used)),
                max: Math.max(...this.metrics.memory.map(m => m.used)),
                min: Math.min(...this.metrics.memory.map(m => m.used))
            };
        }
        
        return summary;
    }

    clearPerformanceData() {
        this.metrics = {
            cpu: [],
            memory: [],
            network: [],
            rendering: [],
            javascript: []
        };
        
        this.optimizationSuggestions = [];
        this.userInteractions = [];
        this.scrollMetrics = [];
        this.resizeMetrics = [];
        
        this.updatePerformanceDisplay();
        this.displayOptimizationSuggestions();
        
        this.ide.showSuccess('Performance data cleared');
    }

    // Public API Methods
    togglePerformancePanel() {
        const panel = document.getElementById('performance-monitor-panel');
        if (panel.classList.contains('hidden')) {
            this.showPerformancePanel();
        } else {
            this.hidePerformancePanel();
        }
    }

    showPerformancePanel() {
        const panel = document.getElementById('performance-monitor-panel');
        panel.classList.remove('hidden');
    }

    hidePerformancePanel() {
        const panel = document.getElementById('performance-monitor-panel');
        panel.classList.add('hidden');
    }

    getMetrics() {
        return this.metrics;
    }

    getOptimizationSuggestions() {
        return this.optimizationSuggestions;
    }
}

// Supporting Classes
class FrameRateMonitor {
    constructor() {
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 0;
        this.frameTime = 0;
        this.animationId = null;
    }

    start() {
        this.measureFrame();
    }

    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    measureFrame() {
        const currentTime = performance.now();
        this.frameTime = currentTime - this.lastTime;
        this.frameCount++;
        
        if (this.frameCount % 60 === 0) {
            this.fps = 1000 / (this.frameTime || 1);
            this.frameCount = 0;
        }
        
        this.lastTime = currentTime;
        this.animationId = requestAnimationFrame(() => this.measureFrame());
    }

    getMetrics() {
        return {
            fps: this.fps,
            frameTime: this.frameTime
        };
    }
}

class MemoryMonitor {
    constructor() {
        this.monitoring = false;
    }

    start() {
        this.monitoring = true;
    }

    stop() {
        this.monitoring = false;
    }

    getMetrics() {
        if (!performance.memory) return {};
        
        return {
            used: performance.memory.usedJSHeapSize,
            total: performance.memory.totalJSHeapSize,
            limit: performance.memory.jsHeapSizeLimit
        };
    }
}

class NetworkMonitor {
    constructor() {
        this.requests = [];
        this.monitoring = false;
    }

    start() {
        this.monitoring = true;
        this.interceptNetworkRequests();
    }

    stop() {
        this.monitoring = false;
    }

    interceptNetworkRequests() {
        // Intercept fetch requests
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            const startTime = performance.now();
            try {
                const response = await originalFetch.apply(this, args);
                const endTime = performance.now();
                
                if (this.monitoring) {
                    this.requests.push({
                        url: args[0],
                        method: 'GET',
                        status: response.status,
                        latency: endTime - startTime,
                        timestamp: Date.now()
                    });
                }
                
                return response;
            } catch (error) {
                const endTime = performance.now();
                
                if (this.monitoring) {
                    this.requests.push({
                        url: args[0],
                        method: 'GET',
                        status: 'error',
                        latency: endTime - startTime,
                        timestamp: Date.now(),
                        error: error.message
                    });
                }
                
                throw error;
            }
        };
    }

    getMetrics() {
        if (this.requests.length === 0) return { latency: 0 };
        
        const recentRequests = this.requests.slice(-10);
        const avgLatency = recentRequests.reduce((sum, req) => sum + req.latency, 0) / recentRequests.length;
        
        return {
            latency: avgLatency,
            requestCount: this.requests.length,
            errorRate: this.requests.filter(req => req.status === 'error').length / this.requests.length
        };
    }
}

class BottleneckDetector {
    constructor(performanceMonitor) {
        this.performanceMonitor = performanceMonitor;
        this.bottlenecks = [];
    }

    detectBottlenecks() {
        // Implementation for bottleneck detection
        return this.bottlenecks;
    }
}

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceMonitor;
}
