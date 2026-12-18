"use strict";try{var e="u">typeof globalThis?globalThis:"u">typeof window?window:"u">typeof global?global:"u">typeof self?self:{},t=(new e.Error).stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="347bdfa1-7349-4353-af95-1b7803a75860",e._sentryDebugIdIdentifier="sentry-dbid-347bdfa1-7349-4353-af95-1b7803a75860")}catch(e){}(globalThis.rspackChunksuite||=[]).push([[15428],{611567(e,t,i){i.d(t,{MD_TEMPLATE_GALLERY_TEMPLATES:()=>ew});var a=i(958035),o=i(99920);let n=`# Project/API Name

## Overview

Provide a brief introduction to your project or API. Highlight its purpose, target audience, and key features or benefits.

## Getting Started

### Prerequisites

List any prerequisites needed to use your project or API, such as required software, dependencies, or API keys.

### Installation/Setup

Provide detailed instructions on how to install your project or set up your API for use. Include any necessary commands or scripts.

\`\`\`bash
# Example installation command
npm install your-project-name
\`\`\`

### Configuration

Explain how to configure your project or API, including environment variables, configuration files, or settings.

## Code Examples

Showcase a few basic examples of how to use your project or API. Include code snippets for common use cases.

\`\`\`javascript
// Example usage of your project/API
const yourLibrary = require('your-project-name');

yourLibrary.doSomething();
\`\`\`

## API Reference

Detail your API endpoints, methods, request parameters, and response objects. Organize this section logically, such as by resource type or functionality.

### Endpoint 1

- **Method:** GET
- **URL:** \`/api/endpoint1\`
- **Parameters:**
  - \`param1\` (type) - Description
  - \`param2\` (type) - Description
- **Response:**
  \`\`\`json
  {
    "key": "value",
    "key2": "value2"
  }
  \`\`\`

### Endpoint 2

- **Method:** POST
- **URL:** \`/api/endpoint2\`
- **Body:**
  \`\`\`json
  {
    "key1": "value1",
    "key2": "value2"
  }
  \`\`\`
- **Response:**
  \`\`\`json
  {
    "key": "value"
  }
  \`\`\`

## FAQs

Answer frequently asked questions about your project or API. This helps users quickly find answers to common issues or queries.

- **Q: How do I reset my API key?**

  - A: Follow these steps to reset your API key...

- **Q: What are the rate limits for the API?**
  - A: The API allows 100 requests per hour per user.

## Troubleshooting

Provide guidance for common issues users might encounter. Offer solutions or workarounds to help them resolve these issues on their own.

- **Issue 1: Installation fails with error XYZ**

  - **Solution:** Ensure your environment meets the prerequisites listed above. Try running \`npm cache clean\` before reinstalling.

- **Issue 2: API returns 404 for an existing endpoint**
  - **Solution:** Double-check the endpoint URL and method. Ensure you're including any required headers.

## Further Reading

Link to additional resources such as detailed API documentation, related projects, or articles that users might find helpful.

## Contact

Provide contact information or links for users to reach out with more questions, report issues, or contribute to the project.

- Email: support@yourproject.com
- GitHub: [yourproject/github](https://github.com/yourproject)
- Twitter: [@yourproject](https://twitter.com/yourproject)`,r="API Documentation",s="A template for creating API documentation.",l={id:"api-documentation",data:{...o.v,id:"api-documentation",title:r,description:s,data:n,tags:["dev","requirements"]},title:r,description:s,tags:[o.J.dev,o.J.requirements]},c=`# Software Architecture Document

## Introduction

This document provides a comprehensive architectural overview of the system, using a series of diagrams to describe the different architectural views. It aims to convey the significant architectural decisions which have been made on the system.

## Purpose

The purpose of this document is to give a detailed overview of our software architecture. It includes the C4 Model diagrams to describe the system architecture at different levels and WireViz for the network infrastructure.

---

## System Context Diagram

The System Context diagram provides a big-picture view of the system, its users, and external systems that it interacts with.

\`\`\`plantuml
!include <C4/C4_Context>

title System Context diagram for Internet Banking System

Person(customer, "Banking Customer", "A customer of the bank, with personal bank accounts.")
System(banking_system, "Internet Banking System", "Allows customers to check their accounts.")

System_Ext(mail_system, "E-mail system", "The internal Microsoft Exchange e-mail system.")
System_Ext(mainframe, "Mainframe Banking System", "Stores all of the core banking information.")

Rel(customer, banking_system, "Uses")
Rel_Back(customer, mail_system, "Sends e-mails to")
Rel_Neighbor(banking_system, mail_system, "Sends e-mails", "SMTP")
Rel(banking_system, mainframe, "Uses")
\`\`\`

---

## Container Diagram

The Container diagram shows the high-level shape of the software architecture and how responsibilities are distributed across it.

\`\`\`plantuml
@startuml Container
!define PLANTUML_LIMIT_SIZE 8192
package "Your System" {
  [Your App] as app
  database "Your Database" as db
}

actor User as user

user --\x3e app : Uses
app --\x3e db : Reads/Writes

@enduml
\`\`\`

---

## Component Diagram

The Component diagram breaks down the system further into modules or components, showing a more detailed view.

\`\`\`plantuml
@startuml Component
!define PLANTUML_LIMIT_SIZE 8192
package "Your App" {
  [Component 1] as comp1
  [Component 2] as comp2
}

database "Your Database" as db

comp1 --\x3e comp2 : Calls
comp2 --\x3e db : Reads/Writes

@enduml
\`\`\`

---

## Infrastructure Architecture Diagram

This diagram illustrates the infrastructure architecture using WireViz for a network wiring diagram.

\`\`\`wireviz
connectors:
  X1:
    type: D-Sub
    subtype: female
    pinlabels: [DCD, RX, TX, DTR, GND, DSR, RTS, CTS, RI]
  X2:
    type: Molex KK 254
    subtype: female
    pinlabels: [GND, RX, TX]

cables:
  W1:
    gauge: 0.25 mm2
    length: 0.2
    color_code: DIN
    wirecount: 3
    shield: true

connections:
  -
    - X1: [5,2,3]
    - W1: [1,2,3]
    - X2: [1,3,2]
  -
    - X1: 5
    - W1: s
\`\`\`

---

## Conclusion

This document has outlined the architecture of the system using the C4 Model for software architecture and WireViz for infrastructure architecture. It provides a comprehensive view of how the system is structured and how components interact with each other.

This template includes placeholders and basic examples for C4 Model diagrams (System Context, Container, and Component diagrams) and an infrastructure diagram using WireViz. You'll need to replace the placeholders and example content with your specific project details and diagrams.`,d="Architecture Design",u="A template for creating a software architecture document.",p={id:"architecture-design",data:{...o.v,id:"architecture-design",title:d,description:u,data:c,tags:["design","requirements"]},title:d,description:u,tags:[o.J.requirements,o.J.design]};var m=i(114162);let h=`# Title of Your Blog Post

*Date: [Insert Date]*
*Author: [Your Name]*
*Category: [Category/Genre]*

## Introduction

Begin with a compelling introduction that hooks your reader's attention. Provide context for your post and outline what readers can expect to learn. This section should make them want to read on.

## Section 1: [Section Title]

Introduce your first main point here. Use engaging storytelling or present intriguing facts to keep your readers interested.

### Subsection A

Dive deeper into specific details of your main point. Use bullet points for lists:

- Point A
- Point B
- Point C

### Subsection B

Further breakdown of the section, possibly with examples or case studies.

\`\`\`plaintext
Include code snippets if relevant to your post.
\`\`\`

## Section 2: [Section Title]

Outline the next part of your discussion. Each section should flow logically into the next, guiding your reader through your argument or narrative.

- **Key Point 1**: Explanation or detail.
- **Key Point 2**: Explanation or detail.

## Section 3: [Section Title]

Continue with additional sections as necessary to cover your topic comprehensively. Use images, quotes, or external links to enhance your content and provide additional context.

![Alt text for an image](${(0,m._e)()})

> "This is a quote that supports your post."

## Conclusion

Summarize the main points of your blog post. Reflect on the implications of your discussion or reiterate the key takeaways to ensure they stick with your readers.

## Call to Action

End with a call to action. Encourage your readers to comment, share your post, sign up for a newsletter, or follow a link to another piece of content. This is your opportunity to engage with your audience further and build a community around your blog.

*Thank you for reading! If you enjoyed this post, please share it with others who might find it interesting. Follow me on [Social Media Name] @YourHandle for more updates.*`,g="Blog Post",f="A template for creating a blog post.",y={id:"blog-post",data:{...o.v,id:"blog-post",title:g,description:f,data:h,tags:["notes","blogPost"]},title:g,description:f,tags:[o.J.notes,o.J.blogPost]},b=`This is intended as a quick reference and showcase. For more complete info, see [John Gruber's original spec](http://daringfireball.net/projects/markdown/) and the [Github-flavored Markdown info page](http://github.github.com/github-flavored-markdown/).
Note that there is also a [Cheatsheet specific to Markdown Here](./Markdown-Here-Cheatsheet) if that's what you're looking for. You can also check out [more Markdown tools](./Other-Markdown-Tools).

##### Table of Contents

[Headers](#headers)
[Emphasis](#emphasis)
[Lists](#lists)
[Links](#links)
[Images](#images)
[Code and Syntax Highlighting](#code)
[Footnotes](#footnotes)
[Tables](#tables)
[Blockquotes](#blockquotes)
[Inline HTML](#html)
[Horizontal Rule](#hr)
[Line Breaks](#lines)
[YouTube Videos](#videos)

<a name="headers"/>

## Headers

\`\`\`no-highlight
# H1
## H2
### H3
#### H4
##### H5
###### H6

Alternatively, for H1 and H2, an underline-ish style:

Alt-H1
======

Alt-H2
------
\`\`\`

# H1

## H2

### H3

#### H4

##### H5

###### H6

Alternatively, for H1 and H2, an underline-ish style:

# Alt-H1

## Alt-H2

<a name="emphasis"/>

## Emphasis

\`\`\`no-highlight
Emphasis, aka italics, with *asterisks* or _underscores_.

Strong emphasis, aka bold, with **asterisks** or __underscores__.

Combined emphasis with **asterisks and _underscores_**.

Strikethrough uses two tildes. ~~Scratch this.~~
\`\`\`

Emphasis, aka italics, with _asterisks_ or _underscores_.

Strong emphasis, aka bold, with **asterisks** or **underscores**.

Combined emphasis with **asterisks and _underscores_**.

Strikethrough uses two tildes. ~~Scratch this.~~

<a name="lists"/>

## Lists

(In this example, leading and trailing spaces are shown with with dots: ⋅)

\`\`\`no-highlight
1. First ordered list item
2. Another item
⋅⋅* Unordered sub-list.
1. Actual numbers don't matter, just that it's a number
⋅⋅1. Ordered sub-list
4. And another item.

⋅⋅⋅You can have properly indented paragraphs within list items. Notice the blank line above, and the leading spaces (at least one, but we'll use three here to also align the raw Markdown).

⋅⋅⋅To have a line break without a paragraph, you will need to use two trailing spaces.⋅⋅
⋅⋅⋅Note that this line is separate, but within the same paragraph.⋅⋅
⋅⋅⋅(This is contrary to the typical GFM line break behaviour, where trailing spaces are not required.)

* Unordered list can use asterisks
- Or minuses
+ Or pluses
\`\`\`

1. First ordered list item
2. Another item

- Unordered sub-list.

1. Actual numbers don't matter, just that it's a number
1. Ordered sub-list
1. And another item.

   You can have properly indented paragraphs within list items. Notice the blank line above, and the leading spaces (at least one, but we'll use three here to also align the raw Markdown).

   To have a line break without a paragraph, you will need to use two trailing spaces.
   Note that this line is separate, but within the same paragraph.
   (This is contrary to the typical GFM line break behaviour, where trailing spaces are not required.)

- Unordered list can use asterisks

* Or minuses

- Or pluses

<a name="links"/>

## Links

There are two ways to create links.

\`\`\`no-highlight
[I'm an inline-style link](https://www.google.com)

[I'm an inline-style link with title](https://www.google.com "Google's Homepage")

[I'm a reference-style link][Arbitrary case-insensitive reference text]

[I'm a relative reference to a repository file](../blob/master/LICENSE)

[You can use numbers for reference-style link definitions][1]

Or leave it empty and use the [link text itself].

URLs and URLs in angle brackets will automatically get turned into links.
http://www.example.com or <http://www.example.com> and sometimes
example.com (but not on Github, for example).

Some text to show that the reference links can follow later.

[arbitrary case-insensitive reference text]: https://www.mozilla.org
[1]: http://slashdot.org
[link text itself]: http://www.reddit.com
\`\`\`

[I'm an inline-style link](https://www.google.com)

[I'm an inline-style link with title](https://www.google.com "Google's Homepage")

[I'm a reference-style link][Arbitrary case-insensitive reference text]

[I'm a relative reference to a repository file](../blob/master/LICENSE)

[You can use numbers for reference-style link definitions][1]

Or leave it empty and use the [link text itself].

URLs and URLs in angle brackets will automatically get turned into links.
http://www.example.com or <http://www.example.com> and sometimes
example.com (but not on Github, for example).

Some text to show that the reference links can follow later.

[arbitrary case-insensitive reference text]: https://www.mozilla.org
[1]: http://slashdot.org
[link text itself]: http://www.reddit.com

<a name="images"/>

## Images

\`\`\`no-highlight
Here's our logo (hover to see the title text):

Inline-style:
![alt text](https://github.com/adam-p/markdown-here/raw/master/src/common/images/icon48.png "Logo Title Text 1")

Reference-style:
![alt text][logo]

[logo]: https://github.com/adam-p/markdown-here/raw/master/src/common/images/icon48.png "Logo Title Text 2"
\`\`\`

Here's our logo (hover to see the title text):

Inline-style:
![alt text](https://github.com/adam-p/markdown-here/raw/master/src/common/images/icon48.png 'Logo Title Text 1')

Reference-style:
![alt text][logo]

[logo]: https://github.com/adam-p/markdown-here/raw/master/src/common/images/icon48.png 'Logo Title Text 2'

<a name="code"/>

## Code and Syntax Highlighting

Code blocks are part of the Markdown spec, but syntax highlighting isn't. However, many renderers -- like Github's and _Markdown Here_ -- support syntax highlighting. Which languages are supported and how those language names should be written will vary from renderer to renderer. _Markdown Here_ supports highlighting for dozens of languages (and not-really-languages, like diffs and HTTP headers); to see the complete list, and how to write the language names, see the [highlight.js demo page](http://softwaremaniacs.org/media/soft/highlight/test.html).

\`\`\`no-highlight
Inline \`code\` has \`back-ticks around\` it.
\`\`\`

Inline \`code\` has \`back-ticks around\` it.

Blocks of code are either fenced by lines with three back-ticks <code>\`\`\`</code>, or are indented with four spaces. I recommend only using the fenced code blocks -- they're easier and only they support syntax highlighting.

<pre lang="no-highlight"><code>\`\`\`javascript
var s = "JavaScript syntax highlighting";
alert(s);
\`\`\`

\`\`\`python
s = "Python syntax highlighting"
print s
\`\`\`

\`\`\`
No language indicated, so no syntax highlighting.
But let's throw in a &lt;b&gt;tag&lt;/b&gt;.
\`\`\`
</code></pre>

\`\`\`javascript
var s = 'JavaScript syntax highlighting';
alert(s);
\`\`\`

\`\`\`python
s = "Python syntax highlighting"
print s
\`\`\`

\`\`\`
No language indicated, so no syntax highlighting in Markdown Here (varies on Github).
But let's throw in a <b>tag</b>.
\`\`\`

<a name="footnotes"/>

## Footnotes

Footnotes aren't part of the core Markdown spec, but they [supported by GFM](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#footnotes).

\`\`\`no-highlight
Here is a simple footnote[^1].

A footnote can also have multiple lines[^2].

You can also use words, to fit your writing style more closely[^note].

[^1]: My reference.
[^2]: Every new line should be prefixed with 2 spaces.
  This allows you to have a footnote with multiple lines.
[^note]:
    Named footnotes will still render with numbers instead of the text but allow easier identification and linking.
    This footnote also has been made with a different syntax using 4 spaces for new lines.
\`\`\`

Renders to:

![rendered footnotes](https://user-images.githubusercontent.com/425687/160298620-6046b90e-698c-43cb-8e00-5f5871a906ad.png)

<a name="tables"/>

## Tables

Tables aren't part of the core Markdown spec, but they are part of GFM and _Markdown Here_ supports them. They are an easy way of adding tables to your email -- a task that would otherwise require copy-pasting from another application.

\`\`\`no-highlight
Colons can be used to align columns.

| Tables        | Are           | Cool  |
| ------------- |:-------------:| -----:|
| col 3 is      | right-aligned | $1600 |
| col 2 is      | centered      |   $12 |
| zebra stripes | are neat      |    $1 |

There must be at least 3 dashes separating each header cell.
The outer pipes (|) are optional, and you don't need to make the
raw Markdown line up prettily. You can also use inline Markdown.

Markdown | Less | Pretty
--- | --- | ---
*Still* | \`renders\` | **nicely**
1 | 2 | 3
\`\`\`

Colons can be used to align columns.

| Tables        |      Are      |  Cool |
| ------------- | :-----------: | ----: |
| col 3 is      | right-aligned | $1600 |
| col 2 is      |   centered    |   $12 |
| zebra stripes |   are neat    |    $1 |

There must be at least 3 dashes separating each header cell. The outer pipes (|) are optional, and you don't need to make the raw Markdown line up prettily. You can also use inline Markdown.

| Markdown | Less      | Pretty     |
| -------- | --------- | ---------- |
| _Still_  | \`renders\` | **nicely** |
| 1        | 2         | 3          |

<a name="blockquotes"/>

## Blockquotes

\`\`\`no-highlight
> Blockquotes are very handy in email to emulate reply text.
> This line is part of the same quote.

Quote break.

> This is a very long line that will still be quoted properly when it wraps. Oh boy let's keep writing to make sure this is long enough to actually wrap for everyone. Oh, you can *put* **Markdown** into a blockquote.
\`\`\`

> Blockquotes are very handy in email to emulate reply text.
> This line is part of the same quote.

Quote break.

> This is a very long line that will still be quoted properly when it wraps. Oh boy let's keep writing to make sure this is long enough to actually wrap for everyone. Oh, you can _put_ **Markdown** into a blockquote.

<a name="html"/>

## Inline HTML

You can also use raw HTML in your Markdown, and it'll mostly work pretty well.

\`\`\`no-highlight
<dl>
  <dt>Definition list</dt>
  <dd>Is something people use sometimes.</dd>

  <dt>Markdown in HTML</dt>
  <dd>Does *not* work **very** well. Use HTML <em>tags</em>.</dd>
</dl>
\`\`\`

<dl>
  <dt>Definition list</dt>
  <dd>Is something people use sometimes.</dd>

  <dt>Markdown in HTML</dt>
  <dd>Does *not* work **very** well. Use HTML <em>tags</em>.</dd>
</dl>

<a name="hr"/>

## Horizontal Rule

\`\`\`
Three or more...

---

Hyphens

***

Asterisks

___

Underscores
\`\`\`

Three or more...

---

Hyphens

---

Asterisks

---

Underscores

<a name="lines"/>

## Line Breaks

My basic recommendation for learning how line breaks work is to experiment and discover -- hit &lt;Enter&gt; once (i.e., insert one newline), then hit it twice (i.e., insert two newlines), see what happens. You'll soon learn to get what you want. "Markdown Toggle" is your friend.

Here are some things to try out:

\`\`\`
Here's a line for us to start with.

This line is separated from the one above by two newlines, so it will be a *separate paragraph*.

This line is also a separate paragraph, but...
This line is only separated by a single newline, so it's a separate line in the *same paragraph*.
\`\`\`

Here's a line for us to start with.

This line is separated from the one above by two newlines, so it will be a _separate paragraph_.

This line is also begins a separate paragraph, but...
This line is only separated by a single newline, so it's a separate line in the _same paragraph_.

(Technical note: _Markdown Here_ uses GFM line breaks, so there's no need to use MD's two-space line breaks.)

<a name="videos"/>

## YouTube Videos

They can't be added directly but you can add an image with a link to the video like this:

\`\`\`no-highlight
<a href="http://www.youtube.com/watch?feature=player_embedded&v=YOUTUBE_VIDEO_ID_HERE
" target="_blank"><img src="http://img.youtube.com/vi/YOUTUBE_VIDEO_ID_HERE/0.jpg"
alt="IMAGE ALT TEXT HERE" width="240" height="180" border="10" /></a>
\`\`\`

Or, in pure Markdown, but losing the image sizing and border:

\`\`\`no-highlight
[![IMAGE ALT TEXT HERE](http://img.youtube.com/vi/YOUTUBE_VIDEO_ID_HERE/0.jpg)](http://www.youtube.com/watch?v=YOUTUBE_VIDEO_ID_HERE)
\`\`\`

Referencing a bug by #bugID in your git commit links it to the slip. For example #1.

---

License: [CC-BY](https://creativecommons.org/licenses/by/3.0/)
Attribution: [Adam Pritchard](https://www.adampritchard.com/), [Markdown Cheatsheet](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet)`,w="Cheatsheet",v="A cheatsheet for markdown syntax.",k={id:"cheatsheet",data:{...o.v,id:"cheatsheet",title:w,description:v,data:b,tags:["dev"]},title:w,description:v,tags:[o.J.dev]},A=`# Checklist Title

## Introduction
Provide a brief overview of the checklist's purpose and what it aims to help the reader accomplish or keep track of.

---

## Checklist

### [Category/Phase 1]
- [ ] Checklist item 1
- [ ] Checklist item 2
- [ ] Checklist item 3

### [Category/Phase 2]
- [ ] Checklist item 1
- [ ] Checklist item 2
- [ ] Checklist item 3

### [Category/Phase 3]
- [ ] Checklist item 1
- [ ] Checklist item 2
- [ ] Checklist item 3

---

## Conclusion
Summarize the importance of completing the checklist and any next steps or actions to take upon completion.`,T="Checklist",I="A template for creating a checklist of actions.",D={id:"checklist",data:{...o.v,id:"checklist",title:T,description:I,data:A,tags:["checklist"]},title:T,description:I,tags:[o.J.checklist]},C=`# Contributor Covenant Code of Conduct

## Our Pledge

We as members, contributors, and leaders pledge to make participation in our
community a harassment-free experience for everyone, regardless of age, body
size, visible or invisible disability, ethnicity, sex characteristics, gender
identity and expression, level of experience, education, socio-economic status,
nationality, personal appearance, race, religion, or sexual identity
and orientation.

We pledge to act and interact in ways that contribute to an open, welcoming,
diverse, inclusive, and healthy community.

## Our Standards

Examples of behavior that contributes to a positive environment for our
community include:

* Demonstrating empathy and kindness toward other people
* Being respectful of differing opinions, viewpoints, and experiences
* Giving and gracefully accepting constructive feedback
* Accepting responsibility and apologizing to those affected by our mistakes,
  and learning from the experience
* Focusing on what is best not just for us as individuals, but for the
  overall community

Examples of unacceptable behavior include:

* The use of sexualized language or imagery, and sexual attention or
  advances of any kind
* Trolling, insulting or derogatory comments, and personal or political attacks
* Public or private harassment
* Publishing others' private information, such as a physical or email
  address, without their explicit permission
* Other conduct which could reasonably be considered inappropriate in a
  professional setting

## Enforcement Responsibilities

Community leaders are responsible for clarifying and enforcing our standards of
acceptable behavior and will take appropriate and fair corrective action in
response to any behavior that they deem inappropriate, threatening, offensive,
or harmful.

Community leaders have the right and responsibility to remove, edit, or reject
comments, commits, code, wiki edits, issues, and other contributions that are
not aligned to this Code of Conduct, and will communicate reasons for moderation
decisions when appropriate.

## Scope

This Code of Conduct applies within all community spaces, and also applies when
an individual is officially representing the community in public spaces.
Examples of representing our community include using an official e-mail address,
posting via an official social media account, or acting as an appointed
representative at an online or offline event.

## Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be
reported to the community leaders responsible for enforcement at
<email>.
All complaints will be reviewed and investigated promptly and fairly.

All community leaders are obligated to respect the privacy and security of the
reporter of any incident.

## Enforcement Guidelines

Community leaders will follow these Community Impact Guidelines in determining
the consequences for any action they deem in violation of this Code of Conduct:

### 1. Correction

**Community Impact**: Use of inappropriate language or other behavior deemed
unprofessional or unwelcome in the community.

**Consequence**: A private, written warning from community leaders, providing
clarity around the nature of the violation and an explanation of why the
behavior was inappropriate. A public apology may be requested.

### 2. Warning

**Community Impact**: A violation through a single incident or series
of actions.

**Consequence**: A warning with consequences for continued behavior. No
interaction with the people involved, including unsolicited interaction with
those enforcing the Code of Conduct, for a specified period of time. This
includes avoiding interactions in community spaces as well as external channels
like social media. Violating these terms may lead to a temporary or
permanent ban.

### 3. Temporary Ban

**Community Impact**: A serious violation of community standards, including
sustained inappropriate behavior.

**Consequence**: A temporary ban from any sort of interaction or public
communication with the community for a specified period of time. No public or
private interaction with the people involved, including unsolicited interaction
with those enforcing the Code of Conduct, is allowed during this period.
Violating these terms may lead to a permanent ban.

### 4. Permanent Ban

**Community Impact**: Demonstrating a pattern of violation of community
standards, including sustained inappropriate behavior,  harassment of an
individual, or aggression toward or disparagement of classes of individuals.

**Consequence**: A permanent ban from any sort of public interaction within
the community.

## Attribution

This Code of Conduct is adapted from the [Contributor Covenant][homepage],
version 2.0, available at
https://www.contributor-covenant.org/version/2/0/code_of_conduct.html.

Community Impact Guidelines were inspired by [Mozilla's code of conduct
enforcement ladder](https://github.com/mozilla/diversity).

[homepage]: https://www.contributor-covenant.org

For answers to common questions about this code of conduct, see the FAQ at
https://www.contributor-covenant.org/faq. Translations are available at
https://www.contributor-covenant.org/translations.`,P="Code of Conduct",x="A template for creating a code of conduct for your community.",S={id:"code-of-conduct",data:{...o.v,id:"code-of-conduct",title:P,description:x,data:C,tags:["dev"]},title:P,description:x,tags:[o.J.dev]},M=`# Database Schema Documentation

## Introduction

This document provides a comprehensive overview of the database schema for [Project Name/Database Name]. It aims to detail the structure, relationships, and key considerations of the database to facilitate understanding and collaboration among developers, database administrators, and stakeholders.

---

## ER Diagram

### Description
A high-level Entity-Relationship (ER) diagram representing the overall structure and relationships within the database.

### Diagram

\`\`\`plantuml
@startuml ER_Diagram
!includeurl https://raw.githubusercontent.com/plantuml-stdlib/C4-PlantUML/master/C4_Context.puml

' Replace the below example with your ER diagram specifics
entity "Entity1" as entity1 {
  *id : int
  --
  *name : varchar
}

entity "Entity2" as entity2 {
  *id : int
  --
  *description : text
}

entity1 ||--|| entity2 : "Relationship"
@enduml
\`\`\`

Or using DBML:

\`\`\`dbml
Project {
  Note: "Your DBML ER diagram here."
}

Table users as U {
  id int [pk]
  username varchar
  email varchar
  created_at timestamp
}

Table orders as O {
  id int [pk]
  user_id int [ref: > U.id]
  order_date date
  status varchar
}
\`\`\`

---

## Schema Description

Provide a detailed description of the schema, including the purpose and scope of each table and its relationships to others in the database.

---

## Tables and Relationships

Detail each table in the schema, including columns, data types, keys, and relationships with other tables.

### Table 1: [Table Name]

- **Column**: Data Type, Constraints (e.g., \`id: int, PRIMARY KEY\`)
- **Relationships**:
  - [Description of relationship, e.g., "Table 1 has a one-to-many relationship with Table 2 through column X."]

### Table 2: [Table Name]

- **Column**: Data Type, Constraints
- **Relationships**:

---

## Indexes

List all indexes in the database, including their types (e.g., primary, unique, index), the columns they cover, and their purpose.

### Index 1: [Index Name]

- **Table**: [Table Name]
- **Columns**: [Column Names]
- **Type**: [Index Type]
- **Purpose**: [Description]

---

## Performance Considerations

Discuss any considerations made for the performance of the database, such as indexing strategies, partitioning, or query optimizations.

---`,E="Database design",R="A template for creating database schema documentation.",q={id:"database-design",data:{...o.v,id:"database-design",title:E,description:R,data:M,tags:["database","infrastructure","dev"]},title:E,description:R,tags:[o.J.database,o.J.infrastructure,o.J.dev]},N=`# Frequently Asked Questions (FAQ)

## Introduction
Briefly introduce the purpose of this FAQ section and who it's intended for.

---

<details>
<summary><b>Question 1: What is the purpose of this product/service?</b></summary>
<p>
Answer: The purpose of our product/service is to...
</p>
</details>

<details>
<summary><b>Question 2: How do I get started with your product/service?</b></summary>
<p>
Answer: To get started, you'll want to...
</p>
</details>

<details>
<summary><b>Question 3: Are there any costs involved?</b></summary>
<p>
Answer: Our basic service is free, but we also offer...
</p>
</details>

<details>
<summary><b>Question 4: How can I contact support if I have issues?</b></summary>
<p>
Answer: If you're experiencing issues, you can contact our support team by...
</p>
</details>

<details>
<summary><b>Question 5: Where can I find more information about feature updates?</b></summary>
<p>
Answer: We regularly post updates and information about new features on our...
</p>
</details>

---

`,j="A template for creating a Frequently Asked Questions (FAQ) section.",_={id:"faq",data:{...o.v,id:"faq",title:"FAQ",description:j,data:N,tags:["faq"]},title:"FAQ",description:j,tags:[o.J.faq]},O=`# Meeting Minutes

## Meeting Information

**Meeting Title:** [Meeting Title Here]
**Date:** [Date Here]
**Time:** [Start Time] - [End Time]
**Location:** [Meeting Location/Video Call Link]

## Attendees

- [Name], [Role]
- [Name], [Role]
- [Name], [Role]
- *(Add more participants as needed)*

## Agenda

1. **[Agenda Item 1]** - Presenter: [Name]
2. **[Agenda Item 2]** - Presenter: [Name]
3. **[Agenda Item 3]** - Presenter: [Name]
4. *(Add more agenda items as needed)*

## Discussion Points

### [Agenda Item 1]

- Point 1: [Summary of discussion points]
- Point 2: [Summary of discussion points]
- *(Add more points as needed)*

### [Agenda Item 2]

- Point 1: [Summary of discussion points]
- Point 2: [Summary of discussion points]
- *(Add more points as needed)*

*(Repeat for each agenda item)*

## Decisions Made

- **[Decision 1]:** [Brief description of the decision, responsible persons, and any deadlines.]
- **[Decision 2]:** [Brief description of the decision, responsible persons, and any deadlines.]
- *(Add more decisions as needed)*

## Action Items

- **[Action Item 1]:** [Task description], Assigned to [Name], Due by [Date]
- **[Action Item 2]:** [Task description], Assigned to [Name], Due by [Date]
- *(Add more action items as needed)*

## Next Meeting

**Date:** [Next Meeting Date]
**Time:** [Next Meeting Time]
**Location:** [Next Meeting Location/Video Call Link]
**Agenda Items:**
- [Item 1]
- [Item 2]
- *(Add more tentative agenda items for the next meeting)*

## Summary

\`\`\`vega
{
  "$schema": "https://vega.github.io/schema/vega/v5.json",
  "description": "A more visually appealing representation of action items distribution by team member.",
  "width": 400,
  "height": 200,
  "padding": 5,

  "data": [
    {
      "name": "table",
      "values": [
        {"TeamMember": "Alice", "ActionItems": 4},
        {"TeamMember": "Bob", "ActionItems": 2},
        {"TeamMember": "Charlie", "ActionItems": 5},
        {"TeamMember": "Diana", "ActionItems": 3},
        {"TeamMember": "Ethan", "ActionItems": 1}
      ]
    }
  ],

  "scales": [
    {
      "name": "xscale",
      "type": "band",
      "domain": {"data": "table", "field": "TeamMember"},
      "range": "width",
      "padding": 0.1,
      "round": true
    },
    {
      "name": "yscale",
      "domain": {"data": "table", "field": "ActionItems"},
      "nice": true,
      "range": "height"
    },
    {
      "name": "color",
      "type": "ordinal",
      "domain": {"data": "table", "field": "TeamMember"},
      "range": {"scheme": "category20"}
    }
  ],

  "axes": [
    {"orient": "bottom", "scale": "xscale"},
    {"orient": "left", "scale": "yscale"}
  ],

  "marks": [
    {
      "type": "rect",
      "from": {"data": "table"},
      "encode": {
        "enter": {
          "x": {"scale": "xscale", "field": "TeamMember"},
          "width": {"scale": "xscale", "band": 1},
          "y": {"scale": "yscale", "field": "ActionItems"},
          "y2": {"scale": "yscale", "value": 0}
        },
        "update": {
          "fill": {"scale": "color", "field": "TeamMember"}
        },
        "hover": {
          "fill": {"value": "firebrick"}
        }
      }
    }
  ]
}
\`\`\``,H="Meeting notes",L="A template for creating meeting notes.",F={id:"meeting-notes",data:{...o.v,id:"meeting-notes",title:H,description:L,data:O,tags:["planning","notes"]},title:H,description:L,tags:[o.J.notes,o.J.planning]},U=`# Process Flow Documentation

## Introduction

This document outlines the workflow, process, or sequence for [Process Name], detailing each step from start to finish. It serves as a guide for team members to understand and follow the defined process efficiently.

---

## Process Overview

### Description

A brief overview of the process, including its purpose, scope, and the primary outcome it aims to achieve.

### Process Flow Diagram (Mermaid)

\`\`\`mermaid
graph LR
    A[Start] --\x3e B{Decision 1}
    B --\x3e|Option 1| C[Step 1]
    B --\x3e|Option 2| D[Step 2]
    C --\x3e D[Step 3]
    D --\x3e E{Decision 2}
    E --\x3e|Option 1| F[Step 4]
    E --\x3e|Option 2| G[Step 5]
    F --\x3e H[End]
    G --\x3e H
\`\`\`

Or Sequence Diagram:

\`\`\`mermaid
sequenceDiagram
    participant A as Actor
    participant S as System
    A->>+S: Start Process
    S--\x3e>-A: Step 1 Completed
    A->>+S: Step 2 Initiated
    S--\x3e>-A: Step 2 Completed
    Note over A,S: Decision Point
    A->>+S: Step 3 Initiated
    S--\x3e>-A: Process Completed
\`\`\`

---

## Step-by-Step Guide

Detailed instructions for each step in the process, ensuring clarity and ease of follow-through.

1. **Step 1**: Description and actions to be taken.
2. **Step 2**: Description and actions to be taken.
3. **Step 3**: Description and actions to be taken.
   - Note: Include any relevant details, tips, or warnings for each step.

---

## Alternatives

Discuss any alternative methods or shortcuts that exist within the process, including when and why they might be preferable.

- **Alternative 1**: Description and scenarios for use.
- **Alternative 2**: Description and scenarios for use.

---

## Error Handling

Describe common errors or issues that may arise during the process and how to address them effectively.

- **Error 1**: Description, cause, and resolution.
- **Error 2**: Description, cause, and resolution.

---
`,G="Process flow",B="A template for documenting a workflow or process flow.",J={id:"process-flow",data:{...o.v,id:"process-flow",title:G,description:B,data:U,tags:["planning"]},title:G,description:B,tags:[o.J.planning]},Y=`# Product Requirements Document (PRD)

## Product Name

### Document Version
[Version Number] - [Date]

### Table of Contents
- [Purpose](#purpose)
- [Scope](#scope)
- [Background](#background)
- [User Stories](#user-stories)
- [Functional Requirements](#functional-requirements)
- [Non-Functional Requirements](#non-functional-requirements)
- [Acceptance Criteria](#acceptance-criteria)
- [Appendices](#appendices)

---

### Purpose
Describe the purpose of this product or feature. What problem does it solve? Who is it for?

---

### Scope
Define the scope of the product or feature. What is included and what is explicitly excluded from this project?

---

### Background
Provide any background information necessary to understand the context. This may include a brief overview of the market, user research findings, or competitive analysis.

---

### User Stories
List the user stories that describe the end user's needs and how they will interact with the product or feature.
- **As a [User Role], I want [need or desire] so that [benefit].**

---

### Functional Requirements
Detail the functional requirements of the product or feature. These are statements of what the product must do.
- **[Requirement ID]**: Description of the requirement.

---

### Non-Functional Requirements
Outline the non-functional requirements, which are constraints on the system or attributes such as performance, usability, reliability, etc.
- **[Requirement ID]**: Description of the requirement.

---

### Acceptance Criteria
Specify the criteria that must be met for each requirement to be considered complete.
- **[Requirement ID]**: Acceptance criteria.

---

### Appendices
Include any additional information, such as glossary, reference materials, or document revision history.

---

For further information or queries regarding this document, please contact [Contact Information].`,W="Product Requirements Document",z="A template for creating a Product Requirements Document (PRD) to define the scope, features, and functionality of a product or feature.",Q={id:"product-requirements",data:{...o.v,id:"product-requirements",title:W,description:z,data:Y,tags:["planning","requirements"]},title:W,description:z,tags:[o.J.planning,o.J.requirements]},V=`# Project Proposal: [Project Name]

**Date:** [Insert Date]
**Prepared by:** [Your Name]
**Organization/Team:** [Your Organization/Team Name]

## Introduction

Provide a brief overview of the project proposal, including its purpose and significance. Highlight the primary objectives and the impact you anticipate the project will have on the target audience or the business.

## Background

Explain the context that led to this proposal. Discuss any current issues, opportunities, or developments that have made this project timely and relevant. Include data, research, or analysis that supports the need for this project.

## Proposal

### Overview

Describe the proposed project or feature in detail. Outline what you plan to achieve, the core components or features, and the benefits it will deliver.

### Objectives

List the specific objectives of the project. Use bullet points for clarity, and ensure each objective is measurable and achievable.

- Objective 1: Description
- Objective 2: Description
- Objective 3: Description

### Scope

Define the scope of the project, including what will and will not be covered. This helps set clear boundaries and expectations for the project's deliverables.

## Implementation

### Timeline

Provide a rough timeline for the project, including key milestones and deadlines. Use a list or a table to organize this information.

| Milestone         | Description           | Deadline  |
|-------------------|-----------------------|-----------|
| Milestone 1       | Milestone description | DD/MM/YY  |
| Milestone 2       | Milestone description | DD/MM/YY  |
| Milestone 3       | Milestone description | DD/MM/YY  |

### Resources Required

Detail the resources needed for the project, such as budget, personnel, tools, and technology. Explain how you plan to allocate these resources effectively.

### Risk Management

Discuss potential risks to the project and how you plan to mitigate them. This could include technical challenges, budget constraints, or timelines.

## Challenges

Identify any major challenges you anticipate facing during the project. Discuss how you plan to address these challenges to keep the project on track.

## Conclusion

Conclude your proposal by summarizing the key points and reiterating the importance of the project. Encourage feedback and invite discussion on the next steps.

*Thank you for considering this proposal. I look forward to discussing it further and exploring how we can collaborate to make this project a success.*
`,K="Project Proposal",X="A template for creating a project proposal document.",$={id:"project-proposal",data:{...o.v,id:"project-proposal",title:K,description:X,data:V,tags:["planning"]},title:K,description:X,tags:[o.J.planning]},Z=`# Readme Title

![Pipeline status](https://github.com/microsoft/TypeScript/workflows/CI/badge.svg) ![NPM Package](https://badge.fury.io/js/typescript.svg)

## Description

Briefly describe what your app does and its target audience. Highlight unique features or benefits that set your app apart from competitors.

## Getting Started

### Prerequisites

List any prerequisites needed to install and run your app, such as software dependencies, required tools, or external services.

### Installation

Provide step-by-step instructions on how to install your app. Include any necessary commands or scripts.

\`\`\`bash
# Example installation command
git clone https://yourrepositorylinkhere.com
cd your-app-name
npm install
npm start
\`\`\`

## Usage

Explain how to use your app with examples of its features in action. Include screenshots or GIFs to make this section more engaging.

### Basic Features

- Feature 1: Description
- Feature 2: Description
- Feature 3: Description

### Advanced Features

- Advanced Feature 1: Description
- Advanced Feature 2: Description

## Architecture

\`\`\`mermaid
graph TD
  A[Client] --\x3e|Request| B[Server]
  B --\x3e|Response| A
\`\`\`

## Contributing

Encourage contributions and detail the process for submitting pull requests to you. You can also link to a separate CONTRIBUTING.md file.

\`\`\`markdown
1. Fork the Project
2. Create your Feature Branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your Changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the Branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request
\`\`\`

## License

Specify the license under which your app is released, and include a link to the license text.

## Contact

Your Name - [@YourTwitter](https://twitter.com/YourTwitter) - email@example.com

Project Link: [https://github.com/yourprojectlink](https://github.com/yourprojectlink)

## Acknowledgments

- Mention any inspirations, code snippets, or libraries used in the project.
- Acknowledge contributors and any special thanks.`,ee="Readme",et="A template for creating a Readme file for your project.",ei={id:"read-me",data:{...o.v,id:"read-me",title:ee,description:et,data:Z,tags:["dev","faq"]},title:ee,description:et,tags:[o.J.dev,o.J.faq]},ea=`# Release Notes

## Version [Version Number]

### Release Date
[YYYY-MM-DD]

---

### Overview
Provide a brief introduction to this release, including any important or overarching themes or objectives.

---

### New Features
List new features and improvements in this release.
- **[Feature Name]**: Description of the feature and its benefits.

---

### Enhancements
Detail enhancements made to existing features.
- **[Enhancement Name]**: Description of the enhancement and its impact.

---

### Bug Fixes
Enumerate bugs that have been fixed.
- **[Bug ID]**: Description of the bug and its resolution.

---

### Known Issues
Outline any known issues or limitations in this release.
- **[Issue ID]**: Description of the issue and any potential workarounds.

---

### Upgrade Instructions
Provide step-by-step instructions for upgrading from previous versions.
1. **Preparation**: Steps to prepare for the upgrade, such as backing up data.
2. **Installation**: Instructions for installing the new version.
3. **Post-Installation**: Any steps required after installation, such as configuring new features.

---

### Additional Notes
Include any additional information or links to documentation, support articles, or other resources that might be helpful to users.

---

For more information or support, please visit [Your Support Website](http://example.com) or contact support@example.com.`,eo="Release Notes",en="A template for creating release notes for your project.",er={id:"release-notes",data:{...o.v,id:"release-notes",title:eo,description:en,data:ea,tags:["planning","notes"]},title:eo,description:en,tags:[o.J.notes,o.J.planning]},es=`# Technical Specification Document

## Introduction

Provide a brief overview of the document's purpose, the system or feature being described, and its intended audience. Summarize the main objectives and the scope of the technical specifications.

## Requirements

### Functional Requirements

List the functional requirements of the system or feature. Describe what it should do, including any specific functionality needs and user interaction requirements.

- Requirement 1: Description
- Requirement 2: Description
- Requirement 3: Description

### Non-Functional Requirements

Detail the non-functional requirements such as performance, reliability, scalability, and usability.

- Performance: Specific metrics or objectives
- Scalability: Expected growth and scaling capabilities
- Security: General security requirements

## Architecture

Describe the overall architecture of the system. Include a high-level overview and a detailed description of each component and how they interact with one another.

\`\`\`mermaid
graph LR;
    A[Client] --\x3e B[Server];
    B --\x3e C{Database};
    C --\x3e D((Cache));
    B --\x3e E[External API];
\`\`\`

*Example Mermaid diagram illustrating basic system architecture.*

## Interfaces

Detail the interfaces of the system, including user interfaces, APIs, and external systems interfaces.

### API Endpoints

List and describe the API endpoints, including request methods, parameters, and response formats.

\`\`\`plaintext
GET /api/resource
- Request Parameters: id (integer)
- Response: JSON object of the resource
\`\`\`

### External Interfaces

Describe any interfaces for interacting with external systems, including protocols, data formats, and expected interactions.

## Data Models

Describe the data models used within the system, including database schemas or data structures. Use code blocks to represent the models diagrammatically when possible.

\`\`\`plantuml
@startuml
!theme plain

class User {
  id: INT
  name: STRING
  email: STRING
  createdAt: DATETIME
}

class Post {
  id: INT
  userId: INT
  title: STRING
  content: TEXT
  createdAt: DATETIME
}

class Comment {
  id: INT
  postId: INT
  userId: INT
  content: TEXT
  createdAt: DATETIME
}

User "1" -- "0..*" Post : "writes"
Post "1" -- "0..*" Comment : "has"
User "1" -- "0..*" Comment : "comments"

@enduml
\`\`\`

*Example data model for a User entity.*

## Security Considerations

Discuss the security aspects of the system, including authentication, authorization, data encryption, and compliance with relevant security standards.

- Authentication: Methods for verifying user identity (e.g., OAuth, JWT)
- Data Encryption: Techniques for securing data at rest and in transit (e.g., TLS, AES encryption)
- Compliance: Any relevant security compliance standards (e.g., GDPR, HIPAA)`,el="Technical Specification",ec="A template for creating a software technical specification document.",ed={id:"technical-spec",data:{...o.v,id:"technical-spec",title:el,description:ec,data:es,tags:["dev","requirements"]},title:el,description:ec,tags:[o.J.dev,o.J.requirements]},eu=`# Tutorial/Guide Title

## Introduction
A brief introduction to the tutorial or guide. Explain what the reader will learn and the significance of the tutorial.

---

## Prerequisites
List any required knowledge, software, tools, or materials needed before starting the tutorial.

- Prerequisite 1
- Prerequisite 2
- Prerequisite 3

---

## Steps

### Step 1: [Title of Step 1]
Describe the first step in detail. Provide any necessary code snippets, commands, or screenshots.

### Step 2: [Title of Step 2]
Describe the second step. Continue with detailed instructions and include helpful resources as needed.

### Step 3: [Title of Step 3]
Continue with subsequent steps, providing clear and concise guidance for each part of the process.

---

## Tips
Offer helpful tips or shortcuts that can improve the learning experience or help with common challenges.

- Tip 1
- Tip 2
- Tip 3

---

## Common Issues
Address any common issues or problems that may arise during the tutorial, along with their solutions.

1. **Issue 1:** Description and solution.
2. **Issue 2:** Description and solution.
3. **Issue 3:** Description and solution.

---

## Further Reading
Provide links to additional resources for readers who want to explore the topic in more depth.

- [Resource 1](#)
- [Resource 2](#)
- [Resource 3](#)

---`,ep="Tutorial",em="A template for creating a tutorial or guide.",eh={id:"tutorial",data:{...o.v,id:"tutorial",title:ep,description:em,data:eu,tags:["notes"]},title:ep,description:em,tags:[o.J.notes]},eg=`# User Journey and Interaction Flow Documentation

## Introduction

This document provides a detailed overview of the user journey and interaction flows within [System/Platform Name]. It aims to map out how users navigate and interact with the system, identify their pain points, and suggest improvements to enhance the user experience.

---

## User Persona

- **Name:** [Persona Name]
- **Age:** [Age Range]
- **Occupation:** [Occupation]
- **Goals:** [Primary Goals with the System]
- **Challenges:** [Challenges Faced in Achieving Goals]

---

## User Journey Map

### Description

A brief description of the user journey, outlining the key stages from initial contact through to the completion of a goal within the system.

\`\`\`mermaid
journey
    title User Journey for [Persona Name]
    section [Stage 1 Name]
      [Action/Interaction]: [Persona Name]
      [Action/Interaction]: [Persona Name]
    section [Stage 2 Name]
      [Action/Interaction]: [Persona Name]
      [Action/Interaction]: [Persona Name]
    section [Stage 3 Name]
      [Action/Interaction]: [Persona Name]
\`\`\`

---

## Interaction Flow

### Description

An overview of the interaction flow, detailing how the user interacts with the system to achieve a specific task or goal.

\`\`\`mermaid
sequenceDiagram
    participant U as User
    participant S as System
    U->>+S: [Action/Interaction 1]
    S--\x3e>-U: [Response/Outcome]
    U->>+S: [Action/Interaction 2]
    S--\x3e>-U: [Response/Outcome]
\`\`\`

---

## Pain Points

Identify any difficulties, frustrations, or obstacles that users encounter throughout their journey and interaction with the system.

1. **Pain Point 1:** [Description]
2. **Pain Point 2:** [Description]
3. **Pain Point 3:** [Description]
...

---

## Improvements

Suggestions for improving the user experience based on the identified pain points and user feedback.

1. **Improvement 1:** [Suggestion and Expected Outcome]
2. **Improvement 2:** [Suggestion and Expected Outcome]
3. **Improvement 3:** [Suggestion and Expected Outcome]
... `,ef="User Journey",ey="A template for documenting user journeys and interaction flows.",eb={id:"user-journey",data:{...o.v,id:"user-journey",title:ef,description:ey,data:eg,tags:["planning","requirements"]},title:ef,description:ey,tags:[o.J.planning,o.J.requirements]},ew={id:"included-templates",get name(){return(0,a.Cj)("templateGallery.group.included.name")},help:{get text(){return(0,a.Cj)("templateGallery.group.included.help")}},items:[],folders:[{id:"generic",get name(){return(0,a.Cj)("templateGallery.folder.generic")},items:[D,y,_,eh]},{id:"technical",get name(){return(0,a.Cj)("templateGallery.folder.technical")},items:[l,p,k,q,ei,ed,S]},{id:"planning",get name(){return(0,a.Cj)("templateGallery.folder.planning")},items:[J,Q,$,eb,er,F]}]}},99920(e,t,i){var a=i(690489),o=i(964293);let n={id:"included-default",capability:a.dI.MARKDOWN,feature:"templates",searchTags:["included","markdown","template"],description:"",ownerType:a.eP.BUILT_IN,ownerId:"built_in",assetStorageId:"built_in",assetStorageType:a.GI.BUILT_IN,tags:[],title:"",storageParentId:"built_in",storageParentType:"built_in",type:"asset",metaData:{created:new Date(171e10),createdBy:"Capable",space:{}}};i.d(t,{},{J:{blogPost:{get text(){return(0,o.J)("catalogue.tag.blogPost")},color:"gray"},checklist:{get text(){return(0,o.J)("catalogue.tag.checklist")},color:"blue"},database:{get text(){return(0,o.J)("catalogue.tag.database")},color:"yellow"},design:{get text(){return(0,o.J)("catalogue.tag.design")},color:"purple"},dev:{get text(){return(0,o.J)("catalogue.tag.dev")},color:"blue"},faq:{get text(){return(0,o.J)("catalogue.tag.faq")},color:"blue"},included:{get text(){return(0,o.J)("catalogue.tag.included")},color:"green"},infrastructure:{get text(){return(0,o.J)("catalogue.tag.infrastructure")},color:"purple"},notes:{get text(){return(0,o.J)("catalogue.tag.notes")},color:"orange"},planning:{get text(){return(0,o.J)("catalogue.tag.planning")},color:"purple"},requirements:{get text(){return(0,o.J)("catalogue.tag.requirements")},color:"pink"}},v:n})},964293(e,t,i){i.d(t,{j:()=>r,J:()=>s});var a=i(995932),o=i(777213),n=JSON.parse('{"empty":{"mine":{"title":"No markdown found","description":"We couldn\'t find any markdown you\'ve added to pages in this space"},"all":{"title":"No markdown found","description":"We couldn\'t find any markdown added to pages"},"spaceTemplates":{"title":"No templates","description":"Create markdown templates as a starting point or for reuse in content"},"globalTemplates":{"title":"No templates created","description":"Create markdown templates as a starting point or for reuse in content"},"apiError":{"title":"Confluence API Failure","description":"We encountered an error while fetching data from Confluence. Please try refreshing the page or contact support if the issue persists."}},"help":{"welcome":"Welcome to Capable Markdown","docs":"View full documentation"},"overlay":{"saving":"Saving, please wait...","renameFailed":"Failed to rename folder","unknownError":"An unknown error occurred","rename":"Rename folder","name":"Name","namePlaceholder":"Enter a new name","action":{"confirm":"Confirm","cancel":"Cancel","save":"Save"}},"item":{"deleted":"Deleted Markdown","recentlyDeleted":"Recently deleted","moved":"Moved Markdown","recentlyMoved":"Recently moved","untitled":"Untitled markdown","noDescription":"no description"},"table":{"column":{"name":"Name","title":"Title","description":"Description","page":"Page","lastUpdated":"Last Updated","updatedBy":"Updated By","created":"Created","createdBy":"Created By"},"rename":{"loading":"Renaming markdown...","updating":"Updating to \\"{{title}}\\"","failed":"Failed to rename markdown","fetchFailed":"Could not fetch markdown data","renamed":"Markdown renamed to \\"{{title}}\\"","unexpected":"An unexpected error occurred"}},"section":{"gettingStarted":{"title":"Getting started","description":"Learn how to get started with markdown"},"content":{"title":"Markdown on pages","description":"View markdown that has been added on pages and other content"},"mine":{"title":"My markdown","description":"Markdown assets that you have added to pages"},"all":{"title":"All markdown","description":"All Markdown assets that have added to pages"},"templates":{"title":"Templates","description":"View markdown that has been added on pages and other content"},"spaceTemplates":{"title":"Space templates","description":"Templates you have created in this space"},"globalTemplates":{"title":"Global templates","description":"Templates that have been created in the global space"},"examples":{"title":"Examples","description":"A collection of starter templates to help you get started"},"fromUrl":{"title":"Markdown from URL","description":"Insert markdown from a URL"},"fromFile":{"title":"Markdown from file","description":"Insert markdown from a file attached to this page"},"fromScratch":{"title":"Markdown from scratch","description":"Make markdown from scratch"}},"heading":{"markdownOnPages":"Markdown on pages","templates":"Templates","create":"Create","about":"About"},"dismiss":"Dismiss","filter":{"search":"Search markdown","anyPage":"Any page","pageFilter":"Page filter"},"tag":{"blogPost":"BLOG POST","checklist":"CHECKLIST","database":"DATABASE","design":"DESIGN","dev":"DEV","faq":"FAQ","included":"INCLUDED","infrastructure":"INFRASTRUCTURE","notes":"NOTES","planning":"PLANNING","requirements":"REQUIREMENTS"},"templates":{"action":{"create":"Create","createTemplate":"Create template"},"tooltip":{"noGlobalSpace":"Global space not found or no access","preparing":"Preparing storage node...","noGlobalPermission":"You do not have permission to create global templates","noSpacePermission":"You do not have permission to create space templates"},"noGlobalAccess":{"title":"You don\'t have access to global templates","description":"Ask a space admin for access, or navigate to a different space."},"noSpaceAccess":{"title":"You don\'t have access to this space\'s templates","description":"Ask a space admin for access, or navigate to a different space."},"emptyFolder":{"title":"No templates in this folder","description":"Create a template here or drag templates from another folder"},"getHelp":"Get help","trash":{"refused":"You do not have permission to delete this template"},"import":{"rootOnly":"Imported to library root","moveFailed":"Moving \\"{{title}}\\" into the folder failed"},"globalSpace":"Global","includedFallback":"Included templates","folderFallback":"templates"}}');let r=(0,a.Hx)("markdown",{catalogue:n},{de:()=>i.e(21997).then(i.bind(i,800371)).then(e=>e.MARKDOWN_DE),nl:()=>i.e(88907).then(i.bind(i,937273)).then(e=>e.MARKDOWN_NL),es:()=>i.e(27405).then(i.bind(i,849952)).then(e=>e.MARKDOWN_ES),fr:()=>i.e(83529).then(i.bind(i,655541)).then(e=>e.MARKDOWN_FR)});function s(e,t){return(0,o.J8)(r)(e,t)}},958035(e,t,i){var a=i(995932),o=i(777213),n=i(390462);let r=(0,a.Hx)("markdownTemplates",{templateGallery:n},{de:()=>i.e(21997).then(i.bind(i,800371)).then(e=>e.MARKDOWN_DE),nl:()=>i.e(88907).then(i.bind(i,937273)).then(e=>e.MARKDOWN_NL),es:()=>i.e(27405).then(i.bind(i,849952)).then(e=>e.MARKDOWN_ES),fr:()=>i.e(83529).then(i.bind(i,655541)).then(e=>e.MARKDOWN_FR)});i.d(t,{},{Cj:function(e){return(0,o.J8)(r)(e)},OE:function(e,t,i){return e&&e&&Object.prototype.hasOwnProperty.call(n.item,e)?(0,o.J8)(r)(`templateGallery.item.${e}.${t}`):i},_T:function(e,t){return e&&Object.prototype.hasOwnProperty.call(n.folder,e)?(0,o.J8)(r)(`templateGallery.folder.${e}`):t}})},390462(e){e.exports=JSON.parse('{"item":{"checklist":{"title":"Checklist","description":"A template for creating a checklist of actions."},"blog-post":{"title":"Blog Post","description":"A template for creating a blog post."},"faq":{"title":"FAQ","description":"A template for creating a Frequently Asked Questions (FAQ) section."},"tutorial":{"title":"Tutorial","description":"A template for creating a tutorial or guide."},"api-documentation":{"title":"API Documentation","description":"A template for creating API documentation."},"architecture-design":{"title":"Architecture Design","description":"A template for creating a software architecture document."},"cheatsheet":{"title":"Cheatsheet","description":"A cheatsheet for markdown syntax."},"database-design":{"title":"Database design","description":"A template for creating database schema documentation."},"read-me":{"title":"Readme","description":"A template for creating a Readme file for your project."},"technical-spec":{"title":"Technical Specification","description":"A template for creating a software technical specification document."},"code-of-conduct":{"title":"Code of Conduct","description":"A template for creating a code of conduct for your community."},"process-flow":{"title":"Process flow","description":"A template for documenting a workflow or process flow."},"product-requirements":{"title":"Product Requirements Document","description":"A template for creating a Product Requirements Document (PRD) to define the scope, features, and functionality of a product or feature."},"project-proposal":{"title":"Project Proposal","description":"A template for creating a project proposal document."},"user-journey":{"title":"User Journey","description":"A template for documenting user journeys and interaction flows."},"release-notes":{"title":"Release Notes","description":"A template for creating release notes for your project."},"meeting-notes":{"title":"Meeting notes","description":"A template for creating meeting notes."}},"folder":{"generic":"General purpose","technical":"Technical documentation","planning":"Project Planning"},"group":{"included":{"name":"Included templates","help":"Here are some markdown templates you can use to get started"},"space":{"name":"Space specific templates","description":"Here are some markdown templates you and your team have created for this space"},"global":{"name":"Global templates","description":"Here are some markdown templates that have been made to be shared with your whole organisation"}}}')}}]);