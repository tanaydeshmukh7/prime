# Prime Energy Website

A fully functional, animated landing page for Prime Energy Drinks, built with vanilla HTML, CSS, and JavaScript.

## Project Structure

```
prime-website/
├── public/
│   ├── index.html       # Main entry point
│   ├── css/
│   │   └── styles.css   # Styles and animations
│   ├── js/
│   │   └── script.js    # Logic and interactions
│   ├── videos/          # WebP video assets
│   └── images/          # Image assets
├── firebase.json        # Firebase hosting config
└── .firebaserc          # Firebase project alias
```

## Features

- **Animations**: Powered by AOS (Animate On Scroll) and custom CSS keyframes.
- **Glassmorphism**: Modern UI transparency effects.
- **Responsive**: Fully optimized for Mobile, Tablet, and Desktop.
- **Performance**: Lazy loading for videos and images.

## Deployment

This project is ready for Firebase Hosting.

1.  **Install Firebase CLI** (if not already installed):

    ```bash
    npm install -g firebase-tools
    ```

2.  **Login to Firebase**:

    ```bash
    firebase login
    ```

3.  **Initialize/Select Project** (if not using the pre-configured alias):

    ```bash
    firebase use --add
    ```

4.  **Deploy**:
    ```bash
    firebase deploy
    ```

## Local Development

To run locally, you can use the Firebase Emulator or any static server:

```bash
firebase emulators:start
# OR
python -m http.server -d public
```
