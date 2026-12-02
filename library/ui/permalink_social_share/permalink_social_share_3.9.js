/**
 * @license Mozilla Public License Version 2.0
 * This script has been developed by the "community"
 * There isn't any guarantee that this script will work on another version of Lizmap Web Client.
 */

/**
 * Social share buttons in the Permalink panel
 *
 * Adds a row of share buttons under the permalink URL (tab "Share" of the
 * Permalink panel): WhatsApp, Telegram, Facebook, X, e-mail, copy link and,
 * on devices that support it (smartphones, tablets), the native share sheet
 * of the operating system (Web Share API).
 *
 * - No third-party SDK, no tracking: the buttons are plain share links
 *   (wa.me, t.me/share, facebook.com/sharer, x.com/intent, mailto:) built at
 *   click time from the current permalink, so they always share the current
 *   map extent and layers.
 * - The SVG icons are embedded in this file: nothing else to upload.
 *   Brand icons: Simple Icons (https://simpleicons.org), CC0 1.0.
 *
 * Tested with Lizmap Web Client 3.9 (same permalink DOM in 3.10 / 3.11).
 */
(function () {
    'use strict';

    const TAG = '[Permalink social share]';

    // ----------------------------------------------------------- Settings
    const LABEL = 'Condividi su';                          // text before the buttons, '' to hide it
    const SHARE_TEXT = 'Guarda questa mappa';              // message sent with the link
    const SHARE_TITLE = '';                                // map name in the message, '' = map title of the header
    // Public address of Lizmap, used instead of the address in the browser (e.g. when the
    // map is opened from the intranet with an internal IP). Everything before "/index.php"
    // is replaced: 'https://sit.example.org' or 'https://example.org/lizmap'. '' = no change.
    const PUBLIC_BASE_URL = '';
    const MAIL_SUBJECT = '';                               // '' = page title
    const NETWORKS = ['native', 'whatsapp', 'telegram', 'facebook', 'x', 'email', 'copy'];
    const BUTTON_SIZE = 32;                                // px
    const COPIED_TEXT = 'Link copiato';
    const TITLES = {
        native: 'Condividi…',
        whatsapp: 'Condividi su WhatsApp',
        telegram: 'Condividi su Telegram',
        facebook: 'Condividi su Facebook',
        x: 'Condividi su X',
        email: 'Invia per e-mail',
        copy: 'Copia il link',
    };

    // ----------------------------------------------------------- Icons (24x24 paths)
    const PATHS = {
        whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
        telegram: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
        facebook: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
        x: 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z',
        email: 'M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2.4V18h20V6.4l-10 6.6zM3.6 6 12 11.5 20.4 6z',
        copy: 'M16 1H4a2 2 0 0 0-2 2v14h2V3h12zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11z',
        native: 'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11A2.99 2.99 0 0 0 21 5a3 3 0 1 0-5.91.7L8.04 9.81A2.99 2.99 0 0 0 3 12a3 3 0 0 0 5.04 2.19l7.12 4.16c-.05.21-.08.43-.08.65A2.92 2.92 0 1 0 18 16.08z',
    };
    const COLORS = {
        whatsapp: '#25D366',
        telegram: '#26A5E4',
        facebook: '#0866FF',
        x: '#000000',
        email: '#6c757d',
        copy: '#6c757d',
        native: '#6c757d',
    };

    // ----------------------------------------------------------- Share URLs
    const enc = encodeURIComponent;
    const BUILDERS = {
        whatsapp: (url, text) => 'https://wa.me/?text=' + enc(text + ' ' + url),
        telegram: (url, text) => 'https://t.me/share/url?url=' + enc(url) + '&text=' + enc(text),
        facebook: (url) => 'https://www.facebook.com/sharer/sharer.php?u=' + enc(url),
        x: (url, text) => 'https://x.com/intent/post?url=' + enc(url) + '&text=' + enc(text),
        email: (url, text, title) => 'mailto:?subject=' + enc(MAIL_SUBJECT || title) + '&body=' + enc(text + ':\n' + url),
    };

    function toPublicUrl(url) {
        if (!PUBLIC_BASE_URL) return url;
        const i = url.indexOf('/index.php');
        return i < 0 ? url : PUBLIC_BASE_URL.replace(/\/+$/, '') + url.substring(i);
    }

    function currentPermalink() {
        const input = document.getElementById('input-share-permalink');
        const link = document.getElementById('permalink');
        let url = window.location.href;
        if (input && input.value) url = input.value;
        else if (link && link.getAttribute('href')) url = link.href;
        return toPublicUrl(url);
    }

    // Plain text, without HTML tags (QGIS titles and abstracts may contain HTML)
    function plainText(html) {
        const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
        return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
    }

    // Short map title: header title (<div id="title"><h1>), else first part of the page title
    function mapTitle() {
        if (SHARE_TITLE) return SHARE_TITLE;
        const h1 = document.querySelector('#title h1');
        const fromHeader = h1 ? plainText(h1.innerHTML) : '';
        if (fromHeader) return fromHeader;
        return plainText(document.title).split(' - ')[0].trim();
    }

    function shareText() {
        const title = mapTitle();
        return SHARE_TEXT ? SHARE_TEXT + (title ? ' – ' + title : '') : title;
    }

    function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise((resolve, reject) => {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand('copy') ? resolve() : reject(new Error('copy failed'));
            } catch (e) {
                reject(e);
            } finally {
                document.body.removeChild(ta);
            }
        });
    }

    function svg(name) {
        return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">'
            + '<path fill="currentColor" d="' + PATHS[name] + '"/></svg>';
    }

    function addStyle() {
        if (document.getElementById('lizmap-social-share-style')) return;
        const style = document.createElement('style');
        style.id = 'lizmap-social-share-style';
        style.textContent = `
            .lizmap-social-share { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; }
            .lizmap-social-share .lss-label { width: 100%; font-size: 0.9em; color: #555; }
            .lizmap-social-share .lss-btn {
                display: inline-flex; align-items: center; justify-content: center;
                width: ${BUTTON_SIZE}px; height: ${BUTTON_SIZE}px; padding: 0;
                border: 0; border-radius: 50%; color: #fff !important; cursor: pointer;
                text-decoration: none !important; transition: filter .15s, transform .15s;
            }
            .lizmap-social-share .lss-btn:hover, .lizmap-social-share .lss-btn:focus-visible { filter: brightness(1.1); transform: scale(1.08); }
            .lizmap-social-share .lss-btn:focus-visible { outline: 2px solid #333; outline-offset: 2px; }
            .lizmap-social-share .lss-feedback { font-size: 0.85em; color: #198754; opacity: 0; transition: opacity .2s; }
            .lizmap-social-share .lss-feedback.show { opacity: 1; }
        `;
        document.head.appendChild(style);
    }

    function createButton(name) {
        const isLink = !!BUILDERS[name];
        const el = document.createElement(isLink ? 'a' : 'button');
        el.className = 'lss-btn lss-' + name;
        el.title = TITLES[name] || name;
        el.setAttribute('aria-label', el.title);
        el.style.backgroundColor = COLORS[name];
        el.innerHTML = svg(name);
        if (isLink) {
            el.href = '#';
            if (name !== 'email') {
                el.target = '_blank';
                el.rel = 'noopener noreferrer';
            }
            // The permalink changes with the map: build the URL at click time
            const refresh = () => { el.href = BUILDERS[name](currentPermalink(), shareText(), mapTitle()); };
            el.addEventListener('mousedown', refresh);
            el.addEventListener('focus', refresh);
            el.addEventListener('click', refresh);
        } else {
            el.type = 'button';
        }
        return el;
    }

    function build(container) {
        if (container.querySelector('.lizmap-social-share')) return;
        addStyle();

        const box = document.createElement('div');
        box.className = 'lizmap-social-share';
        if (LABEL) {
            const label = document.createElement('span');
            label.className = 'lss-label';
            label.textContent = LABEL;
            box.appendChild(label);
        }

        const feedback = document.createElement('span');
        feedback.className = 'lss-feedback';
        feedback.setAttribute('role', 'status');
        feedback.textContent = COPIED_TEXT;
        let feedbackTimer = null;

        NETWORKS.forEach((name) => {
            if (!PATHS[name]) return;
            if (name === 'native' && typeof navigator.share !== 'function') return;
            const btn = createButton(name);

            if (name === 'native') {
                btn.addEventListener('click', () => {
                    navigator.share({ title: mapTitle(), text: shareText(), url: currentPermalink() })
                        .catch((e) => { if (e.name !== 'AbortError') console.warn(TAG, e); });
                });
            } else if (name === 'copy') {
                btn.addEventListener('click', () => {
                    copyToClipboard(currentPermalink()).then(() => {
                        feedback.classList.add('show');
                        clearTimeout(feedbackTimer);
                        feedbackTimer = setTimeout(() => feedback.classList.remove('show'), 2000);
                    }).catch((e) => console.warn(TAG, e));
                });
            }
            box.appendChild(btn);
        });

        box.appendChild(feedback);
        container.appendChild(box);
    }

    function init() {
        const container = document.getElementById('tab-share-permalink');
        if (!container) {
            console.warn(TAG, '#tab-share-permalink not found: is the permalink tool enabled?');
            return;
        }
        build(container);
    }

    if (window.lizMap && lizMap.events) {
        lizMap.events.on({ uicreated: init });
    } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
