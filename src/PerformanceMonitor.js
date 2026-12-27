/* PerformanceMonitor — watches FPS and suggests a pixel-ratio scale so
   weak phones stay smooth. Classic script / UMD: file://, browser, Node. */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { global.ThreeMobileToolkit = global.ThreeMobileToolkit || {}; global.ThreeMobileToolkit.PerformanceMonitor = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function PerformanceMonitor(options) {
    options = options || {};
    this.targetFps = options.targetFps || 50;
    this.minScale = options.minScale || 0.5;
    this.maxScale = options.maxScale || 1;
    this.scale = this.maxScale;
    this.fps = 60;
    this._frames = 0; this._time = 0; this._last = null;
  }
  /* Feed each frame's timestamp (ms). Returns current fps. */
  PerformanceMonitor.prototype.update = function (now) {
    if (this._last != null) {
      this._frames++; this._time += now - this._last;
      if (this._time >= 500) {
        this.fps = Math.round(this._frames * 1000 / this._time);
        this._frames = 0; this._time = 0;
        this.adjust(this.fps);
      }
    }
    this._last = now;
    return this.fps;
  };
  PerformanceMonitor.prototype.adjust = function (fps) {
    if (fps < this.targetFps - 8) this.scale = Math.max(this.minScale, this.scale - 0.15);
    else if (fps > this.targetFps + 8) this.scale = Math.min(this.maxScale, this.scale + 0.1);
    return this.scale;
  };
  return PerformanceMonitor;
});
