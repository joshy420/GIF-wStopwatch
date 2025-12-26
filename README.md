

# ⏱️ Digital Stopwatch with GIF Control

## Abstract

This project presents the development of a **web-based Digital Stopwatch application** using **HTML, CSS, and JavaScript**. The application allows users to start, stop, and reset a stopwatch while dynamically controlling a GIF animation that reflects the running state of the timer. The project demonstrates core concepts of front-end web development, including DOM manipulation, timing functions, and interactive UI behavior.

---

## Project Description

The **Digital Stopwatch with GIF Control** is an interactive web application designed to measure elapsed time in a digital format. In addition to basic stopwatch functionality, the application visually enhances user interaction by playing a GIF animation when the stopwatch is running and pausing it when stopped. The project follows standard web development practices by separating structure, styling, and behavior into distinct files.

---

## Objectives

* Develop a functional digital stopwatch using JavaScript
* Demonstrate the use of `setInterval()` and `clearInterval()`
* Implement button-based event handling
* Control visual elements (GIF animation) through JavaScript
* Apply basic HTML and CSS for layout and styling

---

## Technologies Used

| Technology     | Purpose                                    |
| -------------- | ------------------------------------------ |
| **HTML5**      | Defines the structure of the stopwatch     |
| **CSS3**       | Handles layout, styling, and visual design |
| **JavaScript** | Implements stopwatch logic and GIF control |

---

## Features

* ▶️ Start, ⏸️ Stop, and 🔄 Reset stopwatch functionality
* ⏱️ Digital time display in `HH:MM:SS` format
* 🎞️ GIF animation plays while the stopwatch is running
* 🖼️ GIF animation pauses when the stopwatch is stopped
* 🧑‍💻 Simple and user-friendly interface
* 🌐 Runs in any modern web browser without dependencies

---

## How the Application Works

* **Start Button**

  * Begins time counting using `setInterval()`
  * Switches the static image to an animated GIF

* **Stop Button**

  * Pauses time using `clearInterval()`
  * Stops the GIF animation

* **Reset Button**

  * Resets the timer to `00:00:00`
  * Keeps the GIF paused

The GIF control is implemented by switching between an animated GIF and a static image.

---

## Project Structure

```
stopwatch-project/
│── index.html
│── style.css
│── script.js
│── running.gif
│── paused.png
│── README.md
```

---

## File Descriptions

| File          | Description                                  |
| ------------- | -------------------------------------------- |
| `index.html`  | Contains the stopwatch structure and buttons |
| `style.css`   | Handles layout, styling, and design          |
| `script.js`   | Contains stopwatch logic and GIF control     |
| `running.gif` | Animated image displayed while running       |
| `paused.png`  | Static image displayed when stopped          |
| `README.md`   | Project documentation                        |

---

## Installation and Usage

1. Ensure all project files are in the same directory.
2. Open `index.html` in any modern web browser.
3. Use the **Start**, **Stop**, and **Reset** buttons to control the stopwatch.

No additional installation or internet connection is required.

---

## Code Organization

* ✔ HTML, CSS, and JavaScript are separated
* ✔ JavaScript logic is organized into functions
* ✔ No inline CSS or JavaScript
* ✔ Clean and readable code structure

---

## Limitations

* Stopwatch measures time only in seconds (no milliseconds)
* GIF animation is simulated by image switching
* Time data is not saved after page refresh

---

## Future Improvements

* Add milliseconds and lap timer functionality
* Enhance UI with animations and modern styling
* Make the application fully mobile-responsive
* Allow users to upload custom GIFs
* Convert the application into a Progressive Web App (PWA)

---

## Learning Outcomes

This project enhanced understanding of:

* JavaScript timing functions
* Event handling and DOM manipulation
* Interactive UI behavior
* Modular front-end project structure

