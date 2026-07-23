# Interaction Patterns

**Project:** Project Phoenix  
**Client:** DevClub  
**Document:** 13-interaction-patterns.md  
**Version:** 1.0

---

# Purpose

This document defines the interaction language of the DevClub website.

Interactions should never exist simply to impress.

Every interaction must improve understanding, reinforce hierarchy, encourage exploration or create delight.

Users should never think:

> "That animation is cool."

They should think:

> "This website feels incredibly polished."

The difference is subtle, but fundamental.

---

# Philosophy

Interactions should feel:

Responsive.

Elegant.

Natural.

Deliberate.

Invisible.

Every movement should have a reason.

---

# Interaction Principles

## Every Interaction Has Feedback

Nothing interactive should feel static.

Buttons respond.

Cards respond.

Navigation responds.

Images respond.

Forms respond.

Everything acknowledges the user.

---

## Motion Should Reduce Uncertainty

Interactions exist to answer questions.

What changed?

Where should I look?

What happened?

Can I click this?

Never leave users guessing.

---

## Physicality

The interface should feel physical.

Hover creates elevation.

Click creates compression.

Scrolling creates progression.

Depth creates realism.

Users should subconsciously feel that every object has weight.

---

# Mouse Interactions

## Cursor Lighting

When moving the cursor across large surfaces, a subtle radial light follows the pointer.

Purpose:

Increase immersion.

Create depth.

Guide attention.

Rules:

Very subtle.

No bright glow.

No dramatic spotlight.

Should disappear naturally.

---

## Magnetic Buttons

Primary buttons should slightly attract the cursor.

Movement should never exceed 8px.

The attraction should feel soft.

Not playful.

Purpose:

Increase perceived responsiveness.

---

## Card Tilt

Feature cards and project cards slightly rotate based on cursor position.

Maximum rotation:

3°

Maximum translation:

6px

Purpose:

Create depth.

Never distract.

---

## Interactive Borders

Cards should subtly illuminate their borders when hovered.

Border opacity increases.

Accent color becomes visible.

Purpose:

Communicate interactivity.

---

# Scroll Interactions

Scroll is the primary interaction of the website.

Scrolling should feel rewarding.

---

## Progressive Reveal

Content should never appear all at once.

Elements reveal progressively.

Order:

Headline

↓

Supporting text

↓

Visual

↓

CTA

Never reverse this hierarchy.

---

## Sticky Storytelling

Some sections remain fixed while content changes around them.

Ideal for:

Methodology.

Learning Journey.

Career Timeline.

Transformation.

Purpose:

Increase comprehension.

---

## Horizontal Scroll

Use only when storytelling requires comparison.

Examples:

Projects.

Technologies.

Student portfolios.

Rules:

Never replace vertical scrolling.

Should feel intuitive.

---

## Scroll Progress

Long storytelling sections should include subtle progress indicators.

Never use loud progress bars.

Prefer elegant indicators integrated into the layout.

---

# Hero Interactions

The Hero defines the first impression.

---

## Background Depth

Background reacts subtly to mouse movement.

Layers move independently.

Purpose:

Create immersion.

Movement should be almost imperceptible.

---

## Floating Elements

Small interface elements slowly float.

Never in repetitive loops.

Movement should appear organic.

---

## Scroll Indicator

Animated continuously.

Communicates:

"There is more below."

Should disappear after first scroll.

---

# Navigation Interactions

---

## Transparent Navigation

Initially transparent.

As users scroll:

Background blur increases.

Surface appears.

Shadow remains minimal.

Purpose:

Preserve immersion.

---

## Active Navigation

Current page receives subtle highlight.

Never oversized.

Never animated excessively.

---

## Mobile Menu

Slide smoothly.

Background fades.

Focus remains inside menu.

Closing should restore previous scroll position.

---

# Card Interactions

Cards are the primary storytelling component.

Every card responds.

---

## Hover

Elevation.

Border enhancement.

Soft shadow.

Subtle scaling (maximum 1.02).

Optional image zoom.

---

## Press

Quick compression.

Immediate recovery.

Creates tactile feeling.

---

## Focus

Keyboard focus should be highly visible.

Maintain accessibility.

---

# Project Showcase

Projects should feel interactive.

Hover reveals:

Technology stack.

Description.

Call-to-action.

Optional code preview.

Images should gently zoom.

---

# Timeline Interaction

Learning timeline grows while scrolling.

Completed steps illuminate.

Future steps remain subtle.

Users should feel progression.

---

# Statistics

Numbers animate only once.

Animation begins when entering viewport.

Never restart while scrolling.

Purpose:

Draw attention.

Not entertain.

---

# FAQ

Questions expand smoothly.

Only one item expanded by default.

Height animation should feel natural.

Chevron rotates consistently.

---

# CTA Interaction

Primary CTA is the most important interaction.

Hover:

Brightness.

Elevation.

Cursor attraction.

Click:

Compression.

Immediate feedback.

Loading state:

Spinner + text change.

Success:

Confirmation.

---

# Form Interaction

Inputs should feel supportive.

Focus:

Border accent.

Soft glow.

Label remains visible.

Validation:

Inline.

Immediate.

Positive.

Never wait until submission.

---

# Image Interaction

Images respond subtly.

Hover:

Zoom.

Parallax.

Mask reveal.

Never rotate.

Never bounce.

---

# Code Blocks

Code snippets should support interaction.

Examples:

Copy button.

Syntax highlighting.

Expandable sections.

Line highlighting.

Purpose:

Encourage exploration.

---

# Community Interaction

Community cards should feel alive.

Avatar overlap.

Hover reveals member information.

Discord preview reacts naturally.

Purpose:

Communicate activity.

---

# Microinteractions

Microinteractions create premium perception.

Examples:

Button ripple.

Icon rotation.

Checkbox animation.

Input success.

Accordion icon.

Navigation underline.

Tooltip appearance.

Toast notification.

Every microinteraction should last less than 250ms.

---

# Loading Patterns

Avoid spinners whenever possible.

Prefer:

Skeletons.

Progressive reveal.

Blur-up images.

Incremental rendering.

Loading should feel like progress.

---

# Empty States

Every empty state suggests an action.

Never display:

"No content."

Instead:

Explain.

Guide.

Encourage.

---

# Success Feedback

Users should always know when an action succeeded.

Examples:

Check icon.

Toast.

Soft animation.

Subtle color transition.

Never rely only on color.

---

# Error Feedback

Errors should reduce anxiety.

Explain:

What happened.

Why.

How to solve it.

Never blame the user.

---

# Accessibility

Every interaction must support:

Keyboard.

Touch.

Screen readers.

Reduced Motion.

Large hit areas.

No hover-only functionality.

Everything available on hover must also be accessible through focus.

---

# Performance

Interactions must never reduce responsiveness.

Target:

60 FPS.

GPU accelerated transforms.

Opacity.

Transform.

Avoid:

Layout recalculations.

Heavy blur.

Large shadows.

Complex SVG filters.

---

# Anti-Patterns

Never animate everything.

Never delay interaction.

Never create motion sickness.

Never hide navigation.

Never surprise users.

Never use interactions only for decoration.

Never block scrolling.

Never create interactions that compete for attention.

---

# AI Rules

When implementing interactions:

Every interaction must have purpose.

Prefer subtlety.

Reuse existing interaction patterns.

Respect accessibility.

Respect performance.

Never invent new interaction models without updating this document.

---

# Interaction Checklist

Before shipping any interaction:

✓ Does it improve usability?

✓ Does it reinforce hierarchy?

✓ Is it performant?

✓ Is it accessible?

✓ Is it subtle?

✓ Does it feel premium?

✓ Does it support the story?

If any answer is "No",

redesign it.

---

# Final Principle

The user should never consciously notice the interactions.

They should simply feel that every part of the website responds exactly as expected.

That quiet confidence is what transforms a beautiful interface into an unforgettable experience.