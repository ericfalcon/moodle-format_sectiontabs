# Tabs and section menu (format_sectiontabs)

**Version 1.4.7 (stable)**, Moodle 4.5 to 5.3. See [CHANGES.md](CHANGES.md) (in French).
[Version française de cette documentation](README.fr.md).

A Moodle course format that builds on the standard **Sections** format (`format_topics`) and adds an **automatic
tab bar** above every page of the course, giving access to all the sections, in the spirit of "one section per tab".

- The bar is built from the sections: nothing to update when a section is added, renamed, moved or hidden.
- The tab of the displayed section takes the main colour of the theme (with Épure: its brand colour). The colour
  can be changed for the whole site and for each course.
- Access restrictions (group, date, completion…) are respected: a restricted section or subsection set to "hidden
  entirely" does not appear for the students concerned; set to "shown greyed out", its tab is greyed out.
- Students never see hidden sections or subsections, even when the course shows hidden sections as "not
  available". Teachers see them greyed out.
- A vertical menu of the sections can also be shown on the left of the content.
- Subsections (the "Subsection" activity) are not in the main bar: on the page of a section, they are shown in a
  second row of tabs, one at a time.
- Students see their **progress**: a check mark ✓ marks the sections and subsections whose tracked activities are
  all complete.
- A **"Resume where I left off"** link on the course home page takes the student back to the last section (and
  subsection) opened.
- Clicking a tab, a menu entry or Previous / Next opens the page directly on the tabs and the content of the
  section, not at the top of the page.
- On a phone, the tabs fit on one line that scrolls with a finger, with the active tab brought into view.
- The rest of the course works exactly as in the Sections format: course index, subsections, highlighting,
  editing, drag and drop…

## Compatibility

Moodle 4.5 to 5.3 (tested on 4.5.16+ and 5.3.1). On Moodle 4.5, enable the "Subsection" activity to get subsection
tabs. The standard **Sections** format (`format_topics`) must be present (it always is: it is a core format).

## Installation (administrator)

1. Copy the folder to `public/course/format/sectiontabs` (Moodle 5.1 and later) or `course/format/sectiontabs`
   (Moodle 4.5 and 5.0). The folder must be named `sectiontabs`.
   Or install the zip from *Site administration → Plugins → Install plugins*.
2. Run the upgrade from *Site administration → Notifications*.
3. Optional: set the colours in *Site administration → Plugins → Course formats → Tabs and section menu*.

## Use (teacher)

In *Course settings → Course format*, choose **Tabs and section menu**. These options are added:

| Option | Effect |
| --- | --- |
| Tabs | **One tab per section**, or **Custom tabs**: you choose the tabs and the sections they open (see below). |
| Course home shows only the general section | The course home page shows only section 0; every other section opens on its own page. In editing mode, the full list stays visible to add and move sections. |
| Section menu on the left | Also shows the list of sections on the left of the content (hidden on a phone). On by default. |
| Subsections as tabs | On the page of a section, subsections are shown as tabs, one at a time. In editing mode, a "Show all" tab shows them all, to move them. On by default. |
| Show progress | A check mark ✓ on the tabs, the left menu and the subsection tabs whose tracked activities (activity completion) are all complete, for users whose completion is tracked. On by default. |
| "Resume where I left off" button | On the course home page, a link to the last section opened and the last subsection opened. On by default. |
| Previous / Next buttons | At the bottom of each section: previous / next subsection while there are some left, then previous / next section (sections the user cannot access are skipped). Replaces the Moodle links between sections. On by default. |
| Active tab colour / underline colour | Hexadecimal code (e.g. `#2559a8`). Empty: the colour set for the site, else the theme colour. |
| Short tab names | "Skills block 1: Core actions" becomes "Skills block 1". The full name is shown on hover. |

Sections and activities are kept when the course format is changed.

### Custom tabs

In *Course settings → Course format → Tabs*, choose **Custom tabs**: one block per tab is shown just below, in the
order of the bar (filled with one tab per section the first time):

- **Tab N: name**: emptying the name removes the tab;
- **Tab N: sections**: one or several sections, chosen in a list with search. With several sections, the tab opens
  the first accessible one and stays highlighted on each of them;
- **Tab N: or web address**: instead of sections, opened in a new window.

Three empty blocks let you add tabs; saving offers three more.

Tabs refer to sections by their id: renaming or moving a section does not break the tabs. They are kept by backup
and restore, course duplication and import. A tab does not appear for a user who cannot see any of its sections.
The left menu always lists all the sections.

Sections that no tab opens (for example a section added after the tabs were created) are pointed out to teachers:
in the course settings, and in editing mode above the tabs, with a link to the settings. A check mark ✓ is shown on
a custom tab when all the tracked activities of its sections are complete.

### Editing mode

- On the page of a section, the **Add section** button is offered (Moodle normally shows it only on the course home
  page).
- After adding or editing a subsection, its tab opens automatically.
- The **Show all** subsection tab shows all the subsections, to move them.

## With the Épure theme

The format and the Épure theme are designed together:

- the tabs use the colours, corners, borders and focus of Épure, in light and dark mode;
- the **Continue** button of the Épure dashboard leads, when no activity to continue is known (completion
  disabled), to the last section and subsection opened;
- on a phone, the Épure navigation bar offers the **Previous / Next** buttons of the format, within thumb's reach.

For a theme, `course_get_format($course)->get_resume($userid)` returns where a user left off (address, name of the
section and of the subsection), or `null`.

## Customisation

The look is defined in `styles.css` (classes `.gtabs`, `.gtabs-tab`, `.gtabs-active`). The template of the bar is
`templates/local/tabs.mustache` and can be overridden by a theme
(`theme/MYTHEME/templates/format_sectiontabs/local/tabs.mustache`). The scripts are AMD modules in `amd/src`
(`format_sectiontabs/tabs`, `format_sectiontabs/subtabs`).

## Colours

The colour of the active tab is chosen in this order:

1. the colour set in the **course** settings;
2. else, the colour set for **the whole site** (*Site administration → Plugins → Course formats → Tabs and section
   menu*);
3. else, the **theme colour**:
   - with **Épure**, its brand colour and the readable text colour on it (`--epure-brand`, `--epure-on-brand`),
     which follow its dark mode, the user's display preferences and company colours (IOMAD);
   - with another theme (Boost, Moove, Classic…), its "brand colour" setting (`brandcolor`), else the Moodle blue
     `#0f6cbf`; the text colour is then chosen automatically to stay readable.

By default, the underline of the active tab is the tab colour, darkened. With Épure, the tabs also use its corners,
borders and focus colour.

## Accessibility

Neutral colours follow the light or dark mode of the theme (Bootstrap colour variables, for example the dark mode
of Moove).

Checked with axe-core (WCAG 2.1 / 2.2 level AA), with the keyboard and with the attributes read by screen readers:

- The text colour of the active tab (white or black) is chosen automatically to guarantee enough contrast,
  whatever the colour chosen.
- Hidden or unavailable tabs have a contrasting colour and a dotted outline; screen readers announce "hidden from
  students", "not available" or "opens in a new window".
- The tab bar and the left menu are named navigation regions; the displayed section is marked (`aria-current`).
- Subsection tabs follow the WAI-ARIA tabs pattern: arrows, Home and End to change tab, a single Tab key press to
  enter and leave the list.
- The keyboard focus is clearly visible; animations are turned off when the user asks for it.
- Each subsection tab is linked to its content (`role="tabpanel"`, `aria-labelledby`).
- When a page is opened from a tab, the keyboard goes on from the tabs, not from the top of the page.
- In Windows contrast themes (forced colours), the active tab and the selected subsection tab take the system
  highlight colour.
- Long section names wrap and the tab grows, instead of being cut on one line.
- In the Moodle 5.3 dark mode, the progress check mark uses the readable success colour of Bootstrap.

## Security

- Section and tab names go through `format_string()` and attributes are escaped.
- Web addresses of custom tabs must start with `http://` or `https://` and are cleaned (`PARAM_URL`).
- Colours are validated (hexadecimal code); an invalid value is replaced by the default colour.
- No hidden or restricted section ("hide entirely") appears for a user who cannot see it.
- The plugin adds no web service. The only personal data: two user preferences per course for "Resume where I left
  off" (last section opened, last subsection opened), declared to the Moodle privacy API and exported with the
  user's data.

## Automated tests

- **PHPUnit** (`tests/`): colours, custom tabs, sections without a tab, course form, page data (tabs, hidden
  sections, subsection tabs, previous / next, progress, resume), privacy, course duplication, first paint on the
  tabs.
- **Behat** (`tests/behat/sectiontabs.feature`): navigation with tabs, menu and previous / next, subsection tabs,
  progress check marks, resume link, custom tabs and alert, accessibility check (axe).

## Releasing a new version (maintainer)

Continuous integration (GitHub Actions) checks every push: PHP syntax, Moodle coding rules (moodle-cs),
`version.php` and language files (same strings in English and French, in alphabetical order), JavaScript and CSS
(ESLint, Stylelint, up-to-date AMD build files), then runs the PHPUnit and Behat tests on Moodle 4.5 (PostgreSQL 16)
and Moodle 5.3 (PostgreSQL 17) with [moodle-plugin-ci](https://github.com/moodlehq/moodle-plugin-ci).

To release a version:

1. In `version.php`, increase `$plugin->version` (YYYYMMDDXX) and `$plugin->release` (for example `1.2`);
   `$plugin->maturity = MATURITY_STABLE` for a stable version (else the release is marked as a pre-release).
2. Add a `## 1.2` section at the top of `CHANGES.md`: it is used as the release notes.
3. Push to `main`, then in GitHub: **Actions → Release → Run workflow**.
   (Alternatively, push a `v1.2` tag, which must match `$plugin->release`.)

The workflow runs the checks again, unless the CI already passed on the same content (for example on the
pull request just merged), creates the `v1.2` tag, builds `format_sectiontabs_1.2.zip` (folder
`sectiontabs/`, without the `.github` folder) and publishes the release with this zip and the notes from
`CHANGES.md`. It refuses to publish an existing version again.

## Licence

GNU GPL v3 or later: see [LICENSE](LICENSE).
