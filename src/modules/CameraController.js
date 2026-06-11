import * as THREE from 'three';

export class CameraController {
    constructor(camera, controls) {
        this.camera = camera;
        this.controls = controls;
        this.isRoaming = false;
        this.isFlying = false;
        this.currentRoamPoint = 0;
        
        this.roamPoints = [
            new THREE.Vector3(80, 60, 80),
            new THREE.Vector3(-60, 50, 60),
            new THREE.Vector3(-70, 55, -50),
            new THREE.Vector3(50, 50, -70),
            new THREE.Vector3(70, 60, 30)
        ];
        
        this.targetPosition = null;
        this.startPosition = null;
        this.flyProgress = 0;
        this.flyDuration = 1500;
        this.flyStart = 0;
    }
    
    toggleRoam() {
        this.isRoaming = !this.isRoaming;
        
        if (this.isRoaming) {
            this.currentRoamPoint = 0;
            this.targetPosition = this.roamPoints[this.currentRoamPoint].clone();
        }
        
        return this.isRoaming;
    }
    
    flyTo(targetPosition, targetLookAt = new THREE.Vector3(0, 0, 0)) {
        this.isFlying = true;
        this.isRoaming = false;
        
        this.startPosition = this.camera.position.clone();
        this.targetPosition = targetPosition.clone();
        this.targetLookAt = targetLookAt.clone();
        
        this.flyProgress = 0;
        this.flyStart = Date.now();
    }
    
    update(deltaTime) {
        if (this.isFlying) {
            this.updateFly();
        } else if (this.isRoaming) {
            this.updateRoam(deltaTime);
        }
    }
    
    updateFly() {
        const elapsed = Date.now() - this.flyStart;
        this.flyProgress = Math.min(elapsed / this.flyDuration, 1);
        
        const eased = this.easeInOutCubic(this.flyProgress);
        
        this.camera.position.lerpVectors(
            this.startPosition,
            this.targetPosition,
            eased
        );
        
        this.controls.target.lerp(this.targetLookAt, eased);
        
        if (this.flyProgress >= 1) {
            this.isFlying = false;
        }
    }
    
    updateRoam(deltaTime) {
        if (!this.targetPosition) {
            this.targetPosition = this.roamPoints[this.currentRoamPoint].clone();
        }
        
        const distance = this.camera.position.distanceTo(this.targetPosition);
        
        if (distance < 1) {
            this.currentRoamPoint = (this.currentRoamPoint + 1) % this.roamPoints.length;
            this.targetPosition = this.roamPoints[this.currentRoamPoint].clone();
        } else {
            this.camera.position.lerp(this.targetPosition, deltaTime * 0.002);
            this.controls.target.lerp(new THREE.Vector3(0, 0, 0), deltaTime * 0.001);
        }
    }
    
    easeInOutCubic(t) {
        return t < 0.5 
            ? 4 * t * t * t 
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    
    isMoving() {
        return this.isRoaming || this.isFlying;
    }
}
