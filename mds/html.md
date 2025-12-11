### Lecture: The Foundation of the Web - An Introduction to HTML

#### What is HTML?

HTML stands for **H**yper**T**ext **M**arkup **L**anguage. Let's break that down:

*   **HyperText:** This refers to text that contains links to other texts. It's the "hyper" that lets you jump from one page to another, forming the "web" of the World Wide Web.
*   **Markup Language:** This is the key part. A markup language is not a programming language. It doesn't perform logic or calculations. Instead, it uses a system of **tags** to "mark up" or annotate a text document, telling the web browser how to structure and display the content.

Think of it like this: If a webpage were a house, **HTML would be the structural frame**. It defines the rooms (header, footer), the windows, the doors, and the walls. It's the skeleton that gives the house its shape. The paint, furniture, and decorations (the visual style) would be CSS, and the electricity and plumbing (the interactivity) would be JavaScript. Today, we're focusing on building that strong, essential frame.

#### Core Concepts: Tags, Elements, and Attributes

HTML works by wrapping content in **tags**.

*   **Tags** are keywords surrounded by angle brackets: `<p>`, `<h1>`, `<img>`.
*   Most tags come in pairs: an **opening tag** (`<p>`) and a **closing tag** (`</p>`). The closing tag is identical to the opening one but has a forward slash before the keyword.
*   An **Element** is the complete package: the opening tag, the content inside, and the closing tag.

```html
<p>This is the content of the paragraph element.</p>
```

Some elements are "self-closing" because they don't wrap around content. An image, for example, is just a single point of content.

```html
<img src="path/to/my/image.jpg">
<!-- In modern HTML, the closing slash is optional: <img ... /> -->
```

**Attributes** provide additional information about an element. They are always included in the opening tag and come in `name="value"` pairs.

```html
<a href="https://www.example.com">This is a link to another website.</a>
```

In this example:

*   The element is an anchor (`<a>`).
*   The attribute is `href` (hypertext reference).
*   The value of the attribute is the URL `"https://www.example.com"`.

---

#### The Basic Structure of an HTML Document

Every HTML document follows a standard boilerplate structure.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Webpage</title>
</head>
<body>
    <!-- All visible content goes here! -->
    <h1>Hello, World!</h1>
    <p>This is my very first webpage.</p>
</body>
</html>
```

Let's dissect this:

1.  `<!DOCTYPE html>`: This is the very first thing in your document. It's a declaration that tells the browser, "Hey, this document is written in modern HTML (HTML5)."
2.  `<html>`: This is the root element. All other elements are nested inside it. The `lang="en"` attribute is important for accessibility and search engines, indicating the page's language.
3.  `<head>`: This section contains meta-information about the page. This content is **not** visible on the page itself. It includes:
    *   `<meta charset="UTF-8">`: Specifies the character encoding for the document. UTF-8 is the standard and supports almost all characters and symbols.
    *   `<meta name="viewport" ...>`: This is crucial for responsive design, ensuring your page looks good on all devices, from desktops to mobile phones.
    *   `<title>`: This is the text that appears in the browser tab or as the title in search engine results.
4.  `<body>`: This is where the magic happens! **All visible content**—headings, paragraphs, images, links, tables—goes inside the `<body>` tags.

---

#### Common HTML Elements: Your Building Blocks

Let's look at the most common elements you'll use to build your pages.

**Headings and Paragraphs**
Used to structure text content. Headings have a hierarchy from `<h1>` (most important) to `<h6>` (least important).

```html
<h1>Main Title of the Page</h1>
<h2>A Major Section</h2>
<p>This is a paragraph of text. It can contain sentences and other information.</p>
<h3>A Sub-section</h3>
<p>Another paragraph here.</p>
```

**Links (Anchors)**
The `<a>` tag creates hyperlinks. The `href` attribute is essential.

```html
<!-- An absolute link to an external site -->
<a href="https://www.google.com">Go to Google</a>

<!-- A relative link to another page on the same site -->
<a href="/about.html">About Us</a>
```

**Images**
The `<img>` tag embeds an image. It's self-closing.

```html
<img src="images/cute-cat.jpg" alt="A fluffy orange cat sleeping on a couch">
```

*   `src`: The path to the image file.
*   `alt`: **Alternative text**. This is one of the most important attributes. It describes the image for screen readers (used by visually impaired users) and is displayed if the image fails to load. **Always include `alt` text!**

**Lists**
You can create unordered (bulleted) lists or ordered (numbered) lists.

```html
<!-- Unordered List -->
<ul>
    <li>Apples</li>
    <li>Oranges</li>
    <li>Bananas</li>
</ul>

<!-- Ordered List -->
<ol>
    <li>First, preheat the oven.</li>
    <li>Second, mix the ingredients.</li>
    <li>Third, bake for 30 minutes.</li>
</ol>
```

---

#### Semantic HTML: Writing with Meaning

In the early days of the web, developers often used the `<div>` tag for everything. A `<div>` is just a generic "division" or container. While it works, it doesn't give any meaning to the content.

**Semantic HTML** means using tags that describe the *meaning* of the content they contain.

Why is this important?

*   **Accessibility:** Screen readers can use semantic tags to understand the layout of a page and help users navigate. A user can ask their screen reader to "jump to the main content" or "list all navigation links."
*   **SEO (Search Engine Optimization):** Search engines like Google can better understand your content, which can improve your ranking.
*   **Maintainability:** Your code is much easier for you and other developers to read and understand.

Here are some key semantic tags that replace generic `<div>`:

*   `<header>`: The introductory content for a page or section (e.g., logo, site title, main navigation).
*   `<nav>`: Contains major navigation links.
*   `<main>`: The main, unique content of the page. There should only be one `<main>` per page.
*   `<article>`: A self-contained piece of content (e.g., a blog post, a news story).
*   `<section>`: A thematic grouping of content.
*   `<aside>`: Secondary content, like a sidebar.
*   `<footer>`: The footer for a page or section (e.g., copyright info, contact links).

**Example of a Semantic Layout:**

```html
<body>
    <header>
        <h1>My Awesome Blog</h1>
        <nav>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <article>
            <h2>My First Blog Post</h2>
            <p>This is the content of my first post...</p>
        </article>
    </main>

    <footer>
        <p>&copy; 2024 My Awesome Blog</p>
    </footer>
</body>
```

---

#### Conclusion: Your Next Steps

Today, we've learned that HTML is the skeleton of the web. We've covered the core concepts of tags and attributes, the basic document structure, and the importance of using common and semantic elements to create meaningful, accessible, and well-structured webpages.