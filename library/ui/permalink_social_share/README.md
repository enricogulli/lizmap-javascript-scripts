# Social share buttons in the Permalink panel

## Purpose

Turn the **Permalink** panel into a share panel: under the permalink URL (tab *Share*),
a row of buttons shares the current map on WhatsApp, Telegram, Facebook, X, by e-mail,
copies the link, and, on smartphones and tablets, opens the native share sheet of the
operating system (Web Share API), which lists every app installed on the device.

![Share buttons under the permalink](demo.png)

* No third-party SDK, no cookies, no tracking: the buttons are plain share links
  (`wa.me`, `t.me/share`, `facebook.com/sharer`, `x.com/intent`, `mailto:`).
* The share URL is built at click time from `#input-share-permalink`, so it always
  contains the current extent, layers and styles (or the short link, if enabled).
* The native share button is only displayed when the browser supports `navigator.share`
  (most mobile browsers, Safari, Edge on Windows).
* The SVG icons are embedded in the JavaScript file, there is nothing else to upload.

## Configuration

At the top of the file:

| Constant       | Default                 | Description                                                    |
|----------------|-------------------------|----------------------------------------------------------------|
| `LABEL`        | `'Condividi su'`        | Text above the buttons, `''` to hide it                        |
| `SHARE_TEXT`   | `'Guarda questa mappa'` | Message sent with the link (followed by the map title)         |
| `SHARE_TITLE`  | `''`                    | Map name in the message, `''` = title of the header (`#title h1`), HTML tags removed |
| `PUBLIC_BASE_URL` | `''`                 | Public address of Lizmap: replaces everything before `/index.php` in the shared link (useful when the map is opened from the intranet with an internal IP), e.g. `'https://sit.example.org'` |
| `MAIL_SUBJECT` | `''`                    | E-mail subject, `''` = map title                              |
| `NETWORKS`     | all                     | Buttons to display and their order: `native`, `whatsapp`, `telegram`, `facebook`, `x`, `email`, `copy` |
| `BUTTON_SIZE`  | `32`                    | Button size in pixels                                          |
| `TITLES`       | Italian                 | Tooltips of the buttons                                        |

## Notes

Facebook and X build the link preview from the page's Open Graph meta tags; Lizmap does
not set them for a map, so the preview shows the generic page title.

## Icons license

Brand icons from [Simple Icons](https://simpleicons.org) (CC0 1.0). Brand names and logos
belong to their owners.

## Compatibility

Tested with Lizmap Web Client 3.9 (the permalink DOM is unchanged in 3.10 and 3.11).
