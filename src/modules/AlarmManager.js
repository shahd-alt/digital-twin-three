export class AlarmManager {
    constructor(buildings) {
        this.buildings = buildings;
        this.alarmBlinkTime = 0;
    }
    
    updateAlarmLights(alarms) {
        this.buildings.forEach(building => {
            const alarmLight = building.getObjectByName('alarmLight');
            const alarmGlow = building.getObjectByName('alarmGlow');
            
            if (!alarmLight || !alarmGlow) return;
            
            const buildingAlarms = alarms.filter(a => a.building === building.userData.name);
            const hasAlarm = buildingAlarms.length > 0;
            
            building.userData.hasAlarm = hasAlarm;
            
            if (hasAlarm) {
                const dangerAlarm = buildingAlarms.find(a => a.level === 'danger');
                const level = dangerAlarm ? 'danger' : 'warning';
                
                alarmLight.userData.isActive = true;
                alarmLight.userData.level = level;
                
                const color = level === 'danger' ? 0xff4444 : 0xffaa00;
                alarmLight.material.color.setHex(color);
                alarmGlow.material.color.setHex(color);
            } else {
                alarmLight.userData.isActive = false;
                alarmLight.userData.level = 'normal';
                alarmLight.material.color.setHex(0x333333);
                alarmGlow.material.opacity = 0;
            }
        });
    }
    
    updateAlarmBlink() {
        this.alarmBlinkTime += 0.05;
        
        this.buildings.forEach(building => {
            const alarmLight = building.getObjectByName('alarmLight');
            const alarmGlow = building.getObjectByName('alarmGlow');
            
            if (!alarmLight || !alarmGlow) return;
            
            if (alarmLight.userData.isActive) {
                const blinkSpeed = alarmLight.userData.level === 'danger' ? 0.5 : 0.3;
                const intensity = 0.3 + Math.sin(this.alarmBlinkTime * blinkSpeed * Math.PI * 2) * 0.3;
                
                alarmLight.material.opacity = 0.6 + intensity * 0.4;
                alarmGlow.material.opacity = intensity;
            }
        });
    }
}
