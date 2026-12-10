import { Color, IcosahedronGeometry, Mesh, OrthographicCamera, Scene, ShaderMaterial, WebGLRenderer } from "three"

// One transparent surface for every visible copy of the result on this rail.
export function renderStudio(host: HTMLElement) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" })
  const canvas = renderer.domElement
  canvas.className = "studio-surface"
  canvas.setAttribute("aria-hidden", "true")
  host.append(canvas)
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.setClearColor(0, 0)
  renderer.autoClear = false
  const camera = new OrthographicCamera(-1.2, 1.2, 1.2, -1.2, 0.1, 10)
  camera.position.z = 3
  const scene = new Scene()
  const geometry = new IcosahedronGeometry(1, 3)
  const material = new ShaderMaterial({
    wireframe: true,
    uniforms: { sweep: { value: 0 }, ink: { value: new Color("#518aff") } },
    vertexShader: `varying float latitude;
      void main(){ latitude=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float sweep; uniform vec3 ink; varying float latitude;
      void main(){float band=1.-smoothstep(.03,.3,abs(latitude-sweep));
      gl_FragColor=vec4(mix(vec3(.31,.37,.47),ink,band),1.);
      #include <colorspace_fragment>
      }`,
  })
  const mesh = new Mesh(geometry, material)
  scene.add(mesh)
  const slots = Array.from(host.querySelectorAll<HTMLElement>("[data-orb]"))
  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    if (width && height) renderer.setSize(width, height, false)
  })
  resize.observe(canvas)
  let frame = 0
  let last = -Infinity
  function draw(now: number) {
    frame = requestAnimationFrame(draw)
    if (now - last < 32) return
    last = now
    const bounds = host.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    renderer.clear()
    mesh.rotation.set(0.22, now * 0.00025, -0.25)
    material.uniforms.sweep.value = Math.sin(now * 0.001)
    for (const slot of slots) {
      const rect = slot.getBoundingClientRect()
      if (rect.bottom <= bounds.top || rect.top >= bounds.bottom) continue
      renderer.setViewport(rect.left - bounds.left, bounds.bottom - rect.bottom, rect.width, rect.height)
      renderer.render(scene, camera)
      if (!slot.dataset.live) slot.dataset.live = "true"
    }
  }
  function stop() {
    cancelAnimationFrame(frame)
    for (const slot of slots) delete slot.dataset.live
  }
  canvas.addEventListener("webglcontextlost", stop)
  frame = requestAnimationFrame(draw)
  return () => {
    stop()
    resize.disconnect()
    canvas.removeEventListener("webglcontextlost", stop)
    material.dispose()
    geometry.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }
}
