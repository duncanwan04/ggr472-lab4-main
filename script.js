/*--------------------------------------------------------------------
GGR472 LAB 4: Incorporating GIS Analysis into web maps using Turf.js 
--------------------------------------------------------------------*/

/*--------------------------------------------------------------------
Step 1: INITIALIZE MAP
--------------------------------------------------------------------*/
// Define access token
mapboxgl.accessToken = "pk.eyJ1IjoiZHVuY2FuLXdhbjA0IiwiYSI6ImNta2U4Y3c1MTA0ZjczZW9mMXpqc2VidmoifQ.RxHABogPiEWD0gDBm5pA8w";

// Initialize map and edit to your preference
const map = new mapboxgl.Map({
    container: 'map', // container id in HTML
    style: 'mapbox://styles/duncan-wan04/cmlgpvpnz000t01s32ah007xw',  // ****ADD MAP STYLE HERE *****
    center: [-79.39, 43.65],  // starting point, longitude/latitude
    zoom: 11 // starting zoom level
});


/*--------------------------------------------------------------------
    Step 3: CREATE BOUNDING BOX AND HEXGRID
--------------------------------------------------------------------*/
//HINT: All code to create and view the hexgrid will go inside a map load event handler
//      First create a bounding box around the collision point data
//      Access and store the bounding box coordinates as an array variable
//      Use bounding box coordinates as argument in the turf hexgrid function
//      **Option: You may want to consider how to increase the size of your bbox to enable greater geog coverage of your hexgrid
//                Consider return types from different turf functions and required argument types carefully here

let collishex;

map.on('load', async () => {
    /*--------------------------------------------------------------------
    Step 2: VIEW GEOJSON POINT DATA ON MAP
    --------------------------------------------------------------------*/
    /* im not sure why but i just have to use the async function in order to use the fetch function */
    const collision_url = await fetch("https://raw.githubusercontent.com/duncanwan04/ggr472-lab4-main/refs/heads/main/data/pedcyc_collision_06-21.geojson");
    const collision_data = await collision_url.json();


    const envresult = turf.envelope(collision_data);

    bboxgeojson = {
        "type": "FeatureCollection",
        "features": [envresult]
    };

    console.log(bboxgeojson.features[0].geometry.coordinates);
    /// returns an array (indexed 0, so the first number will always be 0, if not, it will cause error)

    console.log(bboxgeojson.features[0].geometry.coordinates[0][0]);
    /// first point 

    console.log(bboxgeojson.features[0].geometry.coordinates[0][1]);
    /// second point 
    
    console.log(bboxgeojson.features[0].geometry.coordinates[0][0][0]);
    console.log(bboxgeojson.features[0].geometry.coordinates[0][0][1]);
    /// long lat of first point

    const bboxscaled = turf.transformScale(envresult, 1.10);
    const bboxcoords = [
        bboxscaled.geometry.coordinates[0][0][0],
        bboxscaled.geometry.coordinates[0][0][1],
        bboxscaled.geometry.coordinates[0][2][0],
        bboxscaled.geometry.coordinates[0][2][1],
    ];
    const hexgrid = turf.hexGrid(bboxcoords, 0.5, {units: "kilometers"});

    console.log("collision_data:", collision_data);
    console.log("collision_data:", collision_data);


    // map.addSource("hexgrid", {
    //     type: "geojson",
    //     data: hexgrid
    // });

    // map.addLayer({
    //     id: "hexgrid-layer",
    //     type: "fill",
    //     source: "hexgrid",
    //     paint: {
    //         "fill-color": "#4cb085",
    //         "fill-opacity": 0.5
    //     }
    // });

    /*--------------------------------------------------------------------
    Step 4: AGGREGATE COLLISIONS BY HEXGRID
    --------------------------------------------------------------------*/
    //HINT: Use Turf collect function to collect all '_id' properties from the collision points data for each heaxagon
    //      View the collect output in the console. Where there are no intersecting points in polygons, arrays will be empty


    // for each polygon in hexgrid, find all the points in collision_data that are within the polygon,
    // take the id number of each point then store it as an array called values (this is a property)
    // stored in each hexagon called values 
    collishex = turf.collect(hexgrid, collision_data, "_id", "values");

    let maxcollis = 0;

    collishex.features.forEach((feature) => {
        // for each feature (polygon), count the number of items in the values array (thats the number of collision points/collisions)
        // make a new variable in the properties section for each polygon called "COUNT" and we'll store the length in that variable
        feature.properties.COUNT = feature.properties.values.length;
        // replaces/updates maxcollisions as you loop through each polygon. value will increase as you loop and u will end up with the biggest 
        // number of collisions that happened in any polygon
        if (feature.properties.COUNT > maxcollis){
            maxcollis = feature.properties.COUNT;
        }
    });
    console.log(maxcollis);
    // returns 55

    // for later
        const counts = collishex.features.map(f => f.properties.COUNT);
        // ... takes everye element inside counts and put it in a new array
        const sorted = [...counts].sort((a,b) => b-a);
        top5 = sorted[4];

    map.addSource("collishex", {
        type: "geojson",
        data: collishex
    });

    map.addLayer({
        id: "collishex-layer",
        type: "fill",
        source: "collishex",
        paint: {
            "fill-color": [
                "interpolate",
                ["linear"],
                ["get", "COUNT"],
                0, "#FFFFFF",
                maxcollis, "#BF0000"
            ],
            "fill-opacity": 0.6
        }
    });
});






// /*--------------------------------------------------------------------
// Step 5: FINALIZE YOUR WEB MAP
// --------------------------------------------------------------------*/
//HINT: Think about the display of your data and usability of your web map.
//      Update the addlayer paint properties for your hexgrid using:
//        - an expression
//        - The COUNT attribute
//        - The maximum number of collisions found in a hexagon
//      Add a legend and additional functionality including pop-up windows


/// filters for hexagons with no collisions
const checkbox1 = document.getElementById('checkbox1');
    checkbox1.addEventListener('change', () =>{
        if (checkbox1.checked) {
            map.setFilter('collishex-layer', [">", ["get", "COUNT"], 0]);
        } else {
            map.setFilter('collishex-layer', null);
        }
    })

/// filters for most severe 5 hexagons
const checkbox2 = document.getElementById('checkbox2');
    checkbox2.addEventListener('change', () =>{
        if (checkbox2.checked) {
            map.setFilter('collishex-layer', [">=", ["get", "COUNT"], top5]);
        } else {
            map.setFilter('collishex-layer', null);
        }
    })

/// Adding pop-up menu 
map.on('click', 'collishex-layer', (e) => {
    const count = e.features[0].properties.COUNT; /// to simplify code below
    new mapboxgl.Popup() // Declare new popup object on each click
        .setLngLat(e.lngLat) // Use method to set coordinates of popup based on mouse click location
        .setHTML(
            "Collisions in hexagon: " + count)
        .addTo(map); // Show popup on map
});
