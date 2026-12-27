/* ActionButton — press/hold on-screen button (JUMP, FIRE, ...).
   Classic script / UMD: works on file://, in browsers and in Node. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { global.ThreeMobileToolkit = global.ThreeMobileToolkit || {}; global.ThreeMobileToolkit.ActionButton = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function ActionButton(element, options) {
    options = options || {};
    this.pressed = false;
    this.onPress = options.onPress || null;
    this.onRelease = options.onRelease || null;
    this.element = element || null;
    if (this.element && typeof document !== 'undefined') this._bind();
  }
  ActionButton.prototype._bind = function () {
    var self = this;
    this.element.addEventListener('pointerdown', function (e) { self.press(); e.preventDefault(); });
    this.element.addEventListener('pointerup', function () { self.release(); });
    this.element.addEventListener('pointercancel', function () { self.release(); });
    this.element.addEventListener('pointerleave', function () { self.release(); });
  };
  ActionButton.prototype.press = function () {
    if (this.pressed) return;
    this.pressed = true;
    if (this.element) this.element.classList.add('pressed');
    if (this.onPress) this.onPress();
  };
  ActionButton.prototype.release = function () {
    if (!this.pressed) return;
    this.pressed = false;
    if (this.element) this.element.classList.remove('pressed');
    if (this.onRelease) this.onRelease();
  };
  return ActionButton;
});
