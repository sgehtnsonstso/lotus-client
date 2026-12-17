# Lotus Client · Changelog

[Deutsch](../../CHANGELOG.md) · [English](../../docs/en/CHANGELOG.md) · [Français](../../docs/fr/CHANGELOG.md) · [Español](../../docs/es/CHANGELOG.md) · [Italiano](../../docs/it/CHANGELOG.md) · [Português](../../docs/pt/CHANGELOG.md) · [Polski](../../docs/pl/CHANGELOG.md) · [Русский](../../docs/ru/CHANGELOG.md)

[Known issues](KNOWN_ISSUES.md)

## 1.8.17

### Update locks by game profile

- The lock beside the checkbox protects the addon and its modules, even after a restart.
- Automatic and bulk updates silently skip locked addons. When you update one manually, a dialog explains how to unlock it.
- Release notes and known issues are now available in all eight app languages.

## 1.8.16

### Localization

- Renamed the calendar category “WoW events” to “Upcoming events”.
- Wowhead article links and full-text retrieval now follow the news feed language.

### Lotus Connect

- Added alternative download sources from linked project pages.
- Limited cache sizes for API responses, icons and item data.

## 1.8.15

### Localization

- Improved news languages and article diagnostics.
- Fixed category dropdown.
- Improved language-aware news loading.
- Removed achievement points from character header.
- Merged duplicate calendar events.

## 1.8.14

### Localization

- Improved translations and language fallbacks.

## 1.8.13

### Event calendar

- Complete, reopen or delete selected events together.
- Completed events below the calendar, consistent selection and deletion confirmation.

### Warcraft Logs

- Search above the character and guild switch, with a Lotus-style spell filter.

### Fixes

- Fixed TypeScript types for the cast timeline.

## 1.8.12

### Lotus Studio

- Event calendar
- Favorites
- Warcraft Logs
- Mythic+

## 1.8.11

### Lotus Companion

- Inventory, bank and currencies sync from local saves even when WoW is closed.

## 1.8.10

### Performance

- Improved disk space checks, recovery and error logging.

### Theme

- Compact pagination and consistent gear styling for items, bank, inventory, currencies, raids and Mythic+. Gold is not clickable.

### Armory

- Central item resolver with Wowhead tooltips, icons, quality colors and Blizzard fallback; expanded trinket tooltips.

### Warcraft Logs

- Raid difficulty in the top bar; duration and date for the best parse; fight history scrolls with the page.
- Simplified Mythic+ group cards, dynamic dialog height; Enter submits character search in Mythic+ and Warcraft Logs.

## 1.8.9

### Performance

- Not enough disk space
- Installation failed

### Theme

- Inventory and bank with revised pagination and direct page entry.

## 1.8.8

### Performance

- Reduced blur and background effects; API read cache with request coalescing and expiry.
- Removed periodic game process polling; necessary safety checks remain.

### Addon updates

- Automatic updates use stable releases and recognize version names with profile suffixes.

### Design and interaction

- Search fields with a consistent single border.
- News cards and character lists show the grabbing cursor only during actual dragging.
- Inventory and bank with revised pagination and direct page entry.

### Armory and Companion

- Achievement cards show points; existing achievement names from the API are reused.
- Gold and all currencies in equal-sized responsive tiles.
- Currencies open Wowhead with an external link icon and item hover styling; name search as fallback.

### Warcraft Logs

- Revised difficulty filters and fight labels; gateway update required.

## 1.8.7

### Performance

- Reduced blur effects and fixed backgrounds.

### Addon updates

- Automatic updates use stable releases only and recognize profile suffixes.

### Warcraft Logs

- Server-side filtering and display for Normal, Heroic and Mythic.

## 1.8.6

### Theme

- Inventory and bank use the same hover and focus style as equipment.

### Lotus Connect

- Removed the API settings button from Discover; Lotus Connect is unchanged.

## 1.8.5

### Theme

- Compact, unified menus, dialogs, search fields and selection states; improved light mode and theme colors.

### Armory

- Favorites with faction filter, drag and drop, region, realm or ruleset and active specialization.
- Transmog data in tooltips, direct Wowhead links for items and achievements; no embedded item pages.

### Talent calculator

- Class icons, compact build statistics and vertical talent order with themed scrollbar.

### Lotus Studio

- Open layout, shared toolbars and revised realm selection; event calendar removed.

### Lotus Companion

- Own characters with saved order, faction filter, region and realm or ruleset; compact character view.

### Library

- Bulk updates, addon counts and game status display revised.

## 1.8.4

### Theme

- Higher contrast for text, search, links and status in light mode.
- All dialogs now share the addon window’s headers, scrollbars and close buttons.
- Unified design system for pop-ups, menus, buttons and Studio; press animations and pill shapes fixed.
- New optional Azeroth theme inspired by the WoW interface.

### Lotus Companion

- Save, switch and remove multiple local characters; full names, portraits and race icons.
- Compact inventory and bank with icons and WoW tooltips; gold, silver, copper and reputation standings with progress.

### Armory

- Compact profile header, automatic armory matching, achievement search and profession progress.

### Talent calculator

- Retail and Forever: native talent trees, rank tooltips, choice nodes, prerequisites and build stats with talent icons.
- Talent translations load without hovering; free planning and save/load actions removed.

### Lotus Studio

- Simplified event calendar; Battle.net OAuth removed from character view; Mythic+ and Warcraft Logs remain separate.

### Library

- Addon counts aligned with the library list; enabled and total addons replace local and managed.

## 1.8.3

### Lotus Connect

- Lotus Connect with a preconfigured worker URL; custom API configuration remains optional.

### Armory

- Talent trees, compact stats and PvP views, character favorites and revised portraits.
- Achievement dialogs with criteria, completion status and duplicate removal; item tooltips with WoW colors.

### Lotus Studio

- New Studio navigation with Armory, characters, calendar, talent calculator, Mythic+ and Warcraft Logs.
- Mythic+ with dungeon images, rating, best runs, timing and past seasons; revised Warcraft Logs display and diagnostics.

### Lotus Companion

- Local character dashboard with bags, bank, reputation, currencies and gold; improved automatic Armory matching and icon resolution.
- Companion installation and updates in the client; custom addon icon and description.

### Talent calculator

- Native Retail and Forever talent planning with points, prerequisites, tooltips and save/load; Retail talent code import/export.

### Hub

- Booty Bay Broker embedded in Hub with browser fallback.

### Interface and fixes

- Revised realm picker, calendar, talent layout, hover colors, localization and download fallbacks; TypeScript build fixes.

## 1.8.2

### Armory

- Primary stats
- Defense
- Hero talents

### Lotus Studio

- Talent planner
- Event calendar
- Auction house

## 1.8.1

### Lotus Studio

- Talent planner
- API status

## 1.8.0

### Lotus Studio

- Addon presets
- Backups
- Automatic updates
- GitHub
- Characters
- Weekly tracker
- Event calendar
- Talent planner
- Warcraft Logs
- Mythic+
- Auction house
- Loot browser

### Hub

- Compare
- Waypoints
- Unread
- Favorites

## Earlier releases at a glance

## 1.7.1

- Character favorites with realm and region

## 1.7.0

- Hub opens on the armory

## 1.6.162

- Reordered portal tabs

## 1.6.161

- Portal map with version selector

## 1.6.160

- Character overview in profiles

## 1.6.159

- Realm types from Blizzard

## 1.6.158

- Compact cards and item tooltips

## 1.6.157

- Blizzard data and realm list

## 1.6.156

- Shared local SimC engine

## 1.6.155

- Unified search and API diagnostics

## 1.6.154

- Prepared SimC installation

## 1.6.153

- Shorter API waits

## 1.6.152

- Isolated CurseForge cache errors

## 1.6.151

- Renamed to Lotus Client

## 1.6.150

- Fixed closing after confirmation

## 1.6.149

- Exit warning during updates

## 1.6.148

- Personal API key optional

## 1.6.147

- Built-in armory for Retail and Forever

## 1.6.146

- Official WoW armory

## 1.6.145

- Version-specific Forever import

## 1.6.144

- Separate simulation paths

## 1.6.143

- ZIP limit raised to 2 GiB

## 1.6.142

- Exit confirmation

## 1.6.141

- Color-coded download controls

## 1.6.140

- Install status on buttons

## 1.6.139

- Filter for current game versions

## 1.6.138

- Live search after 300 ms

## 1.6.137

- Back navigation in addon details

## 1.6.136

- In-app CurseForge links

## 1.6.135

- Persistent status indicator

## 1.6.134

- Duplicate install detection

## 1.6.133

- Bulk update progress

## 1.6.132

- Combined list refresh and update check

## 1.6.131

- Refresh indicator

## 1.6.130

- Library refresh after uninstall

## 1.6.129

- Article and CurseForge links

## 1.6.128

- Distinct news link styling

## 1.6.127

- Fixed outdated reference

## 1.6.126

- Install history in download manager

## 1.6.125

- Pause, resume and cancel downloads

## 1.6.124

- Download manager with addon icons

## 1.6.123

- Official GitHub project links

## 1.6.122

- Version-aware update buttons

## 1.6.121

- Consistent addon and news dialogs

## 1.6.120

- Wowhead article processing

## 1.6.119

- English Wowhead fallback

## 1.6.118

- Wowhead RSS follows app language

## 1.6.117

- Source-specific article detection

## 1.6.116

- Consistent article metadata

## 1.6.115

- In-app article reader

## 1.6.114

- Visible footer for top stories

## 1.6.113

- Article link in top stories

## 1.6.112

- Consistent article links

## 1.6.111

- Comma after weekday

## 1.6.110

- Date without extra period

## 1.6.109

- Consistent German date format

## 1.6.108

- Removed collapse control

## 1.6.107

- Unified navigation bar

## 1.6.106

- Faded scroll edges

## 1.6.105

- Clearer error messages

## 1.6.104

- Consistent search bars

## 1.6.103

- Dedicated date button

## 1.6.102

- Top stories in a 3×2 grid

## 1.6.101

- News cards or list

## 1.6.100

- Last seven days by default

## 1.6.99

- Top stories limited to fixes

## 1.6.98

- Official Icy Veins feed

## 1.6.97

- All sources enabled by default

## 1.6.96

- Reordered news categories

## 1.6.95

- Stable navigation arrows

## 1.6.94

- Horizontal news scrolling

## 1.6.93

- Left-aligned news cards

## 1.6.92

- Empty categories hidden

## 1.6.91

- Separated general news

## 1.6.90

- Single-line news categories

## 1.6.89

- Fixed grid height across pages

## 1.6.88

- All notices last three seconds and pause on hover

## 1.6.87

- Three seconds for regular notices

## 1.6.86

- Download bars on addon cards

## 1.6.85

- Progress at the bottom of cards

## 1.6.84

- One update check per profile load

## 1.6.83

- Grouped addon versions

## 1.6.82

- Version selection menus

## 1.6.81

- Clickable titles and direct Forever launch

## 1.6.80

- Delete addon folders permanently and keep settings

## 1.6.79

- Filtered multi-selection

## 1.6.78

- Updated addon actions and links

## 1.6.77

- Log follows the theme

## 1.6.76

- Profile details and installation log

## 1.6.75

- Top stories from multiple sources

## 1.6.74

- Version search with game filter

## 1.6.73

- Pre-install TOC check

## 1.6.72

- Adjusted error visibility

## 1.6.71

- Removed separate guides tab

## 1.6.70

- Grouped classes and specializations

## 1.6.69

- Compact error notices

## 1.6.68

- Collapsible recommendations and top stories

## 1.6.67

- Removed extra RSS text

## 1.6.66

- More Wowhead URLs

## 1.6.65

- Icy Veins class links

## 1.6.64

- Direct Forever links to Icy Veins

## 1.6.63

- Removed CurseForge from portal

## 1.6.62

- Direct guide links

## 1.6.61

- Professions submenu

## 1.6.60

- Classes and specializations submenu

## 1.6.59

- Borderless card icons

## 1.6.58

- Top stories without thumbnails

## 1.6.57

- Taller news cards

## 1.6.56

- Clicks only toggle selection in selection mode

## 1.6.55

- Smoother page transitions

## 1.6.54

- Page navigation for top stories

## 1.6.53

- Compact refresh button

## 1.6.52

- More top stories

## 1.6.51

- Three-column recommendations

## 1.6.50

- Up to six distinct top stories

## 1.6.49

- More interface translations

## 1.6.48

- Settings search

## 1.6.47

- More news sources and source filters

## 1.6.46

- News grouped by topic

## 1.6.45

- Independent library and discovery searches

## 1.6.44

- Install selected version

## 1.6.43

- Stacked notices and Wago matching

## 1.6.42

- Local activation status

## 1.6.41

- Adaptive module menu width

## 1.6.40

- Consistent module menus

## 1.6.39

- Module menus open up or down as space allows

## 1.6.38

- Full-card artwork for recommendations

## 1.6.37

- Standard recommendation layout

## 1.6.36

- Compact recommendations and API setup

## 1.6.35

- Toggleable selection bar

## 1.6.34

- Library view switcher

## 1.6.33

- Six random compatible addons

## 1.6.32

- Alphabetical list

## 1.6.31

- Compact transparent filters

## 1.6.30

- Optional minimization

## 1.6.29

- Download and error log

## 1.6.28

- Sticky search and selection bars

## 1.6.27

- Consistent details dialog

## 1.6.26

- Visible checkboxes

## 1.6.25

- Dimmed unselected addons

## 1.6.24

- Collapsible main categories

## 1.6.23

- Selection at top right

## 1.6.22

- Short descriptions in compact view

## 1.6.21

- CurseForge links in all views

## 1.6.20

- Smaller addon cards

## 1.6.19

- Separate home sections

## 1.6.18

- Download sources in the library

## 1.6.17

- Category tags in the library

## 1.6.16

- Filtered bulk installation

## 1.6.15

- Bulk updates and installation

## 1.6.14

- Additional hidden theme

## 1.6.13

- Alternative download page and queue

## 1.6.12

- Eleven scaling levels

## 1.6.11

- Settings and API key management

## 1.6.10

- Open game and addon folders

## 1.6.9

- Save and reset game profiles

## 1.6.8

- Live log search

## 1.6.7

- Validate GitHub archives and explain rejections

## 1.6.6

- Addon title beside the icon

## 1.6.5

- Stable titles on hover

## 1.6.4

- Larger settings text and separate release notes

## 1.6.3

- Removed extra borders

## 1.6.2

- Source matching via TOC

## 1.6.1

- Alternative Wago, WoWInterface and WowUp sources

## 1.6.0

- Official project links and version matching

## 1.5.9

- Compatible versions and ZIP/SHA-1 checks

## 1.5.8

- Consistent settings header

## 1.5.7

- HTTP 401 and 403 error handling

## 1.5.6

- Logged successful installs

## 1.5.5

- Active downloads in sidebar

## 1.5.4

- Limited concurrent API requests

## 1.5.3

- Sequential downloads

## 1.5.2

- Bulk actions for installed addons

## 1.5.1

- Revised uninstall dialog

## 1.5.0

- GitHub releases as a download source

## 1.4.26

- Click to open addon details

## 1.4.25

- Earlier version history

## 1.4.24

- Known issues and workarounds

## 1.4.23

- Release notes on first launch after updates

## 1.4.22

- Setup with API key validation

## 1.4.21

- Cards adapt to window width

## 1.4.20

- Auto-hide the right map sidebar

## 1.4.19

- Switched to WOWMAP.GG

## 1.4.18

- Replaced Forever map

## 1.4.17

- Interactive maps

## 1.4.16

- Adjusted dialog opacity

## 1.4.15

- Automatic GitHub download

## 1.4.14

- Adjusted background

## 1.4.10–1.4.13

- Compact addon details with authors and downloads

## 1.4.9

- Revised category selection

## 1.4.8

- Launch via Battle.net

## 1.4.6–1.4.7

- Update indicator and compact notices

## 1.4.5

- Built-in addon descriptions

## 1.4.0–1.4.4

- Consistent design and animations

## 1.3.x

- Wowhead news, profile filters and portal

## 1.2.x

- Custom interface and profile backgrounds

## 1.1.x

- CurseForge search and compatible addon versions

## 1.0.x

- WoW profile detection and addon management
