# Animation Library

**Project:** Project Phoenix  
**Client:** DevClub  
**Document:** 14-animation-library.md  
**Version:** 1.0

---

# Purpose

This document defines every animation available for the DevClub website.

Unlike the Motion System, which explains the philosophy behind motion, this document acts as the implementation catalog.

Every animation should come from this library.

Do not invent new animations unless absolutely necessary.

Consistency creates polish.

---

# Animation Philosophy

Animations should never exist to entertain.

They exist to:

Guide.

Explain.

Reward.

Connect.

Support storytelling.

The best animation is the one users don't consciously notice.

---

# Animation Categories

The animation library is divided into eight categories.

```
Entrance

Exit

Scroll

Hover

Click

Navigation

Ambient

Feedback
```

Every animation belongs to one of these categories.

---

# Entrance Animations

Used when content enters the viewport.

Purpose:

Guide visual hierarchy.

Never animate everything simultaneously.

---

## Fade Up

Use for:

Paragraphs

Buttons

Cards

Lists

Behavior:

Opacity: 0 → 100%

TranslateY: 24px → 0

Duration:

450ms

Delay:

40–80ms between siblings

---

## Fade Down

Use only when content naturally comes from above.

Examples:

Navigation

Dropdowns

Tooltips

Avoid using throughout the page.

---

## Fade Left

Ideal for split layouts.

Image on one side.

Text on the other.

Creates directional flow.

---

## Fade Right

Same philosophy.

Use sparingly.

---

## Scale Reveal

Use only for:

Dialogs

Featured cards

Images

Behavior:

Scale:

0.96 → 1

Opacity:

0 → 1

Purpose:

Create focus.

---

## Mask Reveal

Preferred for:

Large headings.

Hero titles.

Quotes.

Images.

Text should appear as if being uncovered.

Never as if flying.

---

# Exit Animations

Everything that enters should leave gracefully.

Examples:

Menus.

Dialogs.

Toasts.

Dropdowns.

Exit duration should always be faster than entrance.

---

# Scroll Animations

The heart of the experience.

---

## Progressive Reveal

Every section reveals itself naturally.

Recommended order:

Headline

↓

Description

↓

Visual

↓

CTA

Always maintain hierarchy.

---

## Sticky Story

Large sections remain fixed while content changes.

Perfect for:

Learning Roadmap

Transformation Journey

Career Timeline

Community

---

## Timeline Growth

Timeline line draws itself.

Nodes illuminate progressively.

Completed steps become brighter.

Future steps remain subtle.

---

## Number Counter

Use for:

Statistics.

Community numbers.

Projects.

Students.

Rules:

Run once.

Never restart.

Never loop.

---

## Parallax Layers

Background layers move at different speeds.

Depth only.

Not spectacle.

Maximum movement:

12%

---

## Section Transition

Sections should blend naturally.

Recommended techniques:

Opacity.

Translate.

Mask.

Blur.

Never abrupt cuts.

---

# Hover Animations

Hover communicates possibility.

Never surprise.

---

## Primary Button

Hover:

Elevation.

Brightness.

Shadow.

Background transition.

Cursor attraction.

---

## Secondary Button

Subtle border enhancement.

Background opacity.

No aggressive scaling.

---

## Card Lift

Hover:

TranslateY:

-6px

Shadow increases.

Border becomes visible.

Image zoom:

1.02

---

## Image Zoom

Maximum scale:

1.05

Never exceed.

Images should feel premium.

Not playful.

---

## Border Glow

Soft accent border appears.

No neon.

Very low opacity.

---

## Icon Movement

Small directional movement.

Maximum:

4px

Examples:

Arrow.

Chevron.

External Link.

---

# Click Animations

Every click deserves confirmation.

---

## Press

Scale:

1 → 0.98

Duration:

100ms

Recovery:

140ms

Creates tactile sensation.

---

## Ripple

Optional.

Very subtle.

Only on primary buttons.

---

## Toggle

Smooth.

Never instant.

Examples:

Switch.

Accordion.

Checkbox.

---

# Navigation Animations

---

## Sticky Navbar

Transparent

↓

Blur

↓

Surface

↓

Border

↓

Shadow (minimal)

All progressively.

---

## Mobile Menu

Background fades.

Menu slides.

Items appear with stagger.

Close animation mirrors opening.

---

## Active Navigation

Underline grows.

Opacity changes.

No dramatic movement.

---

# Ambient Animations

Ambient motion creates atmosphere.

Not interaction.

---

## Floating Objects

Very slow.

Organic.

Never repetitive.

Never synchronized.

Examples:

Geometric shapes.

UI previews.

Icons.

---

## Gradient Movement

Background gradient moves almost imperceptibly.

Cycle:

20–40 seconds.

Purpose:

Prevent static backgrounds.

---

## Mesh Animation

Subtle animated mesh.

Low opacity.

Only Hero and CTA.

---

## Noise

Animated grain.

Very subtle.

Almost invisible.

Adds texture.

---

## Spotlight

Mouse-controlled radial light.

Opacity below 15%.

Only on desktop.

---

# Feedback Animations

---

## Success

Checkmark.

Scale.

Fade.

Soft color transition.

---

## Error

Small shake.

Never exaggerated.

Maximum:

6px

---

## Loading

Prefer:

Skeleton.

Blur-up.

Progressive reveal.

Avoid spinning loaders.

---

## Toast

Slides upward.

Fades.

Auto dismiss.

Users can manually close.

---

# Hero Animation Sequence

Recommended order.

```
Background

↓

Navigation

↓

Headline

↓

Description

↓

CTA

↓

Visual

↓

Ambient Motion
```

Never animate all simultaneously.

---

# Scroll Story Sequence

Every section follows the same pattern.

```
Enter

↓

Explain

↓

Interact

↓

Conclude

↓

Lead to Next Section
```

The transition between sections should feel invisible.

---

# Animation Timing

Micro

100–180ms

Hover

Feedback

---

Small

200–350ms

Cards

Navigation

Buttons

---

Medium

350–550ms

Sections

Images

Hero Content

---

Large

600–900ms

Storytelling

Timelines

Scene Changes

---

Never exceed one second.

---

# Easing

Recommended curves.

Ease Out

Most interactions.

Ease In Out

Transitions.

Custom Spring

Buttons.

Cards.

Avoid Linear.

Everything should feel natural.

---

# Performance Rules

Always animate:

Opacity.

Transform.

Never animate:

Width.

Height.

Top.

Left.

Margin.

Complex filters.

Heavy shadows.

---

# Accessibility

Respect prefers-reduced-motion.

Disable:

Parallax.

Large transitions.

Floating elements.

Keep:

Hover.

Focus.

Feedback.

Accessibility takes priority over aesthetics.

---

# AI Rules

When implementing animations:

Choose from this library.

Never invent new animation styles.

Respect timing.

Respect hierarchy.

Respect accessibility.

Respect performance.

If a new animation is required,

document it before implementation.

---

# Animation Checklist

Before shipping:

✓ Does this animation have purpose?

✓ Does it improve hierarchy?

✓ Is it subtle?

✓ Does it support the story?

✓ Is it performant?

✓ Is it accessible?

✓ Does it feel premium?

If not,

remove it.

---

# Final Principle

The user should never remember a specific animation.

They should remember that the website felt incredibly fluid, polished and alive.

Animation is not decoration.

It is part of the language of the product.