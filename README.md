# Room Drawing Tool

A simple web tool that lets you sketch a plot and place rooms to scale.
Built as a civil engineering student project using HTML, CSS and JavaScript.

**Live demo:** https://sooryalekshmi-work.github.io/room-drawing-tool/

## Features
- Enter plot size and add rooms with name, size and position
- To-scale drawing with grid
- Checks for invalid inputs, rooms outside the plot and overlapping rooms
- Room areas, total area, open area and percentage of plot used
- Download the drawing as a PNG image

## Formulas used
- Room area = Room length x Room width
- Plot area = Plot length x Plot width
- Open area = Plot area - Total area of all rooms
- Rooms area % = (Total area of all rooms / Plot area) x 100

## Limitations
Rooms are simple rectangles. Wall thickness, doors, windows, columns and
building bylaws are not considered. This is an educational sketch, not an
approved architectural or structural drawing.
