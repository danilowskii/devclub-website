# Tech Stack Rules

**Project:** Project Phoenix  
**Client:** DevClub  
**Document:** 17-tech-stack-rules.md  
**Version:** 1.2

---

# Purpose

This document defines the official technology stack, development tools and dependency rules for the DevClub institutional website.

The purpose is to guide the AI agent during development and prevent unnecessary technical decisions.

The agent must use this document before:

- Installing packages.
- Adding libraries.
- Changing architecture.
- Introducing new technologies.

The objective is to maintain:

- Premium user experience.
- High performance.
- SEO excellence.
- Clean architecture.
- Long-term maintainability.

---

# Core Principle

Technology exists to support the experience.

The goal is not to use many tools.

The goal is to use the right tools.

Every dependency added to the project creates:

- More complexity.
- More maintenance.
- More bundle impact.
- More possible points of failure.

Before adding anything, evaluate if the benefit justifies the cost.

---

# Mandatory Rule

## The agent MUST ask before installing any dependency.

The agent must never install packages automatically.

Before adding any new library, explain:

- What problem it solves.
- Why the current stack cannot solve it.
- Alternatives considered.
- Performance impact.
- Long-term maintenance impact.

Only install after explicit approval.

---

# Package Manager

## Official Package Manager

pnpm

---

## Reason

pnpm is preferred because it provides:

- Efficient dependency management.
- Faster installations.
- Better disk usage.
- Modern ecosystem support.

---

## Forbidden

Do not use other package managers unless explicitly requested.

Avoid mixing package managers in the same project.

---

# Runtime Environment

## Node.js

Node.js is required because Next.js runs on the Node.js ecosystem.

Node.js is not being used as a separate backend application.

The project architecture remains:

Next.js institutional website.

---

## Node Version

Use the current Node.js LTS version.

The agent should verify the environment before starting development.

---

# Main Framework

## Next.js

Next.js is the official framework for this project.

---

## Why Next.js

Next.js provides:

- Excellent SEO.
- Server-side rendering.
- Static generation.
- Image optimization.
- Routing system.
- Performance optimization.
- Modern React architecture.

---

# Architecture

Use:

Next.js App Router.

The project should follow a modern Next.js structure.

---

# Rendering Strategy

Default approach:

Server Components.

Use Server Components whenever possible.

---

Client Components should only exist when required.

Examples:

- Interactive navigation.
- Animations requiring browser APIs.
- Forms.
- Mouse interactions.
- Advanced user interactions.

---

Avoid converting entire pages into Client Components.

---

# Language

## TypeScript

TypeScript is mandatory.

Do not create JavaScript files.

Benefits:

- Better reliability.
- Better maintainability.
- Better AI assistance.
- Safer refactoring.

---

# Styling System

## Tailwind CSS

Tailwind CSS is the official styling solution.

Use Tailwind for:

- Layout.
- Spacing.
- Typography.
- Responsive behavior.
- Design tokens.
- Component styling.

---

# Styling Rules

Avoid:

- Large CSS files.
- Random styles.
- Inconsistent spacing.
- Inline styles without reason.

Prefer:

- Reusable components.
- Design tokens.
- Consistent spacing system.
- Existing visual rules.

---

# Animation System

The official animation strategy:

Motion as primary solution.

GSAP only when necessary.

---

# Motion

Motion should handle most interactions.

Use for:

- Component animations.
- Page transitions.
- Reveal animations.
- Hover interactions.
- Layout animations.
- Microinteractions.

---

# GSAP

GSAP is reserved for advanced experiences.

Use only when Motion cannot achieve the desired result.

Examples:

- Complex cinematic scroll animations.
- Advanced storytelling sequences.
- Large timeline animations.
- Sophisticated parallax.

---

# GSAP Approval Rule

Before installing or using GSAP, the agent must explain:

- Why Motion is insufficient.
- What experience requires GSAP.
- Expected performance impact.

---

# Animation Priority

Always follow:

1. CSS transitions.

2. Motion.

3. GSAP.

Never start with complex animation solutions.

---

# Icons

Use only one icon system.

Preferred options:

react-icons

or

lucide-react

---

Never mix multiple icon libraries.

The chosen icon style must remain consistent throughout the project.

---

# Images

Use Next.js image optimization.

All images should consider:

- Performance.
- Responsive loading.
- Modern formats.
- Layout stability.

---

Avoid:

- Large unoptimized images.
- Heavy assets.
- Images without dimensions.

---

# Fonts

Use Next.js font optimization.

Typography is part of the brand experience.

Rules:

- Limit font families.
- Limit font weights.
- Optimize loading.
- Maintain visual consistency.

---

# Forms

Simple forms should use native React state.

For complex forms, the agent must ask before installing:

React Hook Form.

---

# Validation

Use Zod only when validation complexity requires it.

Do not add validation libraries unnecessarily.

---

# Data Handling

This project is primarily an institutional website.

Prefer:

- Static content.
- Server Components.
- Server-side rendering.

Avoid unnecessary client-side data fetching.

---

# State Management

Do not install global state libraries by default.

Avoid:

Redux.

Zustand.

Jotai.

Recoil.

---

Prefer:

- Component state.
- Props.
- Composition.
- Context only when necessary.

---

# Routing

Use the native Next.js routing system.

Do not install React Router.

---

# UI Libraries

Do not install generic UI frameworks.

Avoid:

Material UI.

Chakra UI.

Ant Design.

Bootstrap.

---

## Reason

This project has a custom design system.

Generic UI libraries reduce:

- Visual uniqueness.
- Brand control.
- Performance.

---

# Utility Libraries

Libraries should only be added when there is a clear need.

Possible approved utilities:

clsx.

tailwind-merge.

date-fns.

---

Every utility requires justification.

---

# 3D Experiences

Possible technologies:

Three.js.

React Three Fiber.

---

However:

Never introduce 3D by default.

Only use when:

- The experience gain is significant.
- Performance remains excellent.
- The interaction supports the brand narrative.

---

# SEO Requirements

SEO is a core requirement.

The implementation must consider:

- Metadata.
- Open Graph.
- Semantic HTML.
- Proper heading hierarchy.
- Structured data when applicable.

---

# Accessibility Requirements

Every page must support:

- Keyboard navigation.
- Screen readers.
- Visible focus states.
- Reduced motion.
- Proper contrast.
- Touch accessibility.

---

# Performance Requirements

Performance is part of the design.

Targets:

Excellent Core Web Vitals.

High Lighthouse scores.

Fast loading experience.

---

Avoid:

- Unnecessary JavaScript.
- Heavy dependencies.
- Large client components.
- Expensive animations.

---

# Project Structure Philosophy

Organize code around the product experience.

Prefer separation between:

- Components.
- Sections.
- Layouts.
- Animations.
- Utilities.
- Assets.

---

# Dependency Decision Process

Before installing anything:

Understand the problem.

Check existing solutions.

Evaluate native implementation.

Evaluate current dependencies.

Explain trade-offs.

Ask permission.

Install only after approval.

Document usage.

---

# AI Agent Rules

The agent must:

- Respect this stack.
- Ask before installing.
- Prefer simplicity.
- Prioritize performance.
- Follow the design system.
- Follow animation rules.
- Avoid unnecessary complexity.

---

# Forbidden Behaviors

The agent must never:

- Install packages without permission.
- Add random libraries.
- Create unnecessary architecture.
- Ignore SEO.
- Ignore accessibility.
- Replace the design system with generic components.
- Sacrifice performance for visual effects.

---

# Final Engineering Principle

The best implementation is not the one with the most technology.

It is the one where technology disappears behind an exceptional experience.

The user should only notice:

Speed.

Beauty.

Clarity.

Confidence.