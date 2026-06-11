import * as THREE from 'three';

export class BuildingFactory {
    constructor() {
        this.buildings = [];
    }
    
    createBuilding(name, config) {
        const { width, depth, height, color, position } = config;
        const group = new THREE.Group();
        
        const geometry = new THREE.BoxGeometry(width, height, depth);
        const material = new THREE.MeshStandardMaterial({
            color: color || 0x4a90d9,
            roughness: 0.7,
            metalness: 0.2
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.y = height / 2;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
        
        this.addWindows(group, width, height, depth);
        this.addAlarmLight(group, height);
        
        group.position.set(position.x, 0, position.z);
        group.userData = { 
            name: name, 
            type: 'building',
            hasAlarm: false 
        };
        
        this.buildings.push(group);
        return group;
    }
    
    createFactory(name, config) {
        const { width, depth, height, position } = config;
        const group = new THREE.Group();
        
        const mainGeometry = new THREE.BoxGeometry(width, height, depth);
        const mainMaterial = new THREE.MeshStandardMaterial({
            color: 0x666666,
            roughness: 0.8,
            metalness: 0.3
        });
        const mainMesh = new THREE.Mesh(mainGeometry, mainMaterial);
        mainMesh.position.y = height / 2;
        mainMesh.castShadow = true;
        mainMesh.receiveShadow = true;
        group.add(mainMesh);
        
        const roofGeometry = new THREE.BoxGeometry(width + 4, 2, depth + 4);
        const roofMaterial = new THREE.MeshStandardMaterial({
            color: 0x8B4513,
            roughness: 0.9,
            metalness: 0
        });
        const roofMesh = new THREE.Mesh(roofGeometry, roofMaterial);
        roofMesh.position.y = height + 1;
        roofMesh.castShadow = true;
        group.add(roofMesh);
        
        this.addFactoryWindows(group, width, height, depth);
        this.addAlarmLight(group, height + 2);
        
        group.position.set(position.x, 0, position.z);
        group.userData = { 
            name: name, 
            type: 'factory',
            hasAlarm: false 
        };
        
        this.buildings.push(group);
        return group;
    }
    
    createWarehouse(name, config) {
        const { width, depth, position } = config;
        const group = new THREE.Group();
        
        const height = 10;
        
        const wallGeometry = new THREE.BoxGeometry(width, height, depth);
        const wallMaterial = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            roughness: 0.6,
            metalness: 0.1
        });
        const wallMesh = new THREE.Mesh(wallGeometry, wallMaterial);
        wallMesh.position.y = height / 2;
        wallMesh.castShadow = true;
        wallMesh.receiveShadow = true;
        group.add(wallMesh);
        
        const roofShape = new THREE.Shape();
        roofShape.moveTo(-width / 2 - 2, 0);
        roofShape.lineTo(0, 6);
        roofShape.lineTo(width / 2 + 2, 0);
        roofShape.lineTo(-width / 2 - 2, 0);
        
        const extrudeSettings = {
            depth: depth + 4,
            bevelEnabled: false
        };
        
        const roofGeometry = new THREE.ExtrudeGeometry(roofShape, extrudeSettings);
        const roofMaterial = new THREE.MeshStandardMaterial({
            color: 0xff6600,
            roughness: 0.8,
            metalness: 0
        });
        const roofMesh = new THREE.Mesh(roofGeometry, roofMaterial);
        roofMesh.rotation.x = -Math.PI / 2;
        roofMesh.position.set(0, height + 3, 0);
        roofMesh.castShadow = true;
        group.add(roofMesh);
        
        this.addWarehouseDoors(group, width, height, depth);
        this.addAlarmLight(group, height + 5);
        
        group.position.set(position.x, 0, position.z);
        group.userData = { 
            name: name, 
            type: 'warehouse',
            hasAlarm: false 
        };
        
        this.buildings.push(group);
        return group;
    }
    
    addWindows(group, width, height, depth) {
        const windowRows = Math.floor(height / 3);
        const windowCols = Math.floor(Math.min(width, depth) / 4);
        
        for (let row = 1; row < windowRows; row++) {
            for (let col = 0; col < windowCols; col++) {
                const windowGeometry = new THREE.BoxGeometry(1.5, 2, 0.1);
                const windowMaterial = new THREE.MeshStandardMaterial({
                    color: 0x87ceeb,
                    roughness: 0.3,
                    metalness: 0.1,
                    transparent: true,
                    opacity: 0.8
                });
                
                const windowMesh1 = new THREE.Mesh(windowGeometry, windowMaterial);
                windowMesh1.position.set(
                    -width / 2 + 2 + col * 4,
                    row * 3,
                    depth / 2 + 0.05
                );
                group.add(windowMesh1);
                
                const windowMesh2 = new THREE.Mesh(windowGeometry, windowMaterial);
                windowMesh2.position.set(
                    -width / 2 + 2 + col * 4,
                    row * 3,
                    -depth / 2 - 0.05
                );
                group.add(windowMesh2);
            }
        }
    }
    
    addFactoryWindows(group, width, height, depth) {
        const windowSize = 2;
        const windowSpacing = 3;
        const startX = -width / 2 + windowSpacing;
        const startY = 2;
        
        for (let x = startX; x < width / 2; x += windowSpacing) {
            for (let y = startY; y < height - 2; y += windowSpacing) {
                const windowGeometry = new THREE.BoxGeometry(windowSize, windowSize, 0.1);
                const windowMaterial = new THREE.MeshStandardMaterial({
                    color: 0x87ceeb,
                    roughness: 0.3,
                    metalness: 0.1,
                    transparent: true,
                    opacity: 0.8
                });
                
                const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
                windowMesh.position.set(x, y, depth / 2 + 0.05);
                group.add(windowMesh);
            }
        }
    }
    
    addWarehouseDoors(group, width, height, depth) {
        const doorGeometry = new THREE.BoxGeometry(4, 6, 0.2);
        const doorMaterial = new THREE.MeshStandardMaterial({
            color: 0x8B4513,
            roughness: 0.8,
            metalness: 0.1
        });
        
        const doorMesh = new THREE.Mesh(doorGeometry, doorMaterial);
        doorMesh.position.set(0, 3, depth / 2 + 0.1);
        group.add(doorMesh);
    }
    
    addAlarmLight(group, height) {
        const alarmLightGeometry = new THREE.SphereGeometry(0.4, 16, 16);
        const alarmLightMaterial = new THREE.MeshBasicMaterial({ 
            color: 0x333333,
            transparent: true,
            opacity: 1
        });
        const alarmLight = new THREE.Mesh(alarmLightGeometry, alarmLightMaterial);
        alarmLight.position.set(0, height, 0);
        alarmLight.name = 'alarmLight';
        alarmLight.userData = { isActive: false, level: 'normal' };
        group.add(alarmLight);
        
        const alarmLightGlow = new THREE.Mesh(
            new THREE.SphereGeometry(0.8, 16, 16),
            new THREE.MeshBasicMaterial({ 
                color: 0xff4444,
                transparent: true,
                opacity: 0
            })
        );
        alarmLightGlow.position.set(0, height, 0);
        alarmLightGlow.name = 'alarmGlow';
        group.add(alarmLightGlow);
    }
    
    createGround() {
        const groundGroup = new THREE.Group();
        
        const groundGeometry = new THREE.PlaneGeometry(200, 200);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0x2d5a3d,
            roughness: 0.8,
            metalness: 0
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        groundGroup.add(ground);
        
        const roadGeometry = new THREE.PlaneGeometry(200, 8);
        const roadMaterial = new THREE.MeshStandardMaterial({
            color: 0x444444,
            roughness: 0.9,
            metalness: 0.1
        });
        const road = new THREE.Mesh(roadGeometry, roadMaterial);
        road.rotation.x = -Math.PI / 2;
        road.position.y = 0.01;
        groundGroup.add(road);
        
        const roadLineGeometry = new THREE.PlaneGeometry(200, 0.2);
        const roadLineMaterial = new THREE.MeshStandardMaterial({
            color: 0xffff00,
            roughness: 0.5,
            metalness: 0
        });
        const roadLine = new THREE.Mesh(roadLineGeometry, roadLineMaterial);
        roadLine.rotation.x = -Math.PI / 2;
        roadLine.position.y = 0.02;
        groundGroup.add(roadLine);
        
        return groundGroup;
    }
    
    createTree(x, z, scale = 1) {
        const group = new THREE.Group();
        
        const trunkGeom = new THREE.CylinderGeometry(0.3 * scale, 0.4 * scale, 1.5 * scale, 8);
        const trunkMat = new THREE.MeshStandardMaterial({ color: 0x654321 });
        const trunk = new THREE.Mesh(trunkGeom, trunkMat);
        trunk.position.y = 0.75 * scale;
        trunk.castShadow = true;
        group.add(trunk);

        const foliageGeom = new THREE.SphereGeometry(1.2 * scale, 8, 8);
        const foliageMat = new THREE.MeshStandardMaterial({ color: 0x226633 });
        const foliage = new THREE.Mesh(foliageGeom, foliageMat);
        foliage.position.y = 2.2 * scale;
        foliage.castShadow = true;
        group.add(foliage);

        group.position.set(x, 0, z);
        group.scale.set(scale, scale, scale);

        return group;
    }
    
    getBuildings() {
        return this.buildings;
    }
}
