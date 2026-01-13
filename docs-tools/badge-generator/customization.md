---
sidebar_position: 3
title: Customization
description: Creating custom badge designs
---

# Badge Customization

Create custom badge designs that match your conference branding.

## Custom Templates

### Creating a New Template

1. Start from an existing template or blank canvas
2. Define badge dimensions
3. Add design elements
4. Configure data fields
5. Save your template

### Template Structure

Templates consist of:

- **Layout** - Size, orientation, margins
- **Elements** - Text, images, shapes
- **Data Fields** - Dynamic content placeholders
- **Styles** - Colors, fonts, effects

## Design Elements

### Text Elements

Add text with:

- Font selection
- Size and weight
- Color
- Alignment
- Position

### Image Elements

Include:

- Logos
- Flags
- Photos
- Decorative graphics

### Shapes

Add visual elements:

- Rectangles
- Lines
- Borders
- Background colors

## Data Fields

### Available Fields

Use placeholders for dynamic content:

```
{{name}}        - Participant name
{{country}}     - Country assignment
{{committee}}   - Committee name
{{role}}        - Role (Delegate, Chair, etc.)
{{delegation}}  - Delegation/organization
{{photo}}       - Participant photo
```

### Conditional Fields

Show content conditionally:

```
{{#if role == "Chair"}}
  {{role}}
{{/if}}
```

## Styling Options

### Fonts

Choose from available fonts:

- Sans-serif options for modern look
- Serif options for traditional feel
- System fonts for reliability

### Colors

Define colors using:

- Hex codes (#3D7DD2)
- RGB values
- Named colors

### Effects

Apply visual effects:

- Shadows
- Borders
- Rounded corners
- Transparency

## Export Settings

### Print Setup

Configure for printing:

- Page size (A4, Letter, etc.)
- Badges per page
- Cut marks
- Bleed area

### Quality Settings

- Resolution (300 DPI recommended)
- Color profile (CMYK for professional printing)
- File format (PDF preferred)

## Best Practices

:::tip Design Tips
- Keep text readable (minimum 8pt font)
- Use high-contrast colors
- Include conference branding consistently
- Test print before mass production
- Consider accessibility (colorblind-friendly)
:::

## Saving and Sharing

### Save Template

1. Click "Save Template"
2. Name your template
3. Choose visibility (personal/shared)
4. Save

### Sharing Templates

Share with your team:

1. Select template
2. Click "Share"
3. Copy link or invite by email
