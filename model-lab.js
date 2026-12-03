import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const $ = (id) => document.getElementById(id);
const viewport = $('modelViewerViewport');
if (viewport) {
  const loading=$('modelViewerLoading'), status=$('modelViewerStatus'), title=$('modelViewerTitle');
  const modelSelect=$('modelSelect'), animationSelect=$('animationSelect'), playButton=$('animationPlayBtn');
  const resetButton=$('modelResetCameraBtn'), facts=$('modelFacts'), animationName=$('animationNameLabel'), animationHelp=$('animationHelp');
  const assets={
    base:{name:'Base Character',role:'Protagonista · personaje armado',url:'/assets/models/base-animations.glb',meshes:48,size:'227 KB',help:'Rig humanoide con movimiento armado y ataques cuerpo a cuerpo.'},
    skeleton:{name:'Skeleton Archer',role:'Enemigo · arquero esqueleto',url:'/assets/models/skeleton-animations.glb',meshes:19,size:'202 KB',help:'Rig de esqueleto con arco, cuerda y flecha integrados en el modelo.'}
  };
  let renderer,scene,camera,controls,mixer=null,activeAction=null,activeRoot=null,activeClips=[],isPlaying=true,lastTime=0,observer;
  const cache=new Map();
  function setStatus(message){status.textContent=message;}
  function setup(){
    scene=new THREE.Scene();scene.background=new THREE.Color('#13231d');scene.fog=new THREE.Fog('#13231d',12,30);
    camera=new THREE.PerspectiveCamera(34,1,0.1,100);camera.position.set(3.4,2.6,5.8);
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.domElement.setAttribute('aria-label','Visor 3D de Isle Survivors');viewport.prepend(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xd7f4df,0x263c31,2));
    const key=new THREE.DirectionalLight(0xfff1d8,3.1);key.position.set(4,8,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);
    const rim=new THREE.DirectionalLight(0x75c9dc,2.1);rim.position.set(-5,4,-4);scene.add(rim);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(5.5,80),new THREE.MeshStandardMaterial({color:0x304d3a,roughness:.94}));
    floor.rotation.x=-Math.PI/2;floor.position.y=-.035;floor.receiveShadow=true;scene.add(floor);
    const ring=new THREE.Mesh(new THREE.RingGeometry(3.75,3.79,80),new THREE.MeshBasicMaterial({color:0x6ea987,transparent:true,opacity:.55,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2;ring.position.y=-.025;scene.add(ring);
    const grid=new THREE.GridHelper(12,24,0x587b63,0x365344);grid.position.y=-.02;grid.material.transparent=true;grid.material.opacity=.19;scene.add(grid);
    controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.06;
    controls.minDistance=1.8;controls.maxDistance=15;controls.maxPolarAngle=Math.PI*.49;controls.target.set(0,.9,0);
  }
  function frameModel(root){
    const bounds=new THREE.Box3().setFromObject(root),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
    root.position.x-=center.x;root.position.z-=center.z;root.position.y-=bounds.min.y;
    const box=new THREE.Box3().setFromObject(root),dim=box.getSize(new THREE.Vector3()),mid=box.getCenter(new THREE.Vector3());
    const max=Math.max(dim.x,dim.y,dim.z,.1),distance=max*2.55;
    camera.position.set(distance*.63,max*.9,distance);camera.near=Math.max(.01,max/100);camera.far=max*100;camera.updateProjectionMatrix();
    controls.target.set(mid.x,dim.y*.48,mid.z);controls.minDistance=max*.9;controls.maxDistance=max*8;controls.update();
  }
  function chooseAnimation(name){
    if(!mixer||!activeClips.length)return;
    const clip=activeClips.find(c=>c.name===name)||activeClips[0];
    if(activeAction)activeAction.fadeOut(.12);
    activeAction=mixer.clipAction(clip);activeAction.reset();activeAction.setLoop(THREE.LoopRepeat,Infinity);activeAction.fadeIn(.12).play();
    isPlaying=true;playButton.textContent='Ⅱ Pausar';animationName.textContent=clip.name;
    animationHelp.textContent='Duración: '+clip.duration.toFixed(2)+' s · '+clip.tracks.length+' canales animados.';
    animationSelect.value=clip.name;
  }
  async function loadModel(key){
    const asset=assets[key];if(!asset)return;
    loading.hidden=false;loading.querySelector('strong').textContent='Cargando '+asset.name+'…';
    loading.querySelector('small').textContent='Three.js · GLTFLoader';setStatus('Descargando '+asset.name+'…');
    modelSelect.disabled=true;animationSelect.disabled=true;playButton.disabled=true;
    try{
      let gltf=cache.get(key);
      if(!gltf){gltf=await new GLTFLoader().loadAsync(asset.url);cache.set(key,gltf);}
      if(activeAction){activeAction.stop();activeAction=null;}
      if(activeRoot)scene.remove(activeRoot);
      activeRoot=gltf.scene;
      activeRoot.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
      scene.add(activeRoot);activeClips=gltf.animations||[];mixer=new THREE.AnimationMixer(activeRoot);frameModel(activeRoot);
      animationSelect.innerHTML='';
      activeClips.forEach(clip=>{const option=document.createElement('option');option.value=clip.name;option.textContent=clip.name+' · '+clip.duration.toFixed(2)+' s';animationSelect.append(option);});
      title.textContent=asset.name;
      facts.innerHTML='<div><strong>'+asset.meshes+'</strong><span>MALLAS</span></div><div><strong>'+activeClips.length+'</strong><span>ANIMACIONES</span></div><div><strong>'+asset.size+'</strong><span>ARCHIVO</span></div>';
      animationSelect.disabled=!activeClips.length;playButton.disabled=!activeClips.length;loading.hidden=true;
      setStatus(asset.role+' · '+activeClips.length+' clips listos.');
      if(activeClips.length)chooseAnimation((activeClips.find(c=>c.name==='idle')||activeClips[0]).name);
      else{animationName.textContent='Sin animaciones';animationHelp.textContent='Este GLB no contiene clips de animación.';}
    }catch(error){
      console.error('[Isle Survivors Studio · GLB]',error);loading.hidden=false;
      loading.querySelector('strong').textContent='No se pudo cargar el modelo';
      loading.querySelector('small').textContent=error.message||'Error GLTFLoader';setStatus('Error cargando '+asset.name+': '+(error.message||error));
    }finally{modelSelect.disabled=false;}
  }
  function resize(){if(!renderer||!camera)return;const w=Math.max(1,viewport.clientWidth),h=Math.max(1,viewport.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
  function animate(time){requestAnimationFrame(animate);const delta=Math.min(.05,lastTime?(time-lastTime)/1000:0);lastTime=time;if(mixer&&isPlaying)mixer.update(delta);if(controls)controls.update();if(renderer&&scene&&camera)renderer.render(scene,camera);}
  modelSelect.addEventListener('change',()=>loadModel(modelSelect.value));
  animationSelect.addEventListener('change',()=>chooseAnimation(animationSelect.value));
  playButton.addEventListener('click',()=>{isPlaying=!isPlaying;if(activeAction)activeAction.paused=!isPlaying;playButton.textContent=isPlaying?'Ⅱ Pausar':'▶ Reproducir';setStatus(isPlaying?'Animación en reproducción.':'Animación pausada.');});
  resetButton.addEventListener('click',()=>{if(activeRoot)frameModel(activeRoot);});
  setup();resize();observer=new ResizeObserver(resize);observer.observe(viewport);window.addEventListener('beforeunload',()=>{observer?.disconnect();renderer?.dispose();});
  requestAnimationFrame(animate);loadModel('base');
}
