import jquery from 'jquery';

global.window = window;

// Bootstrap tooltip plugin is not loaded in jsdom; avoid uncaught jQuery.ready error.
if (typeof jquery.fn.tooltip !== 'function') {
    jquery.fn.tooltip = function tooltipStub() {
        return this;
    };
}

window.Jquery = jquery;
window.$ = jquery;
global.jQuery = jquery;

