// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Subsection tabs: only the subsection of the selected tab is displayed, and the previous / next bar goes from
 * subsection to subsection before going to the previous / next section.
 *
 * @module     format_sectiontabs/subtabs
 * @copyright  2026 Eric Falcon
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {setUserPreference} from 'core_user/repository';
import {followFocus} from 'format_sectiontabs/tabs';

/**
 * Name of the data-str-{direction}{kind} attribute in the dataset (e.g. strPrevsection).
 *
 * @param {String} direction prev or next
 * @param {String} kind section or subsection
 * @returns {String}
 */
const strKey = (direction, kind) => 'str' + direction.charAt(0).toUpperCase() + direction.slice(1) + kind;

/**
 * Set up the subsection tabs.
 *
 * @param {String} uniqid Id of the element holding the tabs.
 */
export const init = (uniqid) => {
    const root = document.getElementById(uniqid);
    if (!root) {
        return;
    }
    const tabs = Array.from(root.querySelectorAll('[data-gsubtab]'));
    const list = root.querySelector('.gsubtabs-list');
    if (list) {
        followFocus(list, '.gsubtabs-tab');
    }
    const subtabs = tabs.filter((t) => t.dataset.gsubtab !== 'all');

    // Per section memory (this browser tab only): last opened subsection, and the subsections already seen.
    const storeKey = 'format_sectiontabs:' + root.dataset.sectionid + ':';
    const load = (name) => {
        try {
            return window.sessionStorage.getItem(storeKey + name);
        } catch (e) {
            return null;
        }
    };
    const save = (name, value) => {
        try {
            window.sessionStorage.setItem(storeKey + name, value);
        } catch (e) {
            // Storage unavailable: no memory, the first tab is opened.
        }
    };

    // Previous / next bar: previous / next subsection while there is one, else previous / next section.
    const nav = document.querySelector('#region-main .gnav');
    const configure = (link, direction, subtab) => {
        if (!link) {
            return;
        }
        const kind = link.querySelector('.gnav-kindtext');
        const name = link.querySelector('.gnav-name');
        if (subtab) {
            link.href = '#section-' + subtab.dataset.num;
            link.dataset.gsubtabTarget = subtab.id;
            kind.textContent = nav.dataset[strKey(direction, 'subsection')];
            name.textContent = subtab.getAttribute('title');
            link.classList.remove('d-none');
            return;
        }
        delete link.dataset.gsubtabTarget;
        const url = nav.dataset[direction + 'Url'];
        kind.textContent = nav.dataset[strKey(direction, 'section')];
        name.textContent = nav.dataset[direction + 'Name'] || '';
        link.href = url || '#';
        link.classList.toggle('d-none', !url);
    };
    const updateNav = (tab) => {
        if (!nav) {
            return;
        }
        const index = subtabs.indexOf(tab);
        configure(nav.querySelector('.gnav-prev'), 'prev', index > 0 ? subtabs[index - 1] : null);
        configure(nav.querySelector('.gnav-next'), 'next',
            index >= 0 && index < subtabs.length - 1 ? subtabs[index + 1] : null);
    };

    // Each tab controls a tab panel: the content of its subsection (the element inside the list item of the
    // subsection, which keeps its list item role). Done again when the course editor re-renders a subsection.
    const linkPanels = () => {
        const all = [];
        subtabs.forEach((tab) => {
            const item = document.getElementById('module-' + tab.dataset.gsubtab);
            const panel = item && item.querySelector(':scope > .activity-item');
            if (!panel) {
                return;
            }
            const id = uniqid + '-panel-' + tab.dataset.gsubtab;
            if (panel.id !== id) {
                panel.id = id;
                panel.setAttribute('role', 'tabpanel');
                panel.setAttribute('aria-labelledby', tab.id);
            }
            tab.setAttribute('aria-controls', id);
            all.push(id);
        });
        const showAll = tabs.find((t) => t.dataset.gsubtab === 'all');
        if (showAll && all.length) {
            showAll.setAttribute('aria-controls', all.join(' '));
        }
    };
    const region = document.getElementById('region-main');
    if (region && window.MutationObserver) {
        let pending = false;
        new MutationObserver(() => {
            if (!pending) {
                pending = true;
                window.requestAnimationFrame(() => {
                    pending = false;
                    linkPanels();
                });
            }
        }).observe(region, {childList: true, subtree: true});
    }

    // The hidden subsections are hidden by a style rule rather than a class on the
    // elements, so that they stay hidden when the course editor re-renders them.
    const rules = document.createElement('style');
    document.head.appendChild(rules);
    const show = (tab) => {
        const hidden = [];
        tabs.forEach((other) => {
            const on = (other === tab);
            other.classList.toggle('gsubtabs-active', on);
            other.setAttribute('aria-selected', on ? 'true' : 'false');
            other.setAttribute('tabindex', on ? '0' : '-1');
            if (other.dataset.gsubtab === 'all') {
                return;
            }
            if (!on && tab.dataset.gsubtab !== 'all') {
                hidden.push('#region-main li[data-for="cmitem"][data-id="' + other.dataset.gsubtab + '"]');
            }
        });
        rules.textContent = hidden.length ? hidden.join(',') + '{display:none !important;}' : '';
        // On a phone the subtabs scroll horizontally: keep the selected one in view.
        const list = root.querySelector('.gsubtabs-list');
        if (list && list.scrollWidth > list.clientWidth && tab.dataset.gsubtab !== 'all') {
            list.scrollLeft = tab.offsetLeft - list.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
        }
        if (tab.dataset.gsubtab !== 'all') {
            save('last', tab.dataset.gsubtab);
        }
        updateNav(tab);
    };

    const select = (tab, focus) => {
        show(tab);
        // "Resume where I left off": remember the subsection the user opened (user preference, any device).
        if (root.dataset.resume && tab.dataset.gsubtab !== 'all') {
            setUserPreference('format_sectiontabs_lastsub_' + root.dataset.courseid, tab.dataset.gsubtab)
                .catch(() => {
                    // Not saved: the link to resume simply opens the section.
                });
        }
        if (focus) {
            tab.focus();
        }
        if (window.history && window.history.replaceState) {
            const hash = tab.dataset.num ? '#section-' + tab.dataset.num : '';
            window.history.replaceState(null, '', window.location.pathname + window.location.search + hash);
        }
    };

    // Tab named by the address: #section-N (subsection), or #module-ID of a subsection or of an activity
    // inside a subsection (Moodle 5 uses it after adding or editing them). Null when none.
    const fromHash = () => {
        const hash = window.location.hash;
        let found = null;
        let match = /^#section-(\d+)$/.exec(hash);
        if (match) {
            found = subtabs.find((t) => t.dataset.num === match[1]);
        }
        match = /^#module-(\d+)$/.exec(hash);
        if (!found && match) {
            const target = document.getElementById('module-' + match[1]);
            const item = target && target.closest('#region-main li[data-for="cmitem"].modtype_subsection');
            if (item) {
                found = subtabs.find((t) => t.dataset.gsubtab === item.dataset.id);
            }
        }
        return found || null;
    };
    const byId = (cmid) => subtabs.find((t) => t.dataset.gsubtab === cmid) || null;

    // Subsections that were not there on the last visit: just created (Moodle 4.5 returns to the section
    // without saying which one was added).
    const ids = subtabs.map((t) => t.dataset.gsubtab);
    let known = null;
    try {
        known = JSON.parse(load('known'));
    } catch (e) {
        known = null;
    }
    save('known', JSON.stringify(ids));
    const newTabs = Array.isArray(known) ? subtabs.filter((t) => known.indexOf(t.dataset.gsubtab) === -1) : [];
    const initial = () => fromHash() || newTabs[newTabs.length - 1] || byId(load('last')) ||
        root.querySelector('.gsubtabs-active') || tabs[0];

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            select(tab, false);
        });
        // Keyboard navigation of the WAI-ARIA tabs pattern.
        tab.addEventListener('keydown', (e) => {
            let target = null;
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                target = tabs[(index + 1) % tabs.length];
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                target = tabs[(index - 1 + tabs.length) % tabs.length];
            } else if (e.key === 'Home') {
                target = tabs[0];
            } else if (e.key === 'End') {
                target = tabs[tabs.length - 1];
            } else if (e.key === ' ') {
                target = tab;
            }
            if (target) {
                e.preventDefault();
                select(target, true);
            }
        });
    });
    if (nav) {
        nav.querySelectorAll('.gnav-link').forEach((link) => {
            link.addEventListener('click', (e) => {
                const target = link.dataset.gsubtabTarget && document.getElementById(link.dataset.gsubtabTarget);
                if (!target) {
                    // Link to another section: normal navigation.
                    return;
                }
                e.preventDefault();
                select(target, true);
                root.scrollIntoView({block: 'start'});
            });
        });
    }
    window.addEventListener('hashchange', () => {
        const tab = fromHash();
        if (tab) {
            show(tab);
        }
    });
    linkPanels();
    show(initial());
};
