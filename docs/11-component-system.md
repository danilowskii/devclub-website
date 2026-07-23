# Component System

**Project:** Project Phoenix  
**Client:** DevClub  
**Document:** 11-component-system.md  
**Version:** 1.0

---

# Purpose

This document defines the reusable building blocks of the DevClub website.

The objective is not to create many components.

The objective is to create few components that can be combined in many ways.

Consistency is more valuable than variety.

Every page should feel like it belongs to the same product.

---

# Component Philosophy

Components are not visual elements.

They are interface behaviors.

A Button is not a rectangle.

It is an action.

A Card is not a container.

It is a story.

A Section is not a layout.

It is a chapter.

Every component exists because it solves a recurring problem.

---

# Design Goals

The component library should be:

Scalable.

Reusable.

Accessible.

Responsive.

Composable.

Predictable.

Maintainable.

---

# Atomic Structure

The system follows an Atomic Design approach.

```
Atoms

↓

Molecules

↓

Organisms

↓

Sections

↓

Templates

↓

Pages
```

No page should introduce unique UI patterns.

Everything should come from the design system.

---

# Atoms

Atoms are the smallest reusable elements.

Examples:

Buttons

Icons

Inputs

Labels

Badges

Tags

Avatars

Dividers

Links

Typography

Every atom should be completely independent.

---

# Molecules

Molecules combine atoms.

Examples:

Search Bar

Input + Label

CTA Group

Feature Item

Social Link

Profile Card

Metric Card

FAQ Item

Breadcrumb

Pagination

Every molecule should solve one user interaction.

---

# Organisms

Organisms combine multiple molecules.

Examples:

Navbar

Hero

Footer

Pricing Grid

FAQ Section

Testimonials

Timeline

Feature Grid

Newsletter

Stats Section

Organisms represent complete interface blocks.

---

# Sections

Sections combine organisms.

Examples:

Hero Section

Methodology Section

Community Section

Projects Section

Success Stories

Blog Preview

CTA Banner

Every section communicates one idea.

Never more.

---

# Templates

Templates define page structure.

Examples:

Landing Layout

Article Layout

Documentation Layout

Content Layout

Institutional Layout

Templates never contain business logic.

---

# Pages

Pages assemble templates.

Pages should never create new components.

Only compose existing ones.

---

# Naming Convention

Use descriptive names.

Good:

FeatureCard

ProjectCard

SuccessStory

CTASection

HeroVisual

LearningTimeline

Avoid:

Card2

Box

Container

Item

SectionNew

---

# Component Responsibilities

Each component has exactly one responsibility.

A Button performs an action.

A Card groups information.

A Modal requests attention.

A Tooltip explains.

Never overload components.

---

# Variants

Every component should support variants instead of duplication.

Example:

Button

Primary

Secondary

Ghost

Danger

Disabled

Loading

Not:

ButtonPrimary

ButtonBlue

ButtonRounded

---

# States

Every interactive component must support:

Default

Hover

Focus

Pressed

Loading

Disabled

Error (when applicable)

Success (when applicable)

No component is complete without states.

---

# Responsive Behavior

Every component should define:

Desktop behavior.

Tablet behavior.

Mobile behavior.

Responsiveness is part of the component.

Not the page.

---

# Accessibility

Every component must support:

Keyboard navigation.

ARIA attributes.

Screen readers.

Focus visibility.

Touch interactions.

Reduced motion.

Accessibility is built in.

Never added later.

---

# Motion Integration

Components inherit the Motion System.

Never define custom animations.

Reuse approved motion patterns.

Motion creates consistency.

---

# Spacing Rules

Components should never define arbitrary spacing.

Use spacing tokens only.

Spacing should be predictable.

No magic numbers.

---

# Color Rules

Components use semantic colors.

Never hardcoded values.

Examples:

Primary

Surface

Border

Accent

Success

Warning

Danger

This enables future theming.

---

# Typography Rules

Components never define custom typography.

They consume typography tokens.

Consistency is mandatory.

---

# Icons

Icons should always come from the same library.

Every icon follows the same:

Stroke.

Weight.

Size.

Spacing.

Never mix icon styles.

---

# Buttons

Buttons communicate action.

Maximum one Primary Button per section.

Secondary actions receive lower emphasis.

Buttons should never compete.

---

# Cards

Cards communicate grouped information.

Every card should contain:

Title.

Supporting content.

Optional CTA.

Consistent spacing.

Optional interaction.

Cards should never become visually noisy.

---

# Navigation Components

Navigation includes:

Navbar.

Menu.

Breadcrumb.

Footer Navigation.

Mobile Navigation.

Every navigation component shares the same interaction language.

---

# Content Components

Examples:

Rich Text

Feature Grid

Article Card

Timeline

FAQ

Metrics

Student Story

Project Showcase

Content components prioritize readability.

---

# Interactive Components

Examples:

Accordion

Tabs

Carousel

Modal

Drawer

Tooltip

Popover

Interactive components must remain intuitive.

Never hide critical information inside interactions.

---

# Feedback Components

Examples:

Toast

Alert

Success Message

Loading

Skeleton

Progress

Empty State

These components reduce uncertainty.

---

# Hero Components

Hero is divided into reusable parts.

HeroContent

HeroHeadline

HeroDescription

HeroActions

HeroVisual

HeroBackground

HeroMetrics

HeroAnimation

This allows different Hero layouts without rewriting components.

---

# AI Generation Rules

When generating components:

Prefer composition over creation.

Search existing components first.

Never duplicate functionality.

Respect naming conventions.

Respect variants.

Respect spacing.

Respect accessibility.

Respect motion.

If a new component is necessary,

document it before implementation.

---

# Anti-Patterns

Never create one-off components.

Never hardcode colors.

Never hardcode spacing.

Never mix interaction patterns.

Never duplicate existing UI.

Never create pages using custom layouts when reusable ones exist.

---

# Quality Checklist

Before approving a component:

- Does it solve one problem?
- Is it reusable?
- Does it support states?
- Is it responsive?
- Is it accessible?
- Does it reuse design tokens?
- Does it follow the Motion System?
- Could another page reuse it?

If the answer is "No",

redesign the component.

---

# Component Lifecycle

Before creating a new component, ask:

Can an existing component solve this?

Can an existing variant solve this?

Can composition solve this?

Only create new components as a last resort.

---

# Final Principle

A premium interface is not built with hundreds of components.

It is built with a small collection of exceptionally well-designed components that work together seamlessly.

Every new component should make the entire system stronger, not more complex.