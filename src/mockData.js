export const buildingMockData = {
    '综合办公楼': {
        type: 'building',
        name: 'B1 综合办公楼',
        floors: 8,
        height: 28,
        simulateData: {
            staffCount: () => {
                const hour = new Date().getHours();
                if (hour >= 9 && hour < 12) return Math.floor(90 + Math.random() * 20);
                if (hour >= 14 && hour < 18) return Math.floor(85 + Math.random() * 25);
                if (hour >= 18 && hour < 22) return Math.floor(40 + Math.random() * 30);
                return Math.floor(10 + Math.random() * 20);
            },
            screenStatus: () => Math.random() > 0.05 ? '正常' : '离线',
            dispatchCount: (() => {
                let count = 120;
                return () => {
                    count += Math.floor(1 + Math.random() * 3);
                    return count;
                };
            })(),
            cpuUsage: () => Math.floor(35 + Math.random() * 30),
            memoryUsage: () => Math.floor(50 + Math.random() * 30),
            networkLatency: () => {
                if (Math.random() > 0.95) return Math.floor(100 + Math.random() * 50);
                return Math.floor(5 + Math.random() * 15);
            }
        }
    },
    '研发实验楼': {
        type: 'building',
        name: 'B2 研发实验楼',
        floors: 6,
        height: 21,
        simulateData: {
            experimentCount: () => Math.floor(3 + Math.random() * 6),
            testBatchCount: (() => {
                let count = 45;
                return () => {
                    count += Math.floor(1 + Math.random() * 2);
                    return count;
                };
            })(),
            temperature: () => (20 + Math.random() * 4).toFixed(1),
            humidity: () => Math.floor(45 + Math.random() * 20),
            deviceOnlineRate: () => Math.floor(90 + Math.random() * 10),
            sampleCode: () => {
                const date = new Date().toISOString().slice(2, 10).replace(/-/g, '');
                return `QC-${date}-${String(Math.floor(1 + Math.random() * 999)).padStart(3, '0')}`;
            }
        }
    },
    '员工生活楼': {
        type: 'building',
        name: 'B3 员工生活楼',
        floors: 10,
        height: 35,
        simulateData: {
            residentCount: () => {
                const hour = new Date().getHours();
                if (hour >= 7 && hour < 9) return Math.floor(150 + Math.random() * 50);
                if (hour >= 12 && hour < 14) return Math.floor(80 + Math.random() * 40);
                if (hour >= 18 && hour < 23) return Math.floor(180 + Math.random() * 20);
                return Math.floor(50 + Math.random() * 50);
            },
            mealCount: (() => {
                let count = 856;
                return () => {
                    count += Math.floor(1 + Math.random() * 5);
                    return count;
                };
            })(),
            acPower: () => {
                const month = new Date().getMonth() + 1;
                if (month >= 6 && month <= 8) return Math.floor(80 + Math.random() * 40);
                if (month >= 12 || month <= 2) return Math.floor(10 + Math.random() * 20);
                return Math.floor(30 + Math.random() * 30);
            },
            elevatorStatus: () => Math.random() > 0.08 ? '正常' : '维护中',
            waterTemp: () => Math.floor(45 + Math.random() * 15)
        }
    },
    '物流调度楼': {
        type: 'building',
        name: 'B4 物流调度楼',
        floors: 4,
        height: 14,
        simulateData: {
            vehicleCount: (() => {
                let count = 234;
                return () => {
                    count += Math.floor(1 + Math.random() * 4);
                    return count;
                };
            })(),
            currentVehicles: () => Math.floor(Math.random() * 16),
            platformUsage: () => Math.floor(30 + Math.random() * 50),
            shippedOrders: (() => {
                let shipped = 156;
                let pending = 42;
                return () => {
                    if (Math.random() > 0.7) {
                        shipped += 1;
                        pending = Math.max(20, pending - 1);
                    }
                    if (Math.random() > 0.8) pending += Math.floor(1 + Math.random() * 3);
                    return { shipped, pending: Math.min(50, pending) };
                };
            })(),
            lastDispatchTime: () => {
                const rand = Math.random();
                if (rand > 0.7) return `${Math.floor(Math.random() * 5)}秒前`;
                if (rand > 0.3) return `${Math.floor(1 + Math.random() * 10)}分钟前`;
                return `${Math.floor(1 + Math.random() * 3)}小时前`;
            }
        }
    },
    '动力中心': {
        type: 'factory',
        name: 'B5 动力中心',
        topY: 12,
        simulateData: {
            powerOutput: () => Math.floor(800 + Math.random() * 700),
            voltage: () => (220 + (Math.random() - 0.5) * 22).toFixed(1),
            transformerTemp: () => {
                const temp = Math.floor(50 + Math.random() * 35);
                return { value: temp, alarm: temp > 80 };
            },
            waterPressure: () => (0.3 + Math.random() * 0.3).toFixed(2),
            airPressure: () => (0.6 + Math.random() * 0.2).toFixed(2)
        }
    },
    '原料仓': {
        type: 'warehouse',
        name: 'W1 原料仓',
        simulateData: {
            temperature: () => Math.floor(18 + Math.random() * 7),
            humidity: () => Math.floor(40 + Math.random() * 20),
            inventory: () => ({
                steel: Math.floor(45 + Math.random() * 10),
                plastic: Math.floor(25 + Math.random() * 10),
                aluminum: Math.floor(20 + Math.random() * 8),
                copper: Math.floor(15 + Math.random() * 5)
            }),
            todayInOut: () => ({
                in: Math.floor(8 + Math.random() * 12),
                out: Math.floor(6 + Math.random() * 10)
            }),
            shelfUsage: () => Math.floor(60 + Math.random() * 25),
            lastInventoryTime: () => {
                const hour = Math.floor(8 + Math.random() * 12);
                const minute = Math.floor(Math.random() * 60);
                return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
            }
        }
    },
    '成品仓': {
        type: 'warehouse',
        name: 'W3 成品仓',
        simulateData: {
            finishedGoods: () => ({
                typeA: Math.floor(450 + Math.random() * 100),
                typeB: Math.floor(250 + Math.random() * 100),
                typeC: Math.floor(180 + Math.random() * 80)
            }),
            todayOutbound: (() => {
                let count = 320;
                return () => {
                    count += Math.floor(1 + Math.random() * 8);
                    return count;
                };
            })(),
            pendingOrders: () => Math.floor(20 + Math.random() * 30),
            stackerStatus: () => {
                const rand = Math.random();
                if (rand > 0.95) return '故障';
                if (rand > 0.9) return '低速';
                return '正常';
            },
            processTime: () => Math.floor(40 + Math.random() * 20)
        }
    },
    '冲压焊接车间': {
        type: 'factory',
        name: 'P1 冲压焊接车间',
        topY: 10,
        simulateData: {
            pressCount: () => Math.floor(4 + Math.random() * 5),
            robotStatus: () => {
                const statuses = ['在线', '在线', '在线', '在线', '在线', '离线', '维护'];
                return statuses[Math.floor(Math.random() * statuses.length)];
            },
            todayOutput: (() => {
                let count = 1258;
                return () => {
                    count += Math.floor(5 + Math.random() * 15);
                    return count;
                };
            })(),
            yieldRate: () => (97 + Math.random() * 2.5).toFixed(1),
            cycleTime: () => (14 + Math.random() * 4).toFixed(1),
            oee: () => (75 + Math.random() * 17).toFixed(1)
        }
    },
    '总装测试车间': {
        type: 'factory',
        name: 'P2 总装测试车间',
        topY: 8,
        simulateData: {
            lineSpeed: () => (1.0 + Math.random() * 0.5).toFixed(1),
            todayOutput: (() => {
                let count = 342;
                return () => {
                    count += Math.floor(1 + Math.random() * 5);
                    return count;
                };
            })(),
            passRate: () => (88 + Math.random() * 10).toFixed(1),
            stationStatus: () => {
                const statuses = ['正常', '正常', '正常', '正常', '等待', '阻塞'];
                const stations = ['工位1', '工位2', '工位3', '工位4', '工位5'];
                return stations.map(s => ({
                    name: s,
                    status: statuses[Math.floor(Math.random() * statuses.length)]
                }));
            },
            testUsage: () => Math.floor(60 + Math.random() * 30),
            defectCount: (() => {
                let count = 8;
                return () => {
                    if (Math.random() > 0.9) count++;
                    return { value: count, alarm: count > 15 };
                };
            })()
        }
    }
};

export function getBuildingData(buildingName) {
    const building = buildingMockData[buildingName];
    if (!building) return null;
    
    const data = { ...building };
    data.currentData = {};
    
    for (const key in building.simulateData) {
        data.currentData[key] = building.simulateData[key]();
    }
    
    return data;
}

export const factoryStats = {
    totalDevices: 156,
    onlineDevices: () => Math.floor(140 + Math.random() * 12),
    onlineRate: () => {
        const rate = (140 + Math.random() * 12) / 156 * 100;
        return rate.toFixed(1);
    },
    alarmCount: (() => {
        let count = 3;
        return () => {
            if (Math.random() > 0.95) count++;
            return count;
        };
    })()
};

export const alarmList = (() => {
    const alarms = [
        { id: 1, time: '10:23:45', building: '动力中心', device: '变压器T1', content: '温度偏高预警', level: 'warning' },
        { id: 2, time: '10:18:22', building: '综合办公楼', device: '服务器S3', content: 'CPU使用率超过80%', level: 'warning' },
        { id: 3, time: '10:15:08', building: '总装测试车间', device: '测试台T5', content: '检测异常', level: 'danger' },
        { id: 4, time: '10:12:33', building: '物流调度楼', device: '月台门D2', content: '门磁异常', level: 'warning' },
        { id: 5, time: '10:08:17', building: '冲压焊接车间', device: '焊接机器人R2', content: '焊丝耗尽', level: 'danger' }
    ];
    let nextId = 6;
    
    return {
        getAlarms: () => alarms,
        addAlarm: (alarm) => {
            alarms.unshift({ id: nextId++, ...alarm, time: new Date().toTimeString().slice(0, 8) });
            if (alarms.length > 10) alarms.pop();
        },
        removeAlarm: (id) => {
            const index = alarms.findIndex(a => a.id === id);
            if (index > -1) alarms.splice(index, 1);
        }
    };
})();

export const deviceStatusDistribution = () => {
    const running = Math.floor(100 + Math.random() * 15);
    const standby = Math.floor(25 + Math.random() * 10);
    const warning = Math.floor(5 + Math.random() * 5);
    const fault = Math.floor(2 + Math.random() * 4);
    const total = running + standby + warning + fault;
    
    return {
        running: { value: running, percentage: ((running / total) * 100).toFixed(1) },
        standby: { value: standby, percentage: ((standby / total) * 100).toFixed(1) },
        warning: { value: warning, percentage: ((warning / total) * 100).toFixed(1) },
        fault: { value: fault, percentage: ((fault / total) * 100).toFixed(1) }
    };
};