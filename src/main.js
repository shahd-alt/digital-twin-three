import * as THREE from 'three';
import { SceneManager } from './modules/SceneManager.js';
import { BuildingFactory } from './modules/BuildingFactory.js';
import { CameraController } from './modules/CameraController.js';
import { AlarmManager } from './modules/AlarmManager.js';
import { UIManager } from './modules/UIManager.js';
import { getBuildingData, alarmList } from './mockData.js';

export class DigitalTwin {
    constructor() {
        this.sceneManager = null;
        this.buildingFactory = null;
        this.cameraController = null;
        this.alarmManager = null;
        this.uiManager = null;
        
        this.buildings = [];
        this.smokeParticles = [];
        
        this.init();
    }
    
    init() {
        const container = document.getElementById('scene-container');
        if (!container) {
            console.error('Scene container not found');
            return;
        }
        
        this.sceneManager = new SceneManager(container);
        this.buildingFactory = new BuildingFactory();
        this.cameraController = new CameraController(
            this.sceneManager.getCamera(),
            this.sceneManager.controls
        );
        this.uiManager = new UIManager(this);
        
        this.createSceneObjects();
        
        this.alarmManager = new AlarmManager(this.buildings);
        
        this.startAnimation();
        
        window.digitalTwin = this;
    }
    
    createSceneObjects() {
        this.sceneManager.addToScene(this.buildingFactory.createGround());
        
        this.createTrees();
        this.createBuildings();
        this.createSmoke();
    }
    
    createTrees() {
        const treePositions = [
            [-80, -70], [80, -70], [-80, 70], [80, 70],
            [-60, -50], [60, -50], [-60, 50], [60, 50],
            [-40, -30], [40, -30], [-40, 30], [40, 30]
        ];
        
        treePositions.forEach(([x, z]) => {
            this.sceneManager.addToScene(this.buildingFactory.createTree(x, z, 0.8 + Math.random() * 0.4));
        });
    }
    
    createBuildings() {
        const officeBuilding = this.buildingFactory.createBuilding('综合办公楼', {
            width: 20, depth: 15, height: 25,
            color: 0x4a90d9,
            position: { x: -60, y: 0, z: -30 }
        });
        this.buildings.push(officeBuilding);
        this.sceneManager.addToScene(officeBuilding);
        
        const rndBuilding = this.buildingFactory.createBuilding('研发实验楼', {
            width: 18, depth: 14, height: 18,
            color: 0x5cb85c,
            position: { x: -40, y: 0, z: -50 }
        });
        this.buildings.push(rndBuilding);
        this.sceneManager.addToScene(rndBuilding);
        
        const workshop1 = this.buildingFactory.createFactory('P1冲压车间', {
            width: 30, depth: 40, height: 12,
            position: { x: 0, y: 0, z: -40 }
        });
        this.buildings.push(workshop1);
        this.sceneManager.addToScene(workshop1);
        
        const workshop2 = this.buildingFactory.createFactory('P2焊接车间', {
            width: 30, depth: 40, height: 12,
            position: { x: 0, y: 0, z: 20 }
        });
        this.buildings.push(workshop2);
        this.sceneManager.addToScene(workshop2);
        
        const powerCenter = this.buildingFactory.createFactory('动力中心', {
            width: 25, depth: 20, height: 15,
            position: { x: 50, y: 0, z: -50 }
        });
        this.buildings.push(powerCenter);
        this.sceneManager.addToScene(powerCenter);
        
        const qualityCenter = this.buildingFactory.createBuilding('质检中心', {
            width: 15, depth: 12, height: 10,
            color: 0xf0ad4e,
            position: { x: 50, y: 0, z: 30 }
        });
        this.buildings.push(qualityCenter);
        this.sceneManager.addToScene(qualityCenter);
        
        const rawMaterialWarehouse = this.buildingFactory.createWarehouse('原料仓库', {
            width: 25, depth: 35,
            position: { x: -60, y: 0, z: 30 }
        });
        this.buildings.push(rawMaterialWarehouse);
        this.sceneManager.addToScene(rawMaterialWarehouse);
        
        const finishedWarehouse = this.buildingFactory.createWarehouse('成品仓库', {
            width: 30, depth: 40,
            position: { x: 30, y: 0, z: -50 }
        });
        this.buildings.push(finishedWarehouse);
        this.sceneManager.addToScene(finishedWarehouse);
        
        const sewageStation = this.buildingFactory.createBuilding('污水处理站', {
            width: 18, depth: 18, height: 8,
            color: 0x31708f,
            position: { x: -70, y: 0, z: 0 }
        });
        this.buildings.push(sewageStation);
        this.sceneManager.addToScene(sewageStation);
        
        const chemicalWarehouse = this.buildingFactory.createBuilding('危化品库', {
            width: 12, depth: 10, height: 6,
            color: 0x772953,
            position: { x: -50, y: 0, z: 50 }
        });
        this.buildings.push(chemicalWarehouse);
        this.sceneManager.addToScene(chemicalWarehouse);
    }
    
    createSmoke() {
        const smokeCount = 20;
        
        for (let i = 0; i < smokeCount; i++) {
            const geometry = new THREE.SphereGeometry(2, 16, 16);
            const material = new THREE.MeshBasicMaterial({
                color: 0x666666,
                transparent: true,
                opacity: 0.3
            });
            
            const smoke = new THREE.Mesh(geometry, material);
            smoke.position.set(
                (Math.random() - 0.5) * 150,
                Math.random() * 20 + 5,
                (Math.random() - 0.5) * 150
            );
            smoke.userData = {
                speed: Math.random() * 0.02 + 0.01,
                direction: Math.random() * Math.PI * 2
            };
            
            this.smokeParticles.push(smoke);
            this.sceneManager.addToScene(smoke);
        }
    }
    
    updateSmoke() {
        this.smokeParticles.forEach(smoke => {
            smoke.position.y += smoke.userData.speed;
            smoke.position.x += Math.sin(smoke.userData.direction) * 0.02;
            smoke.position.z += Math.cos(smoke.userData.direction) * 0.02;
            
            if (smoke.position.y > 30) {
                smoke.position.y = 5;
                smoke.position.x = (Math.random() - 0.5) * 150;
                smoke.position.z = (Math.random() - 0.5) * 150;
            }
        });
    }
    
    onBuildingClick(event) {
        const renderer = this.sceneManager.getRenderer();
        const camera = this.sceneManager.getCamera();
        const scene = this.sceneManager.getScene();
        
        const rect = renderer.domElement.getBoundingClientRect();
        const mouse = new THREE.Vector2(
            ((event.clientX - rect.left) / rect.width) * 2 - 1,
            -((event.clientY - rect.top) / rect.height) * 2 + 1
        );
        
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, camera);
        
        const meshes = [];
        this.buildings.forEach(building => {
            building.traverse(child => {
                if (child instanceof THREE.Mesh) {
                    meshes.push(child);
                }
            });
        });
        
        const intersects = raycaster.intersectObjects(meshes);
        
        if (intersects.length > 0) {
            let building = intersects[0].object;
            while (building && !building.userData.name) {
                building = building.parent;
            }
            
            if (building && building.userData.name) {
                const targetPosition = new THREE.Vector3(
                    building.position.x + 40,
                    30,
                    building.position.z + 40
                );
                
                this.cameraController.flyTo(
                    targetPosition,
                    new THREE.Vector3(building.position.x, 0, building.position.z)
                );
                
                const buildingData = getBuildingData(building.userData.name);
                this.uiManager.showBuildingPopup(buildingData);
            }
        }
    }
    
    handleAlarm(id) {
        alarmList.removeAlarm(id);
        this.uiManager.updateLeftPanel();
    }
    
    closeBuildingPopup() {
        this.uiManager.closeBuildingPopup();
    }
    
    startAnimation() {
        let leftPanelTimer = 0;
        let rightPanelTimer = 0;
        
        const animate = () => {
            requestAnimationFrame(animate);
            
            this.sceneManager.controls.update();
            this.updateSmoke();
            this.cameraController.update(16);
            this.alarmManager.updateAlarmBlink();
            
            leftPanelTimer++;
            if (leftPanelTimer >= 60) {
                this.uiManager.updateLeftPanel();
                leftPanelTimer = 0;
            }
            
            rightPanelTimer++;
            if (rightPanelTimer >= 4) {
                this.uiManager.updatePowerChart();
            }
            if (rightPanelTimer >= 60) {
                this.uiManager.updateProductionOverview();
                this.uiManager.updateEnergyRanking();
                rightPanelTimer = 0;
            }
            
            this.sceneManager.render();
        };
        
        animate();
        this.uiManager.updateLeftPanel();
        this.uiManager.updateRightPanel();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        new DigitalTwin();
    }, 100);
});
