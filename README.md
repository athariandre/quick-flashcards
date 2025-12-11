# 📚 Flashcards App

A simple, beautiful flashcard application that runs in your browser!

## Features

- 🎨 Clean, modern interface
- 📁 Load multiple JSON files at once
- 🔄 Flip cards with a click
- ⌨️ Keyboard navigation support
- 📱 Responsive design

## How to Use

1. Open `index.html` in your web browser
2. The app automatically loads all flashcards from the `flashcards/` folder
3. Navigate through cards using:
   - **Next/Previous buttons**
   - **Arrow keys** (← →)
   - **Space bar or Enter** to flip cards
4. Click "Reshuffle Deck" to randomize the order again

## Adding New Flashcards

1. Create your JSON file and place it in the `flashcards/` folder
2. Add the filename to `flashcards/index.json` in the "files" array
3. Reload the page - your new flashcards will be included!

## JSON Format

The app supports three different JSON formats:

### Format 1: Simple Array
```json
[
    {
        "front": "Question here",
        "back": "Answer here"
    },
    {
        "front": "Another question",
        "back": "Another answer"
    }
]
```

### Format 2: Deck Object
```json
{
    "title": "Deck Name",
    "cards": [
        {
            "question": "Question here",
            "answer": "Answer here"
        }
    ]
}
```

### Format 3: Single Card
```json
{
    "front": "Question",
    "back": "Answer"
}
```

## Included Flashcard Sets

- `flashcards-flask.json` - REST APIs with Flask
- `flashcards-flask-mysql.json` - Flask with MySQL
- `flashcards-html.json` - HTML fundamentals
- `flashcards-json.json` - JSON format and usage
- `flashcards-mysql.json` - MySQL with Python
- `flashcards-normalization.json` - Database normalization
- `flashcards-sqlalchemy.json` - SQLAlchemy ORM
- `flashcards-xml.json` - XML structure and usage

## Quick Start

Just open `index.html` in any modern web browser. No installation or build process needed!

## Creating Your Own Flashcards

Create a JSON file following one of the formats above:
- Use "front"/"back" or "question"/"answer" as field names
- Place the file in the `flashcards/` folder
- Add the filename to `flashcards/index.json`
- The app will automatically load it on next refresh!

Enjoy learning! 🚀

