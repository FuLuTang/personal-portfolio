/* Subtle Three.js enhancements for the home page:
   - Magnetic dot-grid background (matches the 22px lab-notebook paper dots)
   - Live 3D VR headset wireframe for the XR / Games / Embodied AI focus card

   Lazy-loads Three.js from jsDelivr, follows light/dark theme tokens and card
   aria-pressed inversion, respects prefers-reduced-motion, and degrades cleanly
   to the static CSS dots and original SVG when WebGL or the CDN is unavailable. */

const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function readPalette(THREE) {
    const cs = getComputedStyle(document.documentElement);
    const dark = document.documentElement.dataset.theme === 'dark';
    const pick = (name, fallback) => new THREE.Color((cs.getPropertyValue(name) || '').trim() || fallback);
    return {
        dark,
        surface: pick('--surface', dark ? '#161920' : '#FBFAF6'),
        dots: pick('--dots', dark ? '#26292F' : '#D3CEC0'),
        ink: pick('--ink', dark ? '#ECEEF2' : '#121417'),
        ink2: pick('--ink-2', dark ? '#A6ABB5' : '#4E535B'),
        line: pick('--line-2', dark ? '#343943' : '#C9C3B4'),
        accent: pick('--accent', dark ? '#6B82FF' : '#2B44E0'),
    };
}

function webglOk() {
    try {
        const c = document.createElement('canvas');
        return !!(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
        return false;
    }
}

/* ==========================================================================
   Magnetic dot-grid background (22px spacing, matches css/site.css)
   ========================================================================== */
function initBackground3D(THREE) {
    const canvas = document.createElement('canvas');
    canvas.className = 'bg3d';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, window.innerWidth, 0, window.innerHeight, -10, 10);
    camera.position.z = 1;

    const spacing = 22;
    const mouse = new THREE.Vector2(-9999, -9999);
    const smoothMouse = new THREE.Vector2(-9999, -9999);
    const pal = readPalette(THREE);

    const material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
            uScroll: { value: 0 },
            uMouse: { value: smoothMouse },
            uDotColor: { value: pal.dots.clone() },
            uAccent: { value: pal.accent.clone() },
            uDpr: { value: Math.min(window.devicePixelRatio || 1, 2) },
            uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        },
        vertexShader: `
            uniform float uScroll;
            uniform vec2 uMouse;
            uniform float uDpr;
            uniform vec2 uResolution;
            varying float vMix;

            void main() {
                vec2 p = position.xy;
                float scrollShift = mod(uScroll * 0.14, 22.0);
                p.y -= scrollShift;
                if (p.y < -12.0) p.y += ceil(uResolution.y / 22.0 + 2.0) * 22.0;

                vec2 d = p - uMouse;
                float dist = length(d);
                float inf = smoothstep(155.0, 0.0, dist);
                vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
                p += dir * inf * inf * 9.5;

                vMix = clamp(inf * 0.85, 0.0, 1.0);
                gl_PointSize = (2.3 + inf * 2.5) * uDpr;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 uDotColor;
            uniform vec3 uAccent;
            varying float vMix;

            void main() {
                float d = length(gl_PointCoord - vec2(0.5));
                float circle = 1.0 - smoothstep(0.32, 0.5, d);
                if (circle < 0.01) discard;
                gl_FragColor = vec4(mix(uDotColor, uAccent, vMix), circle * 0.92);
            }
        `,
    });

    let points = null;
    const rebuildGrid = () => {
        if (points) {
            points.geometry.dispose();
            scene.remove(points);
        }
        const w = window.innerWidth;
        const h = window.innerHeight;
        const step = w < 640 ? 28 : spacing;
        const cols = Math.ceil(w / step) + 2;
        const rows = Math.ceil(h / step) + 2;
        const pos = new Float32Array(cols * rows * 3);
        let p = 0;
        for (let r = 0; r < rows; r += 1) {
            for (let c = 0; c < cols; c += 1) {
                pos[p * 3] = (c - 0.5) * step;
                pos[p * 3 + 1] = (r - 0.5) * step;
                pos[p * 3 + 2] = 0;
                p += 1;
            }
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        points = new THREE.Points(geo, material);
        scene.add(points);

        camera.left = 0;
        camera.right = w;
        camera.top = 0;
        camera.bottom = h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
    };

    rebuildGrid();
    document.body.classList.add('has-three-bg');

    window.addEventListener('pointermove', (e) => { mouse.set(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener('pointerleave', () => { mouse.set(-9999, -9999); });

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
            rebuildGrid();
        }, 120);
    });

    const renderFrame = () => {
        requestAnimationFrame(renderFrame);
        if (document.hidden) return;
        smoothMouse.x += (mouse.x - smoothMouse.x) * 0.14;
        smoothMouse.y += (mouse.y - smoothMouse.y) * 0.14;
        material.uniforms.uScroll.value = window.scrollY || 0;
        renderer.render(scene, camera);
    };
    requestAnimationFrame(renderFrame);

    return {
        updateTheme() {
            const p = readPalette(THREE);
            material.uniforms.uDotColor.value.copy(p.dots);
            material.uniforms.uAccent.value.copy(p.accent);
        },
    };
}

/* ==========================================================================
   XR / Games / Embodied AI focus card — live 3D VR headset wireframe
   ========================================================================== */
function roundedRectShape(THREE, w, h, r) {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
}

function addWireShell(THREE, group, geo, fillColor, fillOpacity, edgeColor, edgeOpacity = 0.92, threshold = 24) {
    const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
            color: fillColor,
            transparent: fillOpacity < 1,
            opacity: fillOpacity,
            depthWrite: fillOpacity > 0.6,
        })
    );
    const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo, threshold),
        new THREE.LineBasicMaterial({ color: edgeColor, transparent: edgeOpacity < 1, opacity: edgeOpacity })
    );
    group.add(mesh, edges);
    return { mesh, edges };
}

function initXrHeadset(THREE) {
    const card = document.querySelector('.focus__card[data-focus="xr"]');
    const svg = card ? card.querySelector('.focus__art') : null;
    if (!card || !svg) return { updateTheme() {} };

    const host = document.createElement('div');
    host.className = 'focus__art focus__art--3d';
    host.setAttribute('aria-hidden', 'true');
    card.appendChild(host);
    svg.style.display = 'none';

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    let scene = null;
    let camera = null;
    let hmd = null;
    let hover = false;
    let inView = true;
    const ptr = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    const startTime = performance.now();

    const resize = () => {
        if (!camera) return;
        const size = Math.max(96, Math.round(host.clientWidth || 120));
        renderer.setSize(size, size, false);
        renderer.domElement.style.width = `${size}px`;
        renderer.domElement.style.height = `${size}px`;
        camera.aspect = 1;
        camera.updateProjectionMatrix();
    };

    const buildScene = () => {
        const pal = readPalette(THREE);
        const pressed = card.getAttribute('aria-pressed') === 'true';
        const lineCol = pressed ? new THREE.Color(pal.dark ? '#121417' : '#F3F1EA') : pal.ink;
        const fillCol = pressed ? new THREE.Color(pal.dark ? '#ECEEF2' : '#121417') : pal.surface;
        const mutedCol = pressed ? new THREE.Color(pal.dark ? '#4E535B' : '#BFC3CB') : pal.ink2;
        const gridCol = pressed ? mutedCol : pal.line;
        const accentCol = pressed ? new THREE.Color('#7C91FF') : pal.accent;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
        camera.position.set(0.85, 0.72, 5.25);
        camera.lookAt(0, -0.1, 0);

        const grid = new THREE.GridHelper(3.8, 6, gridCol, gridCol);
        grid.position.y = -1.05;
        const gMat = Array.isArray(grid.material) ? grid.material : [grid.material];
        gMat.forEach((m) => { m.transparent = true; m.opacity = pal.dark ? 0.3 : 0.42; });
        scene.add(grid);

        hmd = new THREE.Group();
        hmd.position.set(0, 0.05, 0);
        scene.add(hmd);

        const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(THREE, 2.08, 0.96, 0.32), {
            depth: 0.62,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 1,
            bevelSize: 0.05,
            bevelThickness: 0.05,
        });
        bodyGeo.center();
        addWireShell(THREE, hmd, bodyGeo, fillCol, pal.dark ? 0.85 : 0.94, lineCol, 0.92, 24);

        const glassGeo = new THREE.ExtrudeGeometry(roundedRectShape(THREE, 1.88, 0.76, 0.25), {
            depth: 0.08,
            bevelEnabled: false,
        });
        glassGeo.center();
        const glass = addWireShell(THREE, hmd, glassGeo, accentCol, pal.dark ? 0.36 : 0.22, accentCol, 0.95, 25);
        glass.mesh.position.z = 0.36;
        glass.edges.position.z = 0.36;

        const ringGeo = new THREE.TorusGeometry(0.24, 0.022, 8, 28);
        const ringMat = new THREE.MeshBasicMaterial({ color: accentCol, transparent: true, opacity: 0.85 });
        [-0.44, 0.44].forEach((lx) => {
            const lens = new THREE.Mesh(ringGeo, ringMat);
            lens.position.set(lx, 0, 0.41);
            hmd.add(lens);
        });

        const strapCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-1.08, 0.04, 0.02),
            new THREE.Vector3(-1.14, 0.04, -0.78),
            new THREE.Vector3(-0.62, 0.02, -1.45),
            new THREE.Vector3(0, 0.0, -1.58),
            new THREE.Vector3(0.62, 0.02, -1.45),
            new THREE.Vector3(1.14, 0.04, -0.78),
            new THREE.Vector3(1.08, 0.04, 0.02),
        ]);
        hmd.add(new THREE.Mesh(
            new THREE.TubeGeometry(strapCurve, 32, 0.045, 8, false),
            new THREE.MeshBasicMaterial({ color: lineCol, transparent: true, opacity: 0.72 })
        ));

        const topCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0.52, 0.08),
            new THREE.Vector3(0, 0.74, -0.58),
            new THREE.Vector3(0, 0.52, -1.25),
            new THREE.Vector3(0, 0.02, -1.56),
        ]);
        hmd.add(new THREE.Mesh(
            new THREE.TubeGeometry(topCurve, 20, 0.032, 6, false),
            new THREE.MeshBasicMaterial({ color: mutedCol, transparent: true, opacity: 0.65 })
        ));

        [-1.08, 1.08].forEach((sx) => {
            const arm = new THREE.LineSegments(
                new THREE.EdgesGeometry(new THREE.BoxGeometry(0.1, 0.24, 0.34)),
                new THREE.LineBasicMaterial({ color: lineCol })
            );
            arm.position.set(sx, 0.04, -0.02);
            hmd.add(arm);
        });

        resize();
    };

    buildScene();

    card.addEventListener('pointerenter', () => { hover = true; });
    card.addEventListener('pointerleave', () => { hover = false; ptr.x = 0; ptr.y = 0; });
    card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        ptr.y = ((e.clientY - r.top) / r.height) * 2 - 1;
    });

    new IntersectionObserver((entries) => {
        inView = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.05 }).observe(card);
    new ResizeObserver(() => resize()).observe(host);
    new MutationObserver(() => buildScene()).observe(card, { attributes: true, attributeFilter: ['aria-pressed'] });

    const renderFrame = () => {
        requestAnimationFrame(renderFrame);
        if (!inView || document.hidden || !scene || !hmd) return;

        const t = reducedMotion() ? 0 : (performance.now() - startTime) / 1000;
        smooth.x += ((hover ? ptr.x : 0) - smooth.x) * 0.09;
        smooth.y += ((hover ? ptr.y : 0) - smooth.y) * 0.09;

        hmd.rotation.y = Math.sin(t * 0.65) * 0.32 + smooth.x * 0.45 - 0.15;
        hmd.rotation.x = Math.sin(t * 0.45) * 0.06 + smooth.y * 0.28 + 0.06;
        hmd.position.y = 0.05 + Math.sin(t * 1.1) * 0.06;

        renderer.render(scene, camera);
    };
    requestAnimationFrame(renderFrame);

    return { updateTheme: buildScene };
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
async function init() {
    if (!webglOk()) return;
    try {
        const THREE = await import(THREE_URL);
        const bg = initBackground3D(THREE);
        const xr = initXrHeadset(THREE);
        new MutationObserver(() => {
            bg.updateTheme();
            xr.updateTheme();
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    } catch {
        /* CDN or WebGL error: keep static CSS dots and original SVG */
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
