# three-mobile-toolkit

[![CI](https://github.com/gyan565/three-mobile-toolkit/actions/workflows/ci.yml/badge.svg)](https://github.com/gyan565/three-mobile-toolkit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Mobile controls for [Three.js](https://threejs.org) games — virtual joystick,
drag-to-look touch camera, on-screen action buttons, and an FPS monitor that
lowers render quality automatically on weak phones.

**No build step. No ES modules.** Plain classic scripts, so everything works
even when you just extract the zip and double-click `index.html` (`file://`).

![Demo screenshot](assets/demo-screenshot.png)

**Live demo:** https://gyan565.github.io/three-mobile-toolkit/
(joystick / WASD to move, drag to look around, JUMP button or Space)

## Quick start

Copy the `src/` folder into your project and load the scripts:

```html
<script src="vendor/three.min.js"></script>
<script src="src/VirtualJoystick.js"></script>
<script src="src/TouchCameraController.js"></script>
<script src="src/ActionButton.js"></script>
<script src="src/PerformanceMonitor.js"></script>
<script>
  var T = window.ThreeMobileToolkit;
  var joystick = new T.VirtualJoystick(document.getElementById('joystick'));
  var cameraCtl = new T.TouchCameraController(document.getElementById('scene'), { distance: 11 });
  new T.ActionButton(document.getElementById('jump'), { onPress: jump });
  var perf = new T.PerformanceMonitor({ targetFps: 50 });

  // in your render loop:
  // joystick up / W (value.y < 0) moves forward, away from the camera
  var mv = cameraCtl.groundMove(joystick.value.x, joystick.value.y);
  player.position.x += mv.x * speed * dt;
  player.position.z += mv.z * speed * dt;
  cameraCtl.applyTo(camera, player.position);
  perf.update(performance.now());
</script>
```

Or in Node: `const { VirtualJoystick } = require('./src/index.js');`

## API

| Class | What it does |
| --- | --- |
| `VirtualJoystick(element, {radius, deadzone})` | `.value` → `{x, y, magnitude}` in -1..1 |
| `TouchCameraController(element, {distance, pitch, sensitivity})` | drag to orbit; `.applyTo(camera, target)` |
| `ActionButton(element, {onPress, onRelease})` | press/hold button, `.pressed` state |
| `PerformanceMonitor({targetFps})` | `.update(now)` → fps; `.scale` 0.5..1 for pixel ratio |

## Tests

```bash
npm test   # Node 18+, built-in test runner, zero dependencies
```

## License

MIT — see [LICENSE](LICENSE).
