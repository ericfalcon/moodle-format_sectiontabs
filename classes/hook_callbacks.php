<?php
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

namespace format_sectiontabs;

use core\hook\output\before_standard_head_html_generation;

/**
 * Hook callbacks.
 *
 * @package    format_sectiontabs
 * @copyright  2026 Eric Falcon
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class hook_callbacks {
    /**
     * On the page of a course in this format, the browser shows nothing until the content of the course is read: the
     * page opened from a tab (#sectiontabs) is then shown on the tabs at once, not at the top first (see the script at
     * the end of the template format_sectiontabs/local/content).
     *
     * @param before_standard_head_html_generation $hook
     */
    public static function before_standard_head_html_generation(before_standard_head_html_generation $hook): void {
        global $PAGE;
        $course = $PAGE->course; // A magic property of moodle_page, without isset(): read once.
        $format = $course->format ?? '';
        if ($format === 'sectiontabs' && str_starts_with($PAGE->pagetype, 'course-view-')) {
            $hook->add_html('<link rel="expect" href="#sectiontabs-ready" blocking="render">');
        }
    }
}
