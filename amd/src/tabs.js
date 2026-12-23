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
 * Tab bar: on a phone the bar scrolls horizontally, the active tab is brought into view.
 *
 * @module     format_sectiontabs/tabs
 * @copyright  2026 Eric Falcon
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * On a phone, a tab bar scrolls sideways: the tab that receives the keyboard focus is brought entirely into view
 * (WCAG 2.4.12). The scroll snapping is turned off meanwhile by the style sheet, or it could hide part of it again.
 *
 * @param {HTMLElement} list The list of tabs.
 * @param {string} selector The tabs of the list.
 */
export const followFocus = (list, selector) => {
    list.addEventListener('focusin', (e) => {
        const tab = e.target.closest(selector);
        if (tab && list.scrollWidth > list.clientWidth) {
            tab.scrollIntoView({block: 'nearest', inline: 'nearest'});
        }
    });
};

/**
 * Bring the active tab of each tab bar into view.
 */
export const init = () => {
    document.querySelectorAll('.gtabs .gtabs-list').forEach((list) => {
        const active = list.querySelector('.gtabs-active');
        if (active && list.scrollWidth > list.clientWidth) {
            list.scrollLeft = active.offsetLeft - list.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
        }
        followFocus(list, '.gtabs-tab');
    });
};
