# RitePlain Extension for VS Code

RitePlain markup language support for Visual Studio Code.

## Features

- Syntax highlighting for RitePlain markup
- Snippets for common RitePlain elements
- Commands for inserting RitePlain syntax elements
- Keyboard shortcuts for common operations

## Syntax Elements

### Headings

```
# Heading Level 1
## Heading Level 2
### Heading Level 3
```

### Bold Text

```
[[Bold Text]]
```

### Lists

Unordered list (bullet points):

```
* Item 1
* Item 2
** Nested Item
```

Ordered list (numbered):

```
. Item 1
. Item 2
.. Nested Item
```

### Links

```
link:https://example.com
link:https://example.com[Link Text]
```

### Images

```
image::slot-1
image::slot-1[Caption]
image::slot-1[Caption, size=small]
```

### YouTube Videos

```
video::VIDEO_ID
video::VIDEO_ID[Caption]
```

### Supplements (Notes)

```
|This is a supplemental note.
```

### Horizontal Rule

```
---
```

## Keyboard Shortcuts

- `Cmd+1` / `Ctrl+1`: Insert Heading 1
- `Cmd+2` / `Ctrl+2`: Insert Heading 2
- `Cmd+3` / `Ctrl+3`: Insert Heading 3
- `Cmd+Shift+B` / `Ctrl+Shift+B`: Insert Bold
- `Cmd+Shift+8` / `Ctrl+Shift+8`: Insert Unordered List
- `Cmd+Shift+.` / `Ctrl+Shift+.`: Insert Ordered List
- `Tab`: Increase List Level (on other lines, works as the normal Tab)
- `Shift+Tab`: Decrease List Level (removes the list marker at the top level; on other lines, works as the normal Shift+Tab)
- `Enter` (on a list line): Continue the list with the same marker on the next line (on an empty list item, removes the marker instead)
- `Cmd+Shift+L` / `Ctrl+Shift+L`: Insert Link
- `Cmd+Shift+I` / `Ctrl+Shift+I`: Insert Image
- `Cmd+Shift+V` / `Ctrl+Shift+V`: Insert YouTube Video
- `Cmd+Shift+\` / `Ctrl+Shift+\`: Insert Supplement
- `Cmd+Shift+-` / `Ctrl+Shift+-`: Insert Horizontal Rule

## Requirements

- VS Code 1.60.0 or higher

## Extension Settings

This extension contributes the following settings:

* `riteplain.enableFormatting`: Enable/disable auto-formatting for RitePlain files

## Release Notes

### 0.2.1

- Fixed: "RitePlain: Insert Image" in the Command Palette did not work
- Fixed: `Ctrl+Shift+I` / `Ctrl+Shift+V` shortcuts did not work on Windows/Linux
- Fixed: `Tab` / `Shift+Tab` did nothing on non-list lines
- Fixed: `Tab` could not move between snippet placeholders or accept suggestions
- Updated development dependencies to address security advisories

### 0.2.0

Initial release of RitePlain extension.
