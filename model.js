const container1 = document.getElementById('virtual-store-container1');
const scene1 = new THREE.Scene();
const camera1 = new THREE.PerspectiveCamera(75, container1.clientWidth / container1.clientHeight, 0.1, 1000);
const renderer1 = new THREE.WebGLRenderer({ antialias: true });
renderer1.setSize(container1.clientWidth, container1.clientHeight);
renderer1.setClearColor(0xffffff, 1); // This sets the background to white
container1.appendChild(renderer1.domElement);

// Add lighting to the scene
const light1 = new THREE.AmbientLight(0xffffff,1); // Soft white light
scene1.add(light1);

const directionalLight1 = new THREE.DirectionalLight(0x00ff00, 0.5);
directionalLight1.position.set(1, 1, 1);
scene1.add(directionalLight1);
 

const directionalLight2B1 = new THREE.DirectionalLight(0xffffff, 0.5); // Add a second directional light
directionalLight2B1.position.set(-1, -1, 1); // Position it opposite to the first light
scene1.add(directionalLight2B1);

// Adding a point light for more focused lighting
const pointLight1 = new THREE.PointLight(0xffffff, 0.5); // Point light with lower intensity
pointLight1.position.set(2, 2, 2); // Position it close to the model
scene1.add(pointLight1);


// Load the 3D model
const loader1 = new THREE.GLTFLoader();
loader1.load('/images/ajayiphone.glb', function(gltf) { // Replace 'airpods_max_clone.glb' with your actual model file name
    const ajayiphone= gltf.scene;
    ajayiphone.scale.set(2,2.3,2.3);  // Adjust the scale if necessary
    scene1.add(ajayiphone);

    animate();
}, undefined, function(error) {
    console.error('An error occurred while loading the 3D model:', error);
});

camera1.position.set(4, 0.1, 4); // Position the camera
camera1.lookAt(scene1.position); // Make sure the camera is looking at the scene

const controls1 = new THREE.OrbitControls(camera1, renderer1.domElement);
controls1.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
controls1.dampingFactor = 0.25;
controls1.enableZoom = true;

// Animation loop
const animate1 = function () {
    requestAnimationFrame(animate1);
    renderer1.render(scene1, camera1);
};

animate1();

window.addEventListener('resize', () => {
    const width = container1.clientWidth;
    const height = container1.clientHeight;

    renderer1.setSize(container1.clientWidth, container1.clientHeight);
    camera1.aspect = width / height;
    camera1.updateProjectionMatrix();
});


const container = document.getElementById('virtual-store-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setClearColor(0xffffff, 1); // This sets the background to white
container.appendChild(renderer.domElement);

// Add lighting to the scene
const light = new THREE.AmbientLight(0x404040); // Soft white light
scene.add(light);

const directionalLight = new THREE.DirectionalLight(0x00ff00, 0.5);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);



// Load the 3D model
const loader = new THREE.GLTFLoader();
loader.load('/images/apple_vision_pro2.glb', function(gltf) { // Replace 'airpods_max_clone.glb' with your actual model file name
    const apple_vision_pro2 = gltf.scene;
    apple_vision_pro2.scale.set(33,33,33);  // Adjust the scale if necessary
    scene.add(apple_vision_pro2);

    animate();
}, undefined, function(error) {
    console.error('An error occurred while loading the 3D model:', error);
});

camera.position.set(2, 4, 5); // Position the camera
camera.lookAt(scene.position); // Make sure the camera is looking at the scene

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
controls.dampingFactor = 0.25;
controls.enableZoom = true;

// Animation loop
const animate = function () {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
};

animate();

window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    renderer.setSize(container.clientWidth, container.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
});
// });






const container2= document.getElementById('virtual-store-container2');
const scene2 = new THREE.Scene();
const camera2 = new THREE.PerspectiveCamera(75, container2.clientWidth / container2.clientHeight, 0.1, 1000);
const  renderer2 = new THREE.WebGLRenderer({ antialias: true });    
renderer2.setSize(container2.clientWidth, container2.clientHeight);   
renderer2.setClearColor(0xffffff, 1); // This sets the background to white
container2.appendChild(renderer2.domElement);

// Add lighting to the scene
const light2 = new THREE.AmbientLight(0xffffff,15); // Soft white light
scene2.add(light2);

const directionalLight2= new THREE.DirectionalLight(0x00ff00, 0.5);
directionalLight2.position.set(1, 1, 1);
scene2.add(directionalLight2);

// Adding another directional light
const directionalLight2B = new THREE.DirectionalLight(0xffffff, 0.5); // Add a second directional light
directionalLight2B.position.set(-1, -1, 1); // Position it opposite to the first light
scene2.add(directionalLight2B);

// Adding a point light for more focused lighting
const pointLight = new THREE.PointLight(0xffffff, 0.5); // Point light with lower intensity
pointLight.position.set(2, 2, 2); // Position it close to the model
scene2.add(pointLight);


// Load the 3D model
const loader2 = new THREE.GLTFLoader();
loader2.load('/images/apple_watch.glb', function(gltf) { // Replace 'airpods_max_clone.glb' with your actual model file name
    const apple_watch= gltf.scene;
    apple_watch.scale.set(70,70,70);  // Adjust the scale if necessary
    scene2.add(apple_watch);

    animate2();
}, undefined, function(error) {
    console.error('An error occurred while loading the 3D model:', error);
});

camera2.position.set(1, 1, 5); // Position the camera
camera2.lookAt(scene2.position); // Make sure the camera is looking at the scene

const controls2 = new THREE.OrbitControls(camera2, renderer2.domElement);
controls2.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
controls2.dampingFactor = 0.25;
controls2.enableZoom = true;

// Animation loop
const animate2= function () {
    requestAnimationFrame(animate2);
    renderer2.render(scene2, camera2);
};

animate2();

window.addEventListener('resize', () => {
    const width = container2.clientWidth;
    const height = container2.clientHeight;

    renderer2.setSize(container2.clientWidth, container2.clientHeight);
    camera2.aspect = width / height;
    camera2.updateProjectionMatrix();
});




const container3 = document.getElementById('virtual-store-container3');
const scene3 = new THREE.Scene();
const camera3 = new THREE.PerspectiveCamera(75, container3.clientWidth / container3.clientHeight, 0.1, 1000);
const renderer3 = new THREE.WebGLRenderer({ antialias: true });    
renderer3.setSize(container3.clientWidth, container3.clientHeight);   
renderer3.setClearColor(0xffffff, 1); // This sets the background to white
container3.appendChild(renderer3.domElement);

// Add lighting to the scene
const light3 = new THREE.AmbientLight(0xffffff, 15); // Soft white light
scene3.add(light3);

const directionalLight3 = new THREE.DirectionalLight(0x00ff00, 0.5);
directionalLight3.position.set(1, 1, 1);
scene3.add(directionalLight3);

// Adding another directional light
const directionalLight3B = new THREE.DirectionalLight(0xffffff, 0.5); // Add a second directional light
directionalLight3B.position.set(-1, -1, 1); // Position it opposite to the first light
scene3.add(directionalLight3B);

// Adding a point light for more focused lighting
const pointLight3 = new THREE.PointLight(0xffffff, 0.5); // Point light with lower intensity
pointLight3.position.set(2, 2, 2); // Position it close to the model
scene3.add(pointLight3);

// Load the 3D model
const loader3 = new THREE.GLTFLoader();
loader3.load('/images/airpods_max_clone.glb', function(gltf) { // Replace 'airpods_max_clone.glb' with your actual model file name
    const airpods_max_clone = gltf.scene;
    airpods_max_clone.scale.set(5, 5, 5);  // Adjust the scale if necessary
    scene3.add(airpods_max_clone);

    animate3();
}, undefined, function(error) {
    console.error('An error occurred while loading the 3D model:', error);
});

camera3.position.set(18, 6, 5); // Position the camera
camera3.lookAt(scene3.position); // Make sure the camera is looking at the scene

const controls3 = new THREE.OrbitControls(camera3, renderer3.domElement);
controls3.enableDamping = true; // an animation loop is required when either damping or auto-rotation are enabled
controls3.dampingFactor = 0.25;
controls3.enableZoom = true;

// Animation loop
const animate3 = function () {
    requestAnimationFrame(animate3);
    renderer3.render(scene3, camera3);
};

animate3();

window.addEventListener('resize', () => {
    const width = container3.clientWidth;
    const height = container3.clientHeight;

    renderer3.setSize(container3.clientWidth, container3.clientHeight);
    camera3.aspect = width / height;
    camera3.updateProjectionMatrix();
});









