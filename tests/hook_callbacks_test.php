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
 * Tests of the hook callbacks: the page of a course waits for the content before it is first shown.
 *
 * @package    format_sectiontabs
 * @copyright  2026 Eric Falcon
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \format_sectiontabs\hook_callbacks
 */
#[\PHPUnit\Framework\Attributes\CoversClass(hook_callbacks::class)]
final class hook_callbacks_test extends \advanced_testcase {
    /**
     * The head of a page, for a course in a format and a type of page.
     *
     * @param string $format Format of the course.
     * @param string $pagetype Type of the page.
     * @return string
     */
    private function head(string $format, string $pagetype): string {
        global $PAGE;
        $course = $this->getDataGenerator()->create_course(['format' => $format, 'numsections' => 2]);
        $PAGE = new \moodle_page();
        $PAGE->set_course($course);
        $PAGE->set_pagetype($pagetype);
        $hook = new before_standard_head_html_generation($PAGE->get_renderer('core'));
        hook_callbacks::before_standard_head_html_generation($hook);
        return $hook->get_output();
    }

    /**
     * The page of a course in this format waits for the marker at the end of its content.
     */
    public function test_course_page(): void {
        $this->resetAfterTest();
        $this->assertStringContainsString(
            '<link rel="expect" href="#sectiontabs-ready" blocking="render">',
            $this->head('sectiontabs', 'course-view-sectiontabs')
        );
    }

    /**
     * Other pages, and courses in other formats, are shown as usual.
     */
    public function test_other_pages(): void {
        $this->resetAfterTest();
        $this->assertSame('', $this->head('sectiontabs', 'course-edit'));
        $this->assertSame('', $this->head('topics', 'course-view-topics'));
    }
}
