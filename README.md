# Tiny Surprise V2

A romantic static website built with simple HTML, CSS, and JavaScript.

## Edit the surprise

Most personal content is in `memories.js`:

- `returnDate` controls the countdown.
- `memories` controls the memory cards.
- `letters` controls the letter vault.
- `countdownMessages` controls the messages shown as the date gets closer.

## Add your assets

- Put your main song at `assets/audio/your-song.mp3`.
- Put photos in `assets/photos/`.
- To show a real photo, update the photo section in `index.html`.

## Run locally

Open `index.html` in a browser.

For the cleanest local test, run a tiny server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
