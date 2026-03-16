# GGR472 Lab 4: Incorporating GIS analysis into web maps using Turf.js
 
## Overview
This project visualizes collisions involving cyclists and pedestrians data in Toronto. The map uses Turf.js to perform spatial analysis. Collision points are aggregated into hexagons and displayed using a color gradient that represents the number of collisions per hexagon.


## Repository Contents
- `data/pedcyc_collision_06-21.geojson`: Data file containing point locations of road collisions involving pedestrian and cyclists between 2006 and 2021 in Toronto 
- `instructions/GGR472_Lab4`: Instructions document explaining steps required to complete the lab
- `index.html`: HTML file to render the map
- `style.css`: CSS file for positioning the map interface
- `script.js`: JavaScript file template to be updated to include code that creates and visualizes and hexgrid map based on the collision data
   

## Map Features
- Collision points aggregated into hexagons
- Color gradient representing collision density
- Pop-up displaying collision counts for each hexagon
- Toggle to hide hexagons with zero collisions
- Toggle displaying top five hexagons with the highest collision counts
- Legend 

## Data Source
Motor Vehicle Collisions Involving Killed or Seriously Injured Persons 
Source: City of Toronto Open Data Portal.
Link: https://open.toronto.ca/dataset/motor-vehicle-collisions-involving-killed-or-seriously-injured-persons/
