# Important: CSS/JS paths

This version uses root-relative asset paths:

- `/assets/css/styles.css`
- `/assets/js/main.js`

Upload the CONTENTS of this folder directly into the web root of the domain/subdomain, e.g. `grandairport.guestified.de/`.

Correct server structure:

```
/
  index.html
  assets/
    css/styles.css
    js/main.js
  hotel/index.html
  rooms-suites/index.html
  ...
```

Do not open HTML files from inside the ZIP archive. Extract the ZIP first.

For local preview, run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

If the website is installed in a subfolder rather than the domain root, either configure that subfolder as the document root or change `/assets/...` to the correct subfolder path.
