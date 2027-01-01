---
layout: case-study
project: crater-tools
title: "Piotr Bakker &middot; Work &middot; Crater Tools"
description: "Crater Tools Case Study: How learning SwiftUI turned into building a software factory for a suite of iOS apps."
keywords: "iOS Development, SwiftUI, Design Systems, AI Workflows"
date: 2026-12-27
og_type: article
og_image: "https://piotrbakker.com/assets/img/crater.tools/content.light-crater-tools-project-cover.png"
---

{% assign crater_tools_project = site.data.projects | where: "id", "crater-tools" | first %}

Crater Tools is a suite of four utility apps for Apple platforms: Codifier, Conversions, Calmetric, and Cyclical. I started the project to learn Swift and become a better iOS designer. As AI coding tools improved, it also became a test bed for AI-driven design and development workflows, and led me to build a “software factory,” a system of shared context and components that allows one person to design, build, and maintain a whole family of apps.

## Background

To be an effective designer, you need to know the platforms you design for inside and out. So in 2024 I set out to learn SwiftUI, starting with Apple’s Swift Playgrounds app and SwiftUI tutorials, and using ChatGPT as a tutor. Along the way I also built a small demo app where I collected working examples of stock SwiftUI components, to test and document different UI variants and patterns.

As my skills improved, I became eager to build a complete app I could publish on the App Store. With Apple’s frameworks becoming increasingly sophisticated, and AI there to help me when I got stuck, building a fully functioning app of my own suddenly seemed within reach.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include figure.html
     src="/assets/img/crater.tools/content.light-crater-tools-screenshot-xcode-referencer.png"
     dark_src="/assets/img/crater.tools/content.dark-crater-tools-screenshot-xcode-referencer.png"
     alt="Screenshot of the Referencer demo app in Xcode, with the code for several SwiftUI picker styles next to their live preview on iPhone"
     classes="rounded-3"
     caption="Referencer, my demo app, with examples of SwiftUI picker styles." %}
</div>

## Functional by Design

I decided to start small, with a simple utility app I could complete on my own while I was still learning. I felt many utility apps on the App Store were poorly designed and inconsistent with Apple’s [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines){:target="_blank"}, or fell behind the latest iOS updates and ended up feeling disconnected from the platform. I thought there was a real opportunity to fill that gap.

I approached the project through a “quality basics” lens. I looked to brands like MUJI, Uniqlo, and IKEA, which demonstrate that a product doesn’t have to be fancy to be a great choice. It can just be thoughtfully made. From there I developed the mantra “Functional by Design,” which made the product’s core function and the problem it solves the driving force behind every design decision.

## A Family of Apps

While I started with a single product, I envisioned a whole suite of simple yet meticulously crafted utility apps that shared the same underlying structure, design patterns, naming conventions, and branding. To achieve this, I set out to use stock SwiftUI components wherever possible. This would make the user interface instantly familiar, and easier to keep up to date with Apple’s latest designs.

I looked for everyday problems I had run into myself, small enough for one person to solve, but with room left for a better design. [Conversions](https://apps.apple.com/app/id6741049598){:target="_blank"}, the first app I started, converts units of measurement. [Codifier](https://apps.apple.com/app/id6737922796){:target="_blank"} spells out names and codes using spelling alphabets. [Calmetric](https://apps.apple.com/app/id6744656593){:target="_blank"} shows how much of the year has passed, and how much is left.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include figure.html
     src="/assets/img/crater.tools/content.light-app-slide-crater-tools-01.png"
     dark_src="/assets/img/crater.tools/content.dark-app-slide-crater-tools-01.png"
     alt="Three iPhones side by side, showing the grid of unit types in Conversions, a name spelled out in Codifier, and the Today view in Calmetric"
     classes="rounded-3"
     caption="Conversions, Codifier, and Calmetric on iPhone 18 Pro." %}
</div>

Keeping things simple turned out to be anything but easy, though. Each app came with a distinct design challenge:

- Conversions had to fit over 100 units of measurement into a single form
- Codifier needed a single input for editing, previewing, and validating text
- Calmetric had to make rows of calendar data easy to understand at a glance

Solving these challenges was an iterative process with plenty of trial and error. I skipped Figma entirely and designed directly in Xcode, which made for faster iterations and allowed me to test each prototype on my phone right away. My north star in each case was an interface that felt native, as if it had always been a part of iOS.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include image-grid.html
     columns="col-6 col-lg-3"
     margins="mb-5"
     images=crater_tools_project.conversions_form_iterations
     classes="rounded-2 border-radius-lg-3 border-radius-xl-4"
     caption="Iterations of the conversion form in Conversions." %}
  {% include image-grid.html
     columns="col-6 col-lg-3"
     images=crater_tools_project.conversions_list_iterations
     classes="rounded-2 border-radius-lg-3 border-radius-xl-4"
     caption="Iterations of the list of unit types in Conversions." %}
</div>

## From Swift Tutor to Collaborator

My use of AI evolved over the course of the project. Initially, I only used ChatGPT as my personal Swift tutor. Over time I started copying over some of the code it generated, checking every line to make sure it worked as intended. In 2025 I switched to Claude Code, using the Opus family of models to write the actual production code, while I directed it and verified the results.

By mid-2026 AI models had become so good at coding that reading every line was no longer the best use of my time. Instead, I shifted my focus to giving AI the right context: providing complete instructions, setting up a scalable design system, and documenting product decisions as we made progress.

## Building a Software Factory

My goal was to find the most efficient way to build all of the apps at the same time, so I looked for ways to consolidate my workflows into a single shared system. I started with the code, organizing what Codifier, Conversions, and Calmetric had in common into a `Core/` folder, with a separate copy in each app. The plan was to gradually merge these copies into a single Swift package. I named it CraterDesign, and it has since grown into two products: CraterCore, the design foundations and shared UI building blocks, and CraterUI, the finished UI components built on top of them.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include figure.html
     src="/assets/img/crater.tools/content.light-crater-tools-screenshot-xcode-craterdesign.png"
     dark_src="/assets/img/crater.tools/content.dark-crater-tools-screenshot-xcode-craterdesign.png"
     alt="Screenshot of the CraterDesign package in Xcode, with the code of a shared prompt component next to its live preview on iPhone"
     classes="rounded-3"
     caption="The CraterDesign package in Xcode, with a shared component and its live preview." %}
</div>

Shared code solved only part of the problem, though. Each new Claude Code session started with no memory of the previous one, so I began saving project plans as Markdown files that the next session could pick up. Over time these files evolved into a dedicated repo I called Playbook, where I planned each version and recorded the decisions behind it. Its companion, Logbook, became a place where I kept the version history of every app. Together they gave AI the context it needed, and helped me stay on top of several projects at once.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include figure.html
     src="/assets/img/crater.tools/content.light-crater-tools-screenshot-github-playbook.png"
     dark_src="/assets/img/crater.tools/content.dark-crater-tools-screenshot-github-playbook.png"
     alt="Screenshot of the Playbook README on GitHub, describing how product documentation is organized"
     classes="rounded-3 image-mask-gradient"
     caption="Playbook’s README on GitHub." %}
</div>

AI still makes mistakes, so I designed this system with guardrails outlined in `CLAUDE.md` that kept me involved at every stage of the product development process. I planned and scoped each project before any work began, approved the direction of every proposed step, and used a combination of automated tests, code reviews, and hands-on testing before finalizing any changes.

Overall, the system I developed consists of four parts:

- `CLAUDE.md` instructions and custom skills, which tell AI agents how to work and help me check the code for issues
- CraterDesign, a Swift package with design tokens, components, and patterns shared by all of the apps
- Playbook, which describes what each product is for, what each version sets out to achieve, and why decisions were made
- Logbook, which keeps track of what changed in every version of every app and prevents them from drifting apart

This became my software factory: a shared system for designing, building, and maintaining apps. New projects start from a solid foundation, and existing products keep improving as the system evolves.

## Putting the System to the Test

Cyclical, an app for keeping track of renewal dates, was the first app I started with Playbook and Logbook already in place, and the first to adopt CraterDesign. It also borrowed proven design patterns from its sister apps. Having this foundation allowed me to take on a more ambitious product, with notifications, iCloud sync, and iPadOS support, while also freeing up more of my time to work on the design details.

Cyclical’s main design challenge was to offer a unified user interface that would work seamlessly across iPhone, iPhone Duo, and iPad. To get there, I worked in small steps. Cyclical went through 15 internal versions before reaching 1.0, each with its own project brief and a single goal: first saving, then editing, a countdown, dynamic layout, search and sorting, and finally reminders. For the more complex parts, such as notifications or iCloud sync, I built a proof of concept first. Working this way let me try out each change, and rethink it if needed, before moving on.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include image-grid.html
     columns="col-6 col-lg-3"
     margins="mb-5"
     images=crater_tools_project.cyclical_list_iterations
     classes="rounded-2 border-radius-lg-3 border-radius-xl-4"
     caption="Iterations of Cyclical’s list view, from version 0.2 to 1.0." %}
  {% include image-grid.html
     columns="col-6 col-lg-3"
     images=crater_tools_project.cyclical_detail_iterations
     classes="rounded-2 border-radius-lg-3 border-radius-xl-4"
     caption="Iterations of Cyclical’s detail view, from version 0.2 to 1.0." %}
</div>

Sometimes working this way meant questioning a decision I had made earlier. While testing iCloud sync, for example, I noticed that turning it off and on again let me go over the limit on saved renewals. Claude suggested accepting this as a rare edge case, but I realized it could be repeated endlessly. Rather than patch the problem, I took a step back and wondered whether the app needed a limit at all. It didn’t, and removing it made both the app and the code simpler.

Throughout the process I also paid close attention to Apple’s own apps to see how they had solved similar problems. Freeform helped me decide how to show the iCloud sync status, Passwords how to lay out the detail view, Maps how to style the category badges, and Calendar how to handle repeating renewals.

The other apps benefited from this work too. Once Cyclical was complete, I brought several of its improvements to them as well, most notably the iPhone Duo layout optimizations.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include figure.html
     src="/assets/img/crater.tools/content.light-app-slide-cyclical-03.png"
     dark_src="/assets/img/crater.tools/content.dark-app-slide-cyclical-03.png"
     alt="Cyclical on iPhone, showing the list of renewals, and on iPhone Duo, showing the list next to the details of a driver’s license"
     classes="rounded-3"
     margins="mb-5"
     caption="Cyclical 1.0 on iPhone 18 Pro and iPhone Duo." %}
  {% include figure.html
     src="/assets/img/crater.tools/content.light-app-slide-cyclical-04.png"
     dark_src="/assets/img/crater.tools/content.dark-app-slide-cyclical-04.png"
     alt="Cyclical on iPad, showing the list of renewals in a sidebar next to the details of a driver’s license"
     classes="rounded-3"
     caption="Cyclical 1.0 on iPad Pro." %}
</div>

## Small Apps, Big Lessons

The project showed me that even the simplest apps require a great deal of thought and attention to detail. AI has made writing code much faster, but someone still needs to decide what to build, how it should behave, and when it’s good enough to ship. If anything, these decisions matter even more now.

It also changed the way I think about building software. Today I can plan and implement improvements to several apps at the same time. Where AI will go from here is still unknown, but I believe there will come a time when one person will easily be able to manage dozens of apps on their own.

Finally, the project brought me closer to the platform that inspired it. As an active Apple developer, I was invited to attend WWDC26 in person at Apple Park in Cupertino, a once-in-a-lifetime experience I’ll never forget.

<div class="case-study-panel p-4 p-lg-5 content-bg-dotted">
  {% include image-grid.html
     columns="col-12 col-md-6"
     images=crater_tools_project.wwdc_photos
     classes="rounded-3 image-brightness-dimmed"
     caption="Photos from WWDC26 at Apple Park in Cupertino." %}
</div>
