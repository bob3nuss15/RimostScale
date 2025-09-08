// 3D Animation for RIMOST Website
// Interactive 3D building with animated expert

class Building3DAnimation {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.building = null;
        this.expert = null;
        this.animationId = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetRotationX = 0;
        this.targetRotationY = 0;
        
        this.init();
    }

    init() {
        if (!this.container) return;
        
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xf8fafc);
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 5, 10);
        
        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true 
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);
        
        // Add lights
        this.setupLights();
        
        // Create building
        this.createBuilding();
        
        // Create expert
        this.createExpert();
        
        // Add floating elements
        this.createFloatingElements();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Start animation
        this.animate();
        
        // Handle resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupLights() {
        // Ambient light для общего освещения
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);
        
        // Основное направленное освещение (солнце)
        const directionalLight = new THREE.DirectionalLight(0xfffaf0, 1.2);
        directionalLight.position.set(15, 15, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 4096;
        directionalLight.shadow.mapSize.height = 4096;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 50;
        directionalLight.shadow.camera.left = -10;
        directionalLight.shadow.camera.right = 10;
        directionalLight.shadow.camera.top = 10;
        directionalLight.shadow.camera.bottom = -10;
        this.scene.add(directionalLight);
        
        // Дополнительное освещение для фасада
        const facadeLight = new THREE.SpotLight(0x87ceeb, 0.8, 15, Math.PI / 6, 0.5);
        facadeLight.position.set(0, 5, 8);
        facadeLight.target.position.set(0, 0, 0);
        facadeLight.castShadow = true;
        this.scene.add(facadeLight);
        this.scene.add(facadeLight.target);
        
        // Теплое освещение для входа
        const entranceLight = new THREE.PointLight(0xffd700, 0.6, 8);
        entranceLight.position.set(0, -2, 3);
        this.scene.add(entranceLight);
        
        // Освещение для балкона
        const balconyLight = new THREE.PointLight(0xffffff, 0.4, 6);
        balconyLight.position.set(0, 1, 3);
        this.scene.add(balconyLight);
    }

    createBuilding() {
        // Building group
        this.building = new THREE.Group();
        
        // Main building structure - более детализированная форма
        const buildingShape = new THREE.Shape();
        buildingShape.moveTo(-3, -4);
        buildingShape.lineTo(3, -4);
        buildingShape.lineTo(3, 4);
        buildingShape.lineTo(-3, 4);
        buildingShape.lineTo(-3, -4);
        
        const extrudeSettings = {
            steps: 1,
            depth: 4,
            bevelEnabled: true,
            bevelThickness: 0.1,
            bevelSize: 0.1,
            bevelOffset: 0,
            bevelSegments: 3
        };
        
        const buildingGeometry = new THREE.ExtrudeGeometry(buildingShape, extrudeSettings);
        const buildingMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xf8fafc,
            shininess: 30,
            transparent: true,
            opacity: 0.95
        });
        const buildingMesh = new THREE.Mesh(buildingGeometry, buildingMaterial);
        buildingMesh.castShadow = true;
        buildingMesh.receiveShadow = true;
        buildingMesh.rotation.x = -Math.PI / 2;
        buildingMesh.position.y = 0;
        this.building.add(buildingMesh);
        
        // Добавляем текстуру кирпича
        this.addBrickTexture();
        
        // Создаем более реалистичные окна
        this.createModernWindows();
        
        // Создаем современную крышу
        this.createModernRoof();
        
        // Создаем входную дверь
        this.createEntrance();
        
        // Создаем балкон
        this.createBalcony();
        
        // Создаем детали фасада
        this.createFacadeDetails();
        
        // Foundation с текстурой
        const foundationGeometry = new THREE.BoxGeometry(7, 0.5, 5);
        const foundationMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x475569,
            shininess: 20
        });
        const foundation = new THREE.Mesh(foundationGeometry, foundationMaterial);
        foundation.position.y = -4.25;
        foundation.receiveShadow = true;
        this.building.add(foundation);
        
        this.scene.add(this.building);
    }

    createModernWindows() {
        // Современные окна с рамами
        const windowMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x87ceeb,
            transparent: true,
            opacity: 0.8,
            shininess: 100
        });
        
        const frameMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e293b,
            shininess: 50
        });
        
        // Создаем окна с рамами
        const windowPositions = [
            { x: -2, y: -1, z: 2.1, width: 1.2, height: 1.8 },
            { x: 0, y: -1, z: 2.1, width: 1.2, height: 1.8 },
            { x: 2, y: -1, z: 2.1, width: 1.2, height: 1.8 },
            { x: -2, y: 2, z: 2.1, width: 1.2, height: 1.8 },
            { x: 0, y: 2, z: 2.1, width: 1.2, height: 1.8 },
            { x: 2, y: 2, z: 2.1, width: 1.2, height: 1.8 }
        ];
        
        windowPositions.forEach(pos => {
            // Стекло окна
            const windowGeometry = new THREE.BoxGeometry(pos.width, pos.height, 0.05);
            const window = new THREE.Mesh(windowGeometry, windowMaterial);
            window.position.set(pos.x, pos.y, pos.z);
            window.castShadow = true;
            this.building.add(window);
            
            // Рама окна
            const frameGeometry = new THREE.BoxGeometry(pos.width + 0.1, pos.height + 0.1, 0.1);
            const frame = new THREE.Mesh(frameGeometry, frameMaterial);
            frame.position.set(pos.x, pos.y, pos.z + 0.025);
            this.building.add(frame);
            
            // Подоконник
            const sillGeometry = new THREE.BoxGeometry(pos.width + 0.2, 0.1, 0.3);
            const sill = new THREE.Mesh(sillGeometry, frameMaterial);
            sill.position.set(pos.x, pos.y - pos.height/2 - 0.05, pos.z + 0.2);
            this.building.add(sill);
        });
        
        // Боковые окна
        const sideWindows = [
            { x: 3.1, y: -1, z: -1, width: 0.1, height: 1.8 },
            { x: 3.1, y: 2, z: 1, width: 0.1, height: 1.8 }
        ];
        
        sideWindows.forEach(pos => {
            const windowGeometry = new THREE.BoxGeometry(pos.width, pos.height, 0.05);
            const window = new THREE.Mesh(windowGeometry, windowMaterial);
            window.position.set(pos.x, pos.y, pos.z);
            window.castShadow = true;
            this.building.add(window);
        });
    }

    createModernRoof() {
        // Современная скатная крыша
        const roofMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e293b,
            shininess: 40
        });
        
        // Основная крыша
        const roofGeometry = new THREE.ConeGeometry(4.2, 2.5, 4);
        const roof = new THREE.Mesh(roofGeometry, roofMaterial);
        roof.position.y = 5.25;
        roof.castShadow = true;
        this.building.add(roof);
        
        // Конек крыши
        const ridgeGeometry = new THREE.BoxGeometry(0.2, 0.2, 4.5);
        const ridge = new THREE.Mesh(ridgeGeometry, roofMaterial);
        ridge.position.set(0, 6.5, 0);
        this.building.add(ridge);
        
        // Водосточные трубы
        const gutterGeometry = new THREE.CylinderGeometry(0.1, 0.1, 1, 8);
        const gutterMaterial = new THREE.MeshPhongMaterial({ color: 0x64748b });
        
        const leftGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
        leftGutter.position.set(-2.5, 4.5, 0);
        this.building.add(leftGutter);
        
        const rightGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
        rightGutter.position.set(2.5, 4.5, 0);
        this.building.add(rightGutter);
    }

    createEntrance() {
        // Входная дверь
        const doorMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x8b4513,
            shininess: 30
        });
        
        const doorGeometry = new THREE.BoxGeometry(1.2, 2.2, 0.1);
        const door = new THREE.Mesh(doorGeometry, doorMaterial);
        door.position.set(0, -2.9, 2.1);
        this.building.add(door);
        
        // Дверная ручка
        const handleGeometry = new THREE.SphereGeometry(0.05, 8, 6);
        const handleMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xffd700,
            shininess: 100
        });
        const handle = new THREE.Mesh(handleGeometry, handleMaterial);
        handle.position.set(0.4, -2.9, 2.15);
        this.building.add(handle);
        
        // Козырек над входом
        const canopyGeometry = new THREE.BoxGeometry(2, 0.1, 1.5);
        const canopyMaterial = new THREE.MeshPhongMaterial({ color: 0x475569 });
        const canopy = new THREE.Mesh(canopyGeometry, canopyMaterial);
        canopy.position.set(0, -1.5, 2.8);
        this.building.add(canopy);
    }

    createBalcony() {
        // Балкон на втором этаже
        const balconyMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x64748b,
            shininess: 20
        });
        
        // Пол балкона
        const floorGeometry = new THREE.BoxGeometry(2.5, 0.1, 1.2);
        const floor = new THREE.Mesh(floorGeometry, balconyMaterial);
        floor.position.set(0, 0.5, 2.6);
        this.building.add(floor);
        
        // Перила балкона
        const railingGeometry = new THREE.BoxGeometry(2.5, 0.8, 0.05);
        const railing = new THREE.Mesh(railingGeometry, balconyMaterial);
        railing.position.set(0, 0.9, 2.6);
        this.building.add(railing);
        
        // Стойки перил
        for (let i = 0; i < 3; i++) {
            const postGeometry = new THREE.BoxGeometry(0.05, 0.8, 0.05);
            const post = new THREE.Mesh(postGeometry, balconyMaterial);
            post.position.set(-1 + i, 0.5, 2.6);
            this.building.add(post);
        }
    }

    createFacadeDetails() {
        // Детали фасада - карнизы, молдинги
        const detailMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x94a3b8,
            shininess: 25
        });
        
        // Карниз под крышей
        const corniceGeometry = new THREE.BoxGeometry(6.5, 0.2, 0.3);
        const cornice = new THREE.Mesh(corniceGeometry, detailMaterial);
        cornice.position.set(0, 4.9, 0);
        this.building.add(cornice);
        
        // Разделительная линия между этажами
        const dividerGeometry = new THREE.BoxGeometry(6.5, 0.1, 0.2);
        const divider = new THREE.Mesh(dividerGeometry, detailMaterial);
        divider.position.set(0, 0, 0);
        this.building.add(divider);
        
        // Угловые колонны
        const columnGeometry = new THREE.BoxGeometry(0.3, 8, 0.3);
        const columnMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x64748b,
            shininess: 30
        });
        
        const leftColumn = new THREE.Mesh(columnGeometry, columnMaterial);
        leftColumn.position.set(-3.15, 0, 0);
        this.building.add(leftColumn);
        
        const rightColumn = new THREE.Mesh(columnGeometry, columnMaterial);
        rightColumn.position.set(3.15, 0, 0);
        this.building.add(rightColumn);
    }

    addBrickTexture() {
        // Простая текстура кирпича через паттерн
        const brickPattern = new THREE.MeshPhongMaterial({ 
            color: 0xf1f5f9,
            shininess: 20
        });
        
        // Добавляем небольшие вариации в цвет для имитации кирпича
        const bricks = [];
        for (let i = 0; i < 20; i++) {
            const brickGeometry = new THREE.BoxGeometry(0.3, 0.15, 0.1);
            const brickMaterial = new THREE.MeshPhongMaterial({ 
                color: new THREE.Color().setHSL(0.1, 0.1, 0.8 + Math.random() * 0.2),
                shininess: 15
            });
            const brick = new THREE.Mesh(brickGeometry, brickMaterial);
            
            // Случайное расположение кирпичей
            brick.position.set(
                -2.5 + Math.random() * 5,
                -3.5 + Math.random() * 7,
                1.8 + Math.random() * 0.4
            );
            brick.rotation.y = Math.random() * 0.1;
            bricks.push(brick);
            this.building.add(brick);
        }
    }

    createExpert() {
        // Expert group
        this.expert = new THREE.Group();
        
        // Expert body - более детализированная форма
        const bodyGeometry = new THREE.CylinderGeometry(0.35, 0.3, 1.6, 12);
        const bodyMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e40af,
            shininess: 30
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.8;
        body.castShadow = true;
        this.expert.add(body);
        
        // Expert head - более реалистичная форма
        const headGeometry = new THREE.SphereGeometry(0.28, 12, 8);
        const headMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xfbbf24,
            shininess: 40
        });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 1.8;
        head.castShadow = true;
        this.expert.add(head);
        
        // Шляпа эксперта
        const hatGeometry = new THREE.CylinderGeometry(0.3, 0.25, 0.2, 12);
        const hatMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e293b,
            shininess: 20
        });
        const hat = new THREE.Mesh(hatGeometry, hatMaterial);
        hat.position.y = 2.05;
        hat.castShadow = true;
        this.expert.add(hat);
        
        // Expert arms - более естественные пропорции
        const armGeometry = new THREE.CylinderGeometry(0.12, 0.1, 1.1, 8);
        const armMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e40af,
            shininess: 25
        });
        
        const leftArm = new THREE.Mesh(armGeometry, armMaterial);
        leftArm.position.set(-0.45, 0.6, 0);
        leftArm.rotation.z = Math.PI / 6;
        leftArm.castShadow = true;
        this.expert.add(leftArm);
        
        const rightArm = new THREE.Mesh(armGeometry, armMaterial);
        rightArm.position.set(0.45, 0.6, 0);
        rightArm.rotation.z = -Math.PI / 6;
        rightArm.castShadow = true;
        this.expert.add(rightArm);
        
        // Руки с инструментами
        this.createExpertTools();
        
        // Expert legs - более детализированные
        const legGeometry = new THREE.CylinderGeometry(0.18, 0.15, 1.1, 8);
        const legMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e293b,
            shininess: 20
        });
        
        const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
        leftLeg.position.set(-0.25, -0.55, 0);
        leftLeg.castShadow = true;
        this.expert.add(leftLeg);
        
        const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
        rightLeg.position.set(0.25, -0.55, 0);
        rightLeg.castShadow = true;
        this.expert.add(rightLeg);
        
        // Обувь
        const shoeGeometry = new THREE.BoxGeometry(0.4, 0.15, 0.6);
        const shoeMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x0f172a,
            shininess: 10
        });
        
        const leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        leftShoe.position.set(-0.25, -1.2, 0.1);
        leftShoe.castShadow = true;
        this.expert.add(leftShoe);
        
        const rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        rightShoe.position.set(0.25, -1.2, 0.1);
        rightShoe.castShadow = true;
        this.expert.add(rightShoe);
        
        // Position expert
        this.expert.position.set(-4, -3, 0);
        this.expert.scale.set(0.8, 0.8, 0.8);
        
        this.scene.add(this.expert);
    }

    createExpertTools() {
        // Инструменты эксперта
        const toolMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x64748b,
            shininess: 60
        });
        
        // Рулетка
        const tapeGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.3, 8);
        const tape = new THREE.Mesh(tapeGeometry, toolMaterial);
        tape.position.set(-0.6, 0.6, 0);
        tape.rotation.z = Math.PI / 4;
        this.expert.add(tape);
        
        // Карандаш
        const pencilGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.4, 6);
        const pencilMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xffd700,
            shininess: 80
        });
        const pencil = new THREE.Mesh(pencilGeometry, pencilMaterial);
        pencil.position.set(0.6, 0.6, 0);
        pencil.rotation.z = -Math.PI / 6;
        this.expert.add(pencil);
        
        // Планшет
        const tabletGeometry = new THREE.BoxGeometry(0.3, 0.4, 0.05);
        const tabletMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1e293b,
            shininess: 90
        });
        const tablet = new THREE.Mesh(tabletGeometry, tabletMaterial);
        tablet.position.set(0, 0.3, 0.3);
        this.expert.add(tablet);
    }

    createFloatingElements() {
        // Floating service icons с более сложной анимацией
        const services = [
            { name: 'Строительная экспертиза', color: 0x2563eb, position: [8, 3, 0] },
            { name: 'Экспертиза после залива', color: 0xdc2626, position: [-8, 2, 0] },
            { name: 'Оценка недвижимости', color: 0x059669, position: [0, 6, 8] }
        ];
        
        services.forEach((service, index) => {
            // Создаем более сложную форму иконки
            let iconGeometry;
            let iconMaterial;
            
            if (index === 0) { // Строительная экспертиза - дом
                iconGeometry = new THREE.BoxGeometry(0.4, 0.3, 0.4);
                iconMaterial = new THREE.MeshPhongMaterial({ 
                    color: service.color,
                    shininess: 50,
                    transparent: true,
                    opacity: 0.9
                });
            } else if (index === 1) { // Экспертиза после залива - капля
                iconGeometry = new THREE.SphereGeometry(0.25, 8, 6);
                iconMaterial = new THREE.MeshPhongMaterial({ 
                    color: service.color,
                    shininess: 80,
                    transparent: true,
                    opacity: 0.9
                });
            } else { // Оценка недвижимости - монета
                iconGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8);
                iconMaterial = new THREE.MeshPhongMaterial({ 
                    color: service.color,
                    shininess: 100,
                    transparent: true,
                    opacity: 0.9
                });
            }
            
            const icon = new THREE.Mesh(iconGeometry, iconMaterial);
            icon.position.set(...service.position);
            icon.userData = { 
                originalY: service.position[1],
                originalX: service.position[0],
                amplitude: 0.4 + index * 0.1,
                speed: 0.015 + index * 0.008,
                phase: index * Math.PI / 3
            };
            
            // Добавляем свечение
            const glowGeometry = new THREE.SphereGeometry(0.5, 8, 6);
            const glowMaterial = new THREE.MeshBasicMaterial({ 
                color: service.color,
                transparent: true,
                opacity: 0.2
            });
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            glow.position.copy(icon.position);
            glow.userData = { ...icon.userData };
            
            this.scene.add(icon);
            this.scene.add(glow);
        });
    }

    setupEventListeners() {
        // Mouse movement for camera rotation
        document.addEventListener('mousemove', (event) => {
            this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
            
            this.targetRotationY = this.mouseX * 0.5;
            this.targetRotationX = this.mouseY * 0.3;
        });
        
        // Touch events for mobile
        document.addEventListener('touchmove', (event) => {
            event.preventDefault();
            const touch = event.touches[0];
            this.mouseX = (touch.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(touch.clientY / window.innerHeight) * 2 + 1;
            
            this.targetRotationY = this.mouseX * 0.5;
            this.targetRotationX = this.mouseY * 0.3;
        });
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        const time = Date.now() * 0.001;
        
        // Плавное вращение здания на основе позиции мыши
        if (this.building) {
            this.building.rotation.y += (this.targetRotationY - this.building.rotation.y) * 0.03;
            this.building.rotation.x += (this.targetRotationX - this.building.rotation.x) * 0.02;
            
            // Добавляем легкое покачивание
            this.building.position.y = Math.sin(time * 0.5) * 0.02;
        }
        
        // Анимация эксперта - более естественные движения
        if (this.expert) {
            // Плавное движение вверх-вниз
            this.expert.position.y = -3 + Math.sin(time * 1.5) * 0.08;
            
            // Легкое покачивание головой
            this.expert.rotation.y = Math.sin(time * 0.8) * 0.05;
            
            // Движение рук
            this.expert.children.forEach((child, index) => {
                if (child.geometry.type === 'CylinderGeometry' && index > 1) { // Руки
                    child.rotation.z = Math.PI / 4 + Math.sin(time * 2 + index) * 0.1;
                }
            });
        }
        
        // Анимация плавающих элементов с более сложными траекториями
        this.scene.children.forEach(child => {
            if (child.userData && child.userData.originalY !== undefined) {
                const amplitude = child.userData.amplitude;
                const speed = child.userData.speed;
                const phase = child.userData.phase || 0;
                
                child.position.y = child.userData.originalY + Math.sin(time * speed + phase) * amplitude;
                child.position.x = child.userData.originalX + Math.cos(time * speed * 0.7 + phase) * amplitude * 0.3;
                child.rotation.y += 0.008;
                child.rotation.z = Math.sin(time * speed * 0.5 + phase) * 0.1;
            }
        });
        
        // Анимация освещения для создания атмосферы
        this.scene.children.forEach(child => {
            if (child.type === 'PointLight' || child.type === 'SpotLight') {
                child.intensity = 0.6 + Math.sin(time * 0.3) * 0.2;
            }
        });
        
        // Render scene
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        if (this.camera && this.renderer && this.container) {
            this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        }
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer && this.container) {
            this.container.removeChild(this.renderer.domElement);
        }
        // Clean up Three.js resources
        this.scene.traverse((object) => {
            if (object.geometry) {
                object.geometry.dispose();
            }
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
}

// Initialize 3D animation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if Three.js is loaded
    if (typeof THREE !== 'undefined') {
        const animation = new Building3DAnimation('hero-3d-container');
    } else {
        console.warn('Three.js not loaded. Loading from CDN...');
        // Load Three.js from CDN if not available
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
        script.onload = function() {
            const animation = new Building3DAnimation('hero-3d-container');
        };
        document.head.appendChild(script);
    }
}); 