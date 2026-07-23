# Motion System

**Project:** Project Phoenix  
**Client:** DevClub  
**Document:** 08-motion-system.md  
**Version:** 1.0

---

# Purpose

Motion is part of the user experience.

Animations should never exist to make the website "look cool".

Every movement must improve understanding, reinforce hierarchy, create delight or guide attention.

Motion is communication.

Not decoration.

---

# Motion Philosophy

The website should feel alive.

Never static.

Never chaotic.

Every interaction should feel intentional.

The user should subconsciously notice quality, not animation.

Good motion is almost invisible.

---

# Motion Principles

## Motion Has Purpose

Every animation must answer at least one question:

- What changed?
- Where should I look?
- What can I interact with?
- What happened?
- What should I do next?

If an animation answers none of these questions, remove it.

---

## Motion Supports Storytelling

Motion should reinforce the narrative.

The page should feel like one continuous experience.

Not isolated sections.

The scroll itself becomes the storytelling mechanism.

---

## Motion Creates Hierarchy

The eye naturally follows movement.

Use motion to emphasize importance.

Never animate secondary content before primary content.

---

## Motion Creates Feedback

Every interaction deserves a response.

Hover.

Click.

Focus.

Loading.

Success.

Error.

Everything responds.

Nothing feels dead.

---

# Motion Categories

## Narrative Motion

Purpose:

Guide the story.

Examples:

- Hero reveal
- Section transitions
- Timeline progression
- Learning journey
- Success stories

Narrative motion is slow, elegant and meaningful.

---

## Functional Motion

Purpose:

Explain interface changes.

Examples:

- Opening menus
- Accordions
- Tabs
- Navigation
- Drawers
- Dialogs

Fast.

Predictable.

Clear.

---

## Ambient Motion

Purpose:

Create atmosphere.

Examples:

- Floating particles
- Slow gradients
- Subtle background movement
- Mouse lighting
- Mesh animations

Must never distract.

Ambient motion is almost invisible.

---

## Feedback Motion

Purpose:

Acknowledge user actions.

Examples:

- Hover
- Press
- Ripple
- Success
- Validation
- Copy confirmation

Every action receives a reaction.

---

## Scroll Motion

Purpose:

Transform scrolling into storytelling.

Examples:

- Progressive reveals
- Sticky sections
- Image transitions
- Timeline animations
- Progress indicators

Scrolling should feel rewarding.

---

## Cursor Motion

Purpose:

Increase immersion.

Examples:

- Soft spotlight
- Magnetic buttons
- Card tilt
- Cursor trails (very subtle)
- Dynamic highlights

Never replace the default cursor.

Never reduce usability.

---

## Loading Motion

Purpose:

Reduce perceived waiting time.

Examples:

- Skeletons
- Progressive loading
- Fade-in content
- Image placeholders

Never show empty screens.

---

# Motion Hierarchy

Motion has priority levels.

## Level 1

Critical

Navigation

Dialogs

Forms

Menus

---

## Level 2

Content

Cards

Images

Sections

Components

---

## Level 3

Ambient

Backgrounds

Particles

Gradients

Decorations

Critical interactions always have priority.

---

# Animation Timing

Fast

100–180ms

Hover

Buttons

Micro feedback

---

Medium

200–350ms

Cards

Modals

Menus

Navigation

---

Slow

400–700ms

Hero

Storytelling

Large transitions

Never exceed 1000ms without a storytelling reason.

---

# Easing Philosophy

Avoid linear animations.

Use easing that feels natural.

Animations should accelerate gently.

Slow before stopping.

Never snap.

Never feel robotic.

---

# Scroll Philosophy

Users should discover content.

Never dump everything on the screen.

Scrolling reveals.

Scrolling rewards.

Scrolling teaches.

---

# Hero Motion

The Hero section is the emotional hook.

Motion should communicate confidence.

Recommended sequence:

Background appears.

Headline fades upward.

Supporting text follows.

CTA appears.

Visual element enters last.

Never animate everything simultaneously.

---

# Section Transitions

Every section should feel connected.

Techniques:

Fade

Slide

Mask Reveal

Scale

Parallax

Sticky transitions

Avoid hard cuts.

---

# Card Motion

Cards should feel responsive.

Hover:

Slight elevation.

Subtle border enhancement.

Soft lighting.

Optional 3D tilt.

Never exaggerated.

---

# Button Motion

Buttons should feel alive.

Hover:

Brightness adjustment.

Elevation.

Soft scaling.

Background transition.

Click:

Quick compression.

Immediate recovery.

The response must feel tactile.

---

# Navigation Motion

Navigation should always feel stable.

Header:

Smooth appearance.

Sticky transitions.

Logo consistency.

Menu opening:

Fast.

Minimal.

Readable.

---

# Typography Motion

Typography should never jump.

Use:

Fade

Mask Reveal

Word Reveal

Line Reveal

Avoid:

Bounce.

Elastic.

Rotation.

Overly playful effects.

---

# Image Motion

Images should load progressively.

Support:

Zoom reveal.

Parallax.

Mask reveal.

Depth.

Images should feel integrated into the story.

---

# Video Motion

Videos should autoplay silently only when they reinforce the story.

Never autoplay long videos.

Avoid unexpected sound.

---

# Background Motion

Backgrounds should breathe.

Subtle gradients.

Slow mesh movement.

Soft lighting.

Noise textures.

Nothing distracting.

---

# Motion Density

Not every section should animate.

Moments without motion increase the impact of animated moments.

Contrast creates rhythm.

---

# Accessibility

Respect prefers-reduced-motion.

When enabled:

Disable parallax.

Disable large transitions.

Keep functional feedback.

Preserve usability.

Accessibility always wins.

---

# Performance Rules

Animations must maintain 60 FPS.

Prefer:

transform

opacity

Avoid:

top

left

width

height

Heavy filters.

Large repaints.

Motion should never compromise performance.

---

# Recommended Technologies

Framework:

Framer Motion

Scroll:

GSAP ScrollTrigger (only where necessary)

CSS:

Native transitions

Transform

Opacity

Avoid excessive dependencies.

---

# Motion Anti-Patterns

Never animate every component.

Never animate on every scroll pixel.

Never delay usability.

Never block interaction.

Never create motion sickness.

Never use animation as decoration.

Never use inconsistent timings.

Never mix different animation styles.

---

# AI Motion Rules

When generating animations:

Every animation needs a purpose.

Prefer subtlety.

Respect hierarchy.

Respect accessibility.

Optimize performance.

Reuse existing motion patterns.

Never invent new animation styles without updating this document.

---

# Motion Quality Checklist

Before approving an animation:

- Does it improve understanding?
- Does it guide attention?
- Is it performant?
- Is it accessible?
- Is it subtle?
- Does it feel premium?
- Does it reinforce the story?
- Would the experience become worse without it?

If the answer is "No",

remove the animation.

---

# Final Principle

Motion should make users feel that the interface understands them.

It should never ask for attention.

It should quietly elevate every interaction and transform navigation into an experience.