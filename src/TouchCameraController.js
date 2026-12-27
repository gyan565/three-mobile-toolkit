/* TouchCameraController — drag to orbit a camera around a target.
   Classic script / UMD: works on file://, in browsers and in Node. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { global.ThreeMobileToolkit = global.ThreeMobileToolkit || {}; global.ThreeMobileToolkit.TouchCameraController = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function TouchCameraController(element, options) {
    options = options || {};
    this.yaw = options.yaw || 0;
    this.pitch = options.pitch != null ? options.pitch : 0.45;
    this.minPitch = options.minPitch != null ? options.minPitch : 0.05;
    this.maxPitch = options.maxPitch != null ? options.maxPitch : 1.35;
    this.distance = options.distance || 12;
    this.sensitivity = options.sensitivity || 0.005;
    this.element = element || null;
    if (this.element && typeof document !== 'undefined') this._bind();
  }
  TouchCameraController.prototype._bind = function () {
    var self = this, dragging = false, lx = 0, ly = 0;
    this.element.addEventListener('pointerdown', function (e) {
      if (e.target !== self.element && e.target.tagName !== 'CANVAS') return;
      dragging = true; lx = e.clientX; ly = e.clientY;
    });
    this.element.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      self.rotate(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY;
    });
    function end() { dragging = false; }
    this.element.addEventListener('pointerup', end);
    this.element.addEventListener('pointercancel', end);
  };
  TouchCameraController.prototype.rotate = function (dx, dy) {
    this.yaw -= dx * this.sensitivity;
    this.pitch = Math.max(this.minPitch, Math.min(this.maxPitch, this.pitch + dy * this.sensitivity));
    return { yaw: this.yaw, pitch: this.pitch };
  };
  /* Convert screen-space input to a world-space ground direction.
     ix: +1 = right (D / joystick right), iz: +1 = down (S / joystick down),
     so joystick up / W is iz = -1 and moves away from the camera (forward),
     S / joystick down moves toward the camera. Left/right stay camera-relative. */
  TouchCameraController.prototype.groundMove = function (ix, iz) {
    var sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
    return { x: ix * cos + iz * sin, z: -ix * sin + iz * cos };
  };
  /* Position the camera around target {x,y,z}; camera needs position.set + lookAt (THREE.Camera). */
  TouchCameraController.prototype.applyTo = function (camera, target) {
    var cp = Math.cos(this.pitch);
    camera.position.set(
      target.x + Math.sin(this.yaw) * cp * this.distance,
      target.y + Math.sin(this.pitch) * this.distance,
      target.z + Math.cos(this.yaw) * cp * this.distance
    );
    camera.lookAt(target.x, target.y + 1.2, target.z);
  };
  return TouchCameraController;
});
