import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class SceneManager {
    constructor(container) {
        this.container = container;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        
        this.ambientLight = null;
        this.directionalLight = null;
        this.fillLight = null;
        this.backLight = null;
        
        this.isNightMode = false;
        
        this.init();
    }
    
    init() {
        this.setupScene();
        this.setupCamera();
        
        if (!this.camera) {
            console.error('Camera initialization failed, cannot continue');
            return;
        }
        
        this.setupRenderer();
        this.setupControls();
        this.setupLighting();
    }
    
    setupScene() {
        this.scene = new THREE.Scene();
        this.updateSkyBackground(false);
        this.scene.fog = new THREE.FogExp2(0x050510, 0.0005);
    }
    
    updateSkyBackground(isNight) {
        const canvas = document.createElement('canvas');
        const size = 512;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        const gradient = ctx.createRadialGradient(
            size/2, size/2, 0,
            size/2, size/2, size*0.7
        );
        
        if (isNight) {
            gradient.addColorStop(0, '#0a0a1aff');
            gradient.addColorStop(0.5, '#0d1526ff');
            gradient.addColorStop(1, '#000000ff');
        } else {
            gradient.addColorStop(0, '#87ceebff');
            gradient.addColorStop(0.5, '#e0f0ffff');
            gradient.addColorStop(1, '#b0d0e8ff');
        }

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);

        const texture = new THREE.CanvasTexture(canvas);
        this.scene.background = texture;
        
        if (this.scene.fog) {
            this.scene.fog.color.setHex(isNight ? 0x050510 : 0x87ceeb);
        }
    }
    
    setupCamera() {
        const { clientWidth, clientHeight } = this.container;
        
        if (clientWidth === 0 || clientHeight === 0) {
            console.error('Container has zero size!');
            return;
        }
        
        this.camera = new THREE.PerspectiveCamera(
            60,
            clientWidth / clientHeight,
            0.1,
            500
        );
        this.camera.position.set(80, 80, 80);
        this.camera.lookAt(0, 0, 0);
    }
    
    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.setClearColor(0x000000, 0);
        
        this.container.appendChild(this.renderer.domElement);
        
        window.addEventListener('resize', () => this.onWindowResize());
    }
    
    setupControls() {
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.maxPolarAngle = Math.PI / 2.2;
        this.controls.minDistance = 20;
        this.controls.maxDistance = 150;
    }
    
    setupLighting() {
        this.ambientLight = new THREE.AmbientLight(0x404070, 5);
        this.scene.add(this.ambientLight);

        this.directionalLight = new THREE.DirectionalLight(0xffffff, 4.0);
        this.directionalLight.position.set(50, 100, 50);
        this.directionalLight.castShadow = true;
        this.directionalLight.shadow.mapSize.width = 2048;
        this.directionalLight.shadow.mapSize.height = 2048;
        this.directionalLight.shadow.camera.near = 0.5;
        this.directionalLight.shadow.camera.far = 300;
        this.directionalLight.shadow.camera.left = -100;
        this.directionalLight.shadow.camera.right = 100;
        this.directionalLight.shadow.camera.top = 100;
        this.directionalLight.shadow.camera.bottom = -100;
        this.scene.add(this.directionalLight);

        this.fillLight = new THREE.DirectionalLight(0xffffff, 1);
        this.fillLight.position.set(-40, 50, -40);
        this.scene.add(this.fillLight);

        this.backLight = new THREE.DirectionalLight(0x88ccff, 0.4);
        this.backLight.position.set(0, 30, -60);
        this.scene.add(this.backLight);
    }
    
    toggleDayNight() {
        this.isNightMode = !this.isNightMode;
        
        this.updateSkyBackground(this.isNightMode);
        
        if (this.isNightMode) {
            this.ambientLight.color.setHex(0x1a1a3a);
            this.ambientLight.intensity = 2;
            
            this.directionalLight.color.setHex(0x4466aa);
            this.directionalLight.intensity = 1.5;
            
            this.fillLight.color.setHex(0x224466);
            this.fillLight.intensity = 0.3;
            
            this.backLight.color.setHex(0x1a3355);
            this.backLight.intensity = 0.2;
        } else {
            this.ambientLight.color.setHex(0x404070);
            this.ambientLight.intensity = 5;
            
            this.directionalLight.color.setHex(0xffffff);
            this.directionalLight.intensity = 4.0;
            
            this.fillLight.color.setHex(0xffffff);
            this.fillLight.intensity = 1;
            
            this.backLight.color.setHex(0x88ccff);
            this.backLight.intensity = 0.4;
        }
        
        return this.isNightMode;
    }
    
    onWindowResize() {
        const { clientWidth, clientHeight } = this.container;
        
        this.camera.aspect = clientWidth / clientHeight;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(clientWidth, clientHeight);
    }
    
    render() {
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
    
    addToScene(object) {
        this.scene.add(object);
    }
    
    getCamera() {
        return this.camera;
    }
    
    getRenderer() {
        return this.renderer;
    }
    
    getScene() {
        return this.scene;
    }
}
