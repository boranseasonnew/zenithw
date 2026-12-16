// Beat times relative to the 2.10s cut of the original clip.
const hits = [0.14, 0.35, 0.54, 1.11, 1.32, 1.51];
let cancel;

export function stopDribble() {
  cancel?.();
}

export function tryDribble(value) {
  if (!/^huss\s+huss\s+huss$/i.test(value.trim())) {
    stopDribble();
    return false;
  }
  if (cancel) return true;

  const field = document.querySelector('.url-form');
  const reduced = document.documentElement.classList.contains('zw-reduce-motion') || window.matchMedia('(prefers-reduced-motion: reduce) and (not (pointer: fine))').matches;
  const stage = document.createElement('div');
  stage.setAttribute('aria-hidden', 'true');
  stage.style.cssText = 'position:fixed;pointer-events:none;z-index:9999;direction:ltr;isolation:isolate';
  stage.innerHTML = `
    <div style="position:absolute;inset:-15% -35% -5%;background:radial-gradient(ellipse,#101630 20%,transparent 70%)"></div>
    <video playsinline style="position:absolute;inset:0;width:100%;height:100%;border-radius:50%;box-sizing:border-box;border:3px solid #eee6ff;box-shadow:0 5px 0 #211948,0 8px 22px #12122e80;background:#27214c"></video>
    <strong style="position:absolute;top:0;left:50%;font:italic 1000 32px/1 Arial,sans-serif;letter-spacing:-2px;color:#ffda51;-webkit-text-stroke:5px #1a1438;paint-order:stroke fill;text-shadow:0 4px #1a1438;transform:translateX(-50%) rotate(-8deg)">HUSS!</strong>
    <svg viewBox="0 0 40 40" width="38" height="38" style="position:absolute;bottom:0;left:-19px;transform-origin:50% 100%;filter:drop-shadow(0 3px 2px #10112866)">
      <g stroke="#291830" stroke-width="2.4" fill="none">
        <circle cx="20" cy="20" r="18" fill="#ff822c"/>
        <path d="M4 27Q26 38 36 13A17.5 17.5 0 0 1 4 27" fill="#cf401d" stroke="none"/>
        <path d="M2 20H38M20 2V38M8 7Q21 20 8 33M32 7Q19 20 32 33"/>
        <path d="M12 8L16 6" stroke="#ffe493" stroke-linecap="round"/>
      </g>
    </svg>`;
  const video = stage.querySelector('video');
  const word = stage.querySelector('strong');
  const ball = stage.querySelector('svg');
  const rect = field.getBoundingClientRect();
  const size = Math.min(184, innerWidth * 0.40, Math.max(96, rect.top - 32));
  const reach = Math.min(rect.width / 2 - 22, size * 0.98);
  stage.style.width = stage.style.height = size + 'px';
  stage.style.left = rect.left + (rect.width - size) / 2 + 'px';
  stage.style.top = Math.max(12, rect.top - size - 10) + 'px';
  document.body.append(stage);
  const intro = document.querySelector('.home-intro')?.animate([{opacity: 0}], {duration: reduced ? 0 : 90, fill: 'forwards'});

  let frame, shake, next = 0;
  function stop() {
    if (cancel !== stop) return;
    cancel = undefined;
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    shake?.cancel();
    document.removeEventListener('keydown', escape);
    document.removeEventListener('visibilitychange', stop);
    window.removeEventListener('scroll', stop);
    window.removeEventListener('resize', stop);
    video.pause();
    stage.remove();
    intro?.cancel();
  }
  function escape(event) {
    if (event.key === 'Escape') stop();
  }
  cancel = stop;
  const timeout = setTimeout(stop, 5000);
  document.addEventListener('keydown', escape);
  document.addEventListener('visibilitychange', stop);
  window.addEventListener('scroll', stop);
  window.addEventListener('resize', stop);
  video.onended = video.onerror = stop;

  ball.firstElementChild.style.transformOrigin = '20px 20px';
  function draw() {
    const t = video.currentTime;
    if (t >= hits[next]) {
      const side = next % 2 ? 1 : -1;
      next++;
      shake?.cancel();
      shake = field.animate([0, 4, -3, 1, 0].map(x => ({
        translate: side * x + 'px ' + Math.abs(x) + 'px'
      })), {duration: 148});
      word.animate([0.75, 1.18, 1].map(scale => ({
        transform: 'translateX(-50%) rotate(' + side * 10 + 'deg) scale(' + scale + ')'
      })), {duration: 185, fill: 'forwards'});
    }
    const start = hits[next - 1] ?? 0;
    const end = hits[next] ?? 1.96;
    const p = Math.min(1, (t - start) / (end - start));
    const arc = 4 * p * (1 - p);
    const x = -Math.cos(Math.PI * t / 0.97) * reach;
    const height = Math.min(size * 0.82, (end - start) ** 2 * 1100);
    const squash = Math.max(0, 1 - (t - start) / 0.075) * 0.22;
    ball.style.transform = 'translate(' + (size / 2 + x) + 'px,' + (-height * arc) + 'px) scale(' + (1 + squash) + ',' + (1 - squash) + ')';
    ball.firstElementChild.style.transform = 'rotate(' + x * 2 + 'deg)';
    stage.style.opacity = Math.min(1, (1.95 - t) / 0.24);
    frame = requestAnimationFrame(draw);
  }
  if (reduced) {
    video.style.visibility = 'hidden';
    ball.style.bottom = '30%';
    ball.style.left = 'calc(50% - 19px)';
  } else draw();
  video.src = '/huss-dribble.mp4';
  video.play().catch(() => {
    if (cancel !== stop) return;
    video.muted = true;
    video.play().catch(stop);
  });
  return true;
}
