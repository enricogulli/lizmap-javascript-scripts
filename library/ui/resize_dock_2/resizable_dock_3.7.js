/**
 * @license Mozilla Public License Version 2.0
 * This script has been developed by the "community"
 * There isn't any guarantee that this script will work on another version of Lizmap Web Client.
 *
 * Resize the left dock (#dock) by dragging its right border.
 * No external library: the width is remembered in the browser (localStorage).
 */
lizMap.events.on({
    uicreated: function () {
        var dock = document.getElementById('dock');
        if (!dock || document.getElementById('dock-resize-handle')) {
            return;
        }
        var STORAGE_KEY = 'lizmap-dock-width';
        var MIN_WIDTH = 200;

        // Restore the saved width
        try {
            var saved = parseInt(localStorage.getItem(STORAGE_KEY), 10);
            if (saved >= MIN_WIDTH) {
                dock.style.width = saved + 'px';
            }
        } catch (e) { /* storage not available */ }

        var handle = document.createElement('div');
        handle.id = 'dock-resize-handle';
        handle.title = 'Drag to resize the panel';
        handle.style.cssText = 'position:absolute;top:0;right:-4px;width:8px;height:100%;cursor:ew-resize;z-index:10;';
        dock.appendChild(handle);

        handle.addEventListener('pointerdown', function (e) {
            e.preventDefault();
            handle.setPointerCapture(e.pointerId);
            var left = dock.getBoundingClientRect().left;

            function move(ev) {
                var width = Math.max(MIN_WIDTH, Math.min(window.innerWidth - 100, ev.clientX - left));
                dock.style.width = width + 'px';
            }

            function stop() {
                handle.removeEventListener('pointermove', move);
                handle.removeEventListener('pointerup', stop);
                try {
                    localStorage.setItem(STORAGE_KEY, parseInt(dock.style.width, 10));
                } catch (e2) { /* storage not available */ }
                if (window.lizMap && lizMap.updateContentSize) {
                    lizMap.updateContentSize();
                }
            }

            handle.addEventListener('pointermove', move);
            handle.addEventListener('pointerup', stop);
        });
    }
});
