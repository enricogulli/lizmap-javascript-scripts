# Resize dock 2

An alternative implementation of the other script [resize dock with splitter](../resize_dock_with_splitter):
drag the right border of the dock to resize it.

![Resizable dock](./resize_dock_2.gif)

* No external library: the previous version loaded [interact.js](https://interactjs.io/) from a CDN without a fixed version.
* The width is remembered in the browser (localStorage).
* Minimum width of 200 px, and at least 100 px are kept for the map.

Available for Lizmap Web Client:
* 3.9 (tested with 3.9.12)
