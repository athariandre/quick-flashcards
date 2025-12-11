### Lecture: XML - The Original Standard for Structured Data

Hello everyone. In our last session, we discussed JSON and how it's used to transport data across the web. Today, we're going to look at its predecessor, a technology that laid the groundwork for modern data interchange: **XML**.

While JSON has become the favorite for modern web APIs, XML is far from obsolete. It's a powerful, strict, and highly versatile format that you will encounter in many enterprise systems, configuration files, and document standards.

---

#### What is XML?

XML stands for **E**xtensible **M**arkup **L**anguage. Let's break this down:

*   **Markup Language:** Like HTML, it uses tags to annotate information. However, there's a critical difference: XML is **not** about displaying data; it's about **describing data**. An XML tag tells you *what the data is*, not *how it should look*.
*   **Extensible:** This is the most important part. Unlike HTML, which has a predefined set of tags (`<p>`, `<h1>`, `<div>`, etc.), XML allows you to **define your own tags**. You create a vocabulary that makes sense for your specific data.

Think of it this way: If you have a piece of data, `19.99`, what is it? A price? A weight? A temperature? XML forces you to be explicit:

```xml
<price>19.99</price>
```

Now, there is no ambiguity. The data has context and meaning.

---

#### The Structure of an XML Document

Every "well-formed" XML document follows a strict set of rules, which makes it predictable and easy for a machine to parse.

1.  **The Prologue (Optional but Recommended):** The document should start with a prologue that declares the XML version and character encoding.
    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    ```
2.  **A Single Root Element:** An XML document must have exactly one root element that contains all other elements. It's the parent of the entire document tree.
3.  **All Elements Must Have a Closing Tag:** Every opening tag (`<note>`) must have a corresponding closing tag (`</note>`). For elements with no content, you can use a self-closing tag (`<image/>`).
4.  **Tags are Case-Sensitive:** `<Message>` is a different tag from `<message>`.
5.  **Proper Nesting:** Elements must be nested correctly, like Russian dolls.
    *   **Correct:** `<p><b>Hello</b></p>`
    *   **Incorrect:** `<p><b>Hello</p></b>`
6.  **Attributes Must Be Quoted:** Attribute values must always be enclosed in quotes (single or double).

#### Example: A Simple Note

Here is a simple but complete XML document.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<note>
  <to>Tiana</to>
  <from>Javier</from>
  <heading>Reminder</heading>
  <body>Don't forget our meeting at 3 PM!</body>
</note>
```

Here, `<note>` is the **root element**. `<to>`, `<from>`, `<heading>`, and `<body>` are **child elements** of `<note>`.

#### Example with Attributes

Attributes are used to provide metadata about an element. They are key-value pairs inside the opening tag.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<bookstore>
  <book category="FICTION">
    <title lang="en">The Great Gatsby</title>
    <author>F. Scott Fitzgerald</author>
    <year>1925</year>
    <price>10.99</price>
  </book>
  <book category="SCIENCE_FICTION">
    <title lang="en">Dune</title>
    <author>Frank Herbert</author>
    <year>1965</year>
    <price>12.99</price>
  </book>
</bookstore>
```

In this example, `category` and `lang` are attributes that provide extra information about the `<book>` and `<title>` elements, respectively.

---

#### XML vs. JSON

JSON has largely replaced XML in the world of web APIs. Let's compare how the same data is represented in both formats to understand why.

**XML Version:**
```xml
<user>
  <userId>12345</userId>
  <username>webdev_student</username>
  <isActive>true</isActive>
  <courses>
    <course>HTML</course>
    <course>CSS</course>
    <course>JavaScript</course>
  </courses>
</user>
```

**JSON Version:**
```json
{
  "userId": 12345,
  "username": "webdev_student",
  "isActive": true,
  "courses": [
    "HTML",
    "CSS",
    "JavaScript"
  ]
}
```

**Key Differences:**
*   **Verbosity:** XML is much more "wordy" due to its use of closing tags. This makes XML files larger and slower to transmit over a network.
*   **Parsing:** JSON maps directly to native objects in JavaScript and dictionaries/maps in other languages, making it extremely easy to parse. Parsing XML requires a dedicated XML parser and navigating a tree structure (the DOM - Document Object Model), which is generally more complex.
*   **Data Types:** JSON has a built-in understanding of data types (string, number, boolean, array). In XML, all data is fundamentally a string unless a schema (like an XSD) is used to define the data types.

---

#### Where is XML Still Used?

Despite the rise of JSON, XML is a cornerstone technology in many areas:

*   **Configuration Files:** Many applications use XML for configuration. Examples include Java's Maven (`pom.xml`), Spring (`beans.xml`), and Android (`AndroidManifest.xml`). Its strictness and support for comments make it ideal for this.
*   **Document Formats:** Modern office documents are actually XML in disguise. A `.docx` (Microsoft Word) or `.odt` (OpenOffice) file is a ZIP archive containing multiple XML files that define the content, styling, and structure.
*   **Vector Graphics:** **SVG** (Scalable Vector Graphics) is an XML-based format for describing two-dimensional graphics.
*   **Enterprise Web Services:** Older, enterprise-grade web services often use **SOAP** (Simple Object Access Protocol), which sends messages formatted in XML.
*   **Data Validation:** XML has powerful schema languages like **DTD** (Document Type Definition) and **XSD** (XML Schema Definition) that allow you to define a strict set of rules for what constitutes a "valid" document. This is a major advantage in systems where data integrity is critical.

---

#### Conclusion

XML is a powerful and mature technology for describing structured data. Its key strengths are its **extensibility**, its **human-readable format**, and its robust support for **validation** through schemas.

While it has been superseded by JSON for many modern web API use cases due to its verbosity, understanding XML is essential for any well-rounded developer. You will inevitably encounter it in configuration files, legacy systems, and complex document standards.