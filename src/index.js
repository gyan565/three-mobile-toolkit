/* Node entry point. In the browser, load the four classic scripts in
   src/ directly — they attach to window.ThreeMobileToolkit and work
   even when the page is opened from file:// (double-click). */
'use strict';
module.exports = {
  VirtualJoystick: require('./VirtualJoystick.js'),
  TouchCameraController: require('./TouchCameraController.js'),
  ActionButton: require('./ActionButton.js'),
  PerformanceMonitor: require('./PerformanceMonitor.js')
};
