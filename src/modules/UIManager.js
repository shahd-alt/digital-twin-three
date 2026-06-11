import { factoryStats, alarmList, deviceStatusDistribution } from '../mockData.js';

export class UIManager {
    constructor(digitalTwin) {
        this.digitalTwin = digitalTwin;
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
    }
    
    setupEventListeners() {
        const dayNightBtn = document.getElementById('daynight-btn');
        if (dayNightBtn) {
            dayNightBtn.addEventListener('click', () => {
                const isNight = this.digitalTwin.sceneManager.toggleDayNight();
                dayNightBtn.innerHTML = isNight ? '☀' : '🌙';
                dayNightBtn.title = isNight ? '切换到白天模式' : '切换到夜晚模式';
            });
        }
        
        const roamBtn = document.getElementById('roam-btn');
        if (roamBtn) {
            roamBtn.addEventListener('click', () => {
                const isRoaming = this.digitalTwin.cameraController.toggleRoam();
                roamBtn.innerHTML = isRoaming 
                    ? '<span class="btn-icon">⏹</span><span class="btn-text">停止漫游</span>'
                    : '<span class="btn-icon">🎥</span><span class="btn-text">开始漫游</span>';
            });
        }
        
        this.digitalTwin.sceneManager.getRenderer().domElement.addEventListener('dblclick', (event) => {
            this.digitalTwin.onBuildingClick(event);
        });
    }
    
    updateTime() {
        const now = new Date();
        const timeStr = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        
        const timeDisplay = document.getElementById('current-time');
        if (timeDisplay) {
            timeDisplay.textContent = timeStr;
        }
    }
    
    updateFactoryStats() {
        const stats = {
            totalDevices: factoryStats.totalDevices,
            onlineDevices: factoryStats.onlineDevices(),
            onlineRate: factoryStats.onlineRate(),
            alarmCount: factoryStats.alarmCount()
        };
        
        const totalDevicesEl = document.getElementById('total-devices');
        const onlineDevicesEl = document.getElementById('online-devices');
        const onlineRateEl = document.getElementById('online-rate');
        const alarmCountEl = document.getElementById('alarm-count');
        
        if (totalDevicesEl) totalDevicesEl.textContent = stats.totalDevices;
        if (onlineDevicesEl) onlineDevicesEl.textContent = stats.onlineDevices;
        if (onlineRateEl) onlineRateEl.textContent = stats.onlineRate + '%';
        if (alarmCountEl) {
            alarmCountEl.textContent = stats.alarmCount === 0 ? '正常' : stats.alarmCount;
            alarmCountEl.className = 'stat-num';
            if (stats.alarmCount > 0) alarmCountEl.classList.add('warning');
            if (stats.alarmCount > 5) alarmCountEl.classList.add('danger');
        }
    }
    
    updateAlarmList() {
        const alarmListEl = document.getElementById('alarm-list');
        if (!alarmListEl) return;
        
        const alarms = alarmList.getAlarms();
        alarmListEl.innerHTML = alarms.map(alarm => `
            <div class="alarm-item ${alarm.level}">
                <span class="alarm-time">${alarm.time}</span>
                <span class="alarm-building">${alarm.building}</span>
                <span class="alarm-device">${alarm.device}</span>
                <span class="alarm-content">${alarm.content}</span>
                <div class="alarm-actions">
                    <button class="alarm-btn" onclick="window.digitalTwin.handleAlarm(${alarm.id})">确认处理</button>
                </div>
            </div>
        `).join('');
        
        this.digitalTwin.alarmManager.updateAlarmLights(alarms);
    }
    
    updateStatusPie() {
        const pie = document.getElementById('status-pie');
        if (!pie) return;
        
        const status = deviceStatusDistribution();
        const colors = ['#00ff88', '#00d4ff', '#ffaa00', '#ff4444'];
        const values = [
            parseFloat(status.running.percentage),
            parseFloat(status.standby.percentage),
            parseFloat(status.warning.percentage),
            parseFloat(status.fault.percentage)
        ];
        
        let cumulative = 0;
        let svgContent = '';
        
        values.forEach((value, index) => {
            const startAngle = cumulative * 2 * Math.PI / 100 - Math.PI / 2;
            cumulative += value;
            const endAngle = cumulative * 2 * Math.PI / 100 - Math.PI / 2;
            
            const x1 = 50 + 40 * Math.cos(startAngle);
            const y1 = 50 + 40 * Math.sin(startAngle);
            const x2 = 50 + 40 * Math.cos(endAngle);
            const y2 = 50 + 40 * Math.sin(endAngle);
            
            const largeArcFlag = value > 50 ? 1 : 0;
            
            svgContent += `
                <path d="M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z" 
                      fill="${colors[index]}" opacity="0.8"/>
            `;
        });
        
        pie.innerHTML = svgContent;
        
        const legend = document.getElementById('status-legend');
        if (legend) {
            legend.innerHTML = `
                <div><span class="legend-dot" style="background: #00ff88"></span>${status.running.count} 运行中</div>
                <div><span class="legend-dot" style="background: #00d4ff"></span>${status.standby.count} 待机</div>
                <div><span class="legend-dot" style="background: #ffaa00"></span>${status.warning.count} 预警</div>
                <div><span class="legend-dot" style="background: #ff4444"></span>${status.fault.count} 离线/故障</div>
            `;
        }
    }
    
    updateProductionOverview() {
        const planProgress = document.getElementById('plan-progress');
        const qualityRate = document.getElementById('quality-rate');
        const oeeRate = document.getElementById('oee-rate');
        
        if (planProgress) {
            const progress = Math.floor(Math.random() * 30) + 70;
            planProgress.innerHTML = this.createRingProgress(progress, '#00ff88');
            const planText = document.getElementById('plan-text');
            if (planText) planText.textContent = `${progress}%`;
        }
        
        if (qualityRate) {
            const rate = (97 + Math.random() * 2).toFixed(1);
            qualityRate.innerHTML = this.createRingProgress(parseFloat(rate), '#00d4ff');
            const qualityText = document.getElementById('quality-text');
            if (qualityText) qualityText.textContent = `${rate}%`;
        }
        
        if (oeeRate) {
            const rate = (82 + Math.random() * 8).toFixed(1);
            oeeRate.innerHTML = this.createRingProgress(parseFloat(rate), '#ffaa00');
            const oeeText = document.getElementById('oee-text');
            if (oeeText) oeeText.textContent = `${rate}%`;
        }
    }
    
    createRingProgress(percent, color) {
        const radius = 40;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;
        
        return `
            <circle cx="50" cy="50" r="${radius}" fill="none" stroke="#1a1a2e" stroke-width="8"/>
            <circle cx="50" cy="50" r="${radius}" fill="none" stroke="${color}" stroke-width="8"
                    stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"
                    stroke-linecap="round" transform="rotate(-90 50 50)"/>
        `;
    }
    
    updatePowerChart() {
        const canvas = document.getElementById('power-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, width, height);
        
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, 'rgba(0, 255, 136, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
        
        if (!this.powerData) {
            this.powerData = Array(90).fill(0).map(() => Math.random() * 300 + 200);
        }
        
        this.powerData.push(Math.random() * 300 + 200);
        if (this.powerData.length > 90) this.powerData.shift();
        
        ctx.beginPath();
        ctx.moveTo(0, height);
        
        this.powerData.forEach((value, index) => {
            const x = index * (width / 89);
            const y = height - (value / 500) * height;
            ctx.lineTo(x, y);
        });
        
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();
        
        ctx.beginPath();
        this.powerData.forEach((value, index) => {
            const x = index * (width / 89);
            const y = height - (value / 500) * height;
            if (index === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        
        ctx.strokeStyle = '#00ff88';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.fillStyle = '#00ff88';
        ctx.font = '12px Arial';
        ctx.textAlign = 'right';
        ctx.fillText(`${Math.round(this.powerData[this.powerData.length - 1])} kW`, width - 5, 15);
    }
    
    updateEnergyRanking() {
        const rankingContainer = document.getElementById('energy-ranking');
        if (!rankingContainer) return;
        
        const buildings = [
            { name: 'P1冲压车间', power: Math.random() * 80 + 120 },
            { name: 'P2焊接车间', power: Math.random() * 70 + 100 },
            { name: '动力中心', power: Math.random() * 50 + 80 },
            { name: '综合办公楼', power: Math.random() * 30 + 40 },
            { name: '研发实验楼', power: Math.random() * 20 + 30 },
            { name: '质检中心', power: Math.random() * 15 + 25 },
            { name: '成品仓库', power: Math.random() * 10 + 20 },
            { name: '原料仓库', power: Math.random() * 10 + 15 },
            { name: '污水处理站', power: Math.random() * 8 + 12 },
            { name: '危化品库', power: Math.random() * 5 + 8 }
        ];
        
        buildings.sort((a, b) => b.power - a.power);
        
        rankingContainer.innerHTML = buildings.map((building, index) => {
            const maxPower = 200;
            const width = (building.power / maxPower) * 100;
            const isWarning = building.power > 150;
            
            return `
                <div class="ranking-item">
                    <span class="rank-num">${index + 1}</span>
                    <div class="bar-container">
                        <div class="bar-fill ${isWarning ? 'warning' : ''}" style="width: ${width}%"></div>
                    </div>
                    <span class="building-name">${building.name}</span>
                    <span class="power-value">${Math.round(building.power)} kW</span>
                </div>
            `;
        }).join('');
    }
    
    updateLeftPanel() {
        this.updateFactoryStats();
        this.updateAlarmList();
        this.updateStatusPie();
    }
    
    updateRightPanel() {
        this.updateProductionOverview();
        this.updateEnergyRanking();
    }
    
    showBuildingPopup(buildingData) {
        let popup = document.getElementById('building-popup');
        if (!popup) {
            popup = document.createElement('div');
            popup.id = 'building-popup';
            popup.className = 'popup';
            document.body.appendChild(popup);
        }
        
        const hasAlarm = buildingData.hasAlarm || false;
        
        popup.innerHTML = `
            <div class="popup-header">
                <h3>${buildingData.name}</h3>
                <span class="close-btn" onclick="window.digitalTwin.closeBuildingPopup()">&times;</span>
                ${hasAlarm ? '<span class="alarm-indicator">⚠ 有告警</span>' : ''}
            </div>
            <div class="popup-content">
                <div class="info-row">
                    <span class="label">建筑类型:</span>
                    <span class="value">${buildingData.type}</span>
                </div>
                <div class="info-row">
                    <span class="label">建筑面积:</span>
                    <span class="value">${buildingData.area} m²</span>
                </div>
                <div class="info-row">
                    <span class="label">设备数量:</span>
                    <span class="value">${buildingData.deviceCount} 台</span>
                </div>
                <div class="info-row">
                    <span class="label">当前功率:</span>
                    <span class="value">${buildingData.power} kW</span>
                </div>
                <div class="info-row">
                    <span class="label">运行状态:</span>
                    <span class="value ${buildingData.status}">${buildingData.status === 'running' ? '运行中' : buildingData.status === 'standby' ? '待机' : '故障'}</span>
                </div>
            </div>
        `;
        
        popup.style.display = 'block';
    }
    
    closeBuildingPopup() {
        const popup = document.getElementById('building-popup');
        if (popup) {
            popup.style.display = 'none';
        }
    }
}
