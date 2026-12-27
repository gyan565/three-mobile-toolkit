/* VirtualJoystick — on-screen analog joystick for touch + mouse.
   Classic script / UMD: works on file://, in browsers and in Node. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { global.ThreeMobileToolkit = global.ThreeMobileToolkit || {}; global.ThreeMobileToolkit.VirtualJoystick = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function clampVector(x, y, deadzone) {
    var len = Math.hypot(x, y);
    if (len < deadzone) return { x: 0, y: 0, magnitude: 0 };
    if (len > 1) { x /= len; y /= len; len = 1; }
    return { x: x, y: y, magnitude: len };
  }
  function VirtualJoystick(element, options) {
    options = options || {};
    this.radius = options.radius || 55;
    this.deadzone = options.deadzone != null ? options.deadzone : 0.12;
    this.value = { x: 0, y: 0, magnitude: 0 };
    this.active = false;
    this.element = element || null;
    this.knob = null;
    if (this.element && typeof document !== 'undefined') this._bind();
  }
  VirtualJoystick.prototype._bind = function () {
    var self = this;
    this.knob = this.element.querySelector('[data-knob]') || this.element.firstElementChild;
    function handle(clientX, clientY) {
      var r = self.element.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      self.setFromOffset((clientX - cx) / self.radius, (clientY - cy) / self.radius);
    }
    this.element.addEventListener('pointerdown', function (e) {
      self.active = true; self.element.setPointerCapture && self.element.setPointerCapture(e.pointerId);
      handle(e.clientX, e.clientY); e.preventDefault();
    });
    this.element.addEventListener('pointermove', function (e) { if (self.active) handle(e.clientX, e.clientY); });
    function end() { self.active = false; self.setFromOffset(0, 0); }
    this.element.addEventListener('pointerup', end);
    this.element.addEventListener('pointercancel', end);
  };
  VirtualJoystick.prototype.setFromOffset = function (x, y) {
    this.value = clampVector(x, y, this.deadzone);
    if (this.knob) this.knob.style.transform =
      'translate(calc(-50% + ' + (this.value.x * this.radius) + 'px), calc(-50% + ' + (this.value.y * this.radius) + 'px))';
    return this.value;
  };
  VirtualJoystick.clampVector = clampVector;
  return VirtualJoystick;
});
