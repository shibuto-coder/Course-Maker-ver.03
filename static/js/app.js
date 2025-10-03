// App logic: Places Autocomplete + current location toggle + safe map init
let courseMap, routeMap, currentPosMarker, startAutocomplete, destAutocomplete;

function defaultCenter() {
  return {lat: 35.6895, lng: 139.6917};
}

function initMaps() {
  const center = defaultCenter();
  courseMap = new google.maps.Map(document.getElementById('course_map'), {center, zoom: 13});
  routeMap = new google.maps.Map(document.getElementById('route_map'), {center, zoom: 13});

  // Initialize autocompletes safely
  const startInput = document.getElementById('start_input');
  const destInput = document.getElementById('destination_route');

  try {
    startAutocomplete = new google.maps.places.Autocomplete(startInput, {fields: ['geometry', 'formatted_address', 'name']});
    destAutocomplete = new google.maps.places.Autocomplete(destInput, {fields: ['geometry', 'formatted_address', 'name']});

    startAutocomplete.addListener('place_changed', () => {
      const place = startAutocomplete.getPlace();
      if(place && place.geometry && place.geometry.location) {
        setStartLocation(place.geometry.location);
      }
    });

    destAutocomplete.addListener('place_changed', () => {
      const place = destAutocomplete.getPlace();
      // we do not automatically route here; user clicks Generate Route
    });
  } catch (e) {
    // If Places is not available, leave inputs as plain text
    console.warn('Places Autocomplete not available:', e);
  }

  // Setup current location toggle behavior
  const useCurrent = document.getElementById('use_current');
  useCurrent.addEventListener('change', () => {
    if(useCurrent.checked) {
      // disable manual input and try geolocation
      document.getElementById('start_input').disabled = true;
      acquireCurrentLocation();
    } else {
      document.getElementById('start_input').disabled = false;
      if(currentPosMarker) currentPosMarker.setMap(null);
      currentPosMarker = null;
    }
  });

  // If default checked, try geolocation on load
  if(document.getElementById('use_current').checked) acquireCurrentLocation();
}

function acquireCurrentLocation() {
  if(!navigator.geolocation) return showWarning('Geolocation is not supported by your browser.');
  navigator.geolocation.getCurrentPosition((pos) => {
    const latlng = {lat: pos.coords.latitude, lng: pos.coords.longitude};
    placeCurrentMarker(latlng);
    courseMap.setCenter(latlng);
    routeMap.setCenter(latlng);
  }, (err) => {
    console.warn('Geolocation error', err);
    showWarning('Unable to acquire current location. You can enter a start location manually.');
    document.getElementById('use_current').checked = false;
    document.getElementById('start_input').disabled = false;
  }, {enableHighAccuracy: true, timeout: 8000});
}

function placeCurrentMarker(latlng) {
  if(currentPosMarker) currentPosMarker.setMap(null);
  currentPosMarker = new google.maps.Marker({position: latlng, map: courseMap, title: 'Current location'});
  // Mirror marker on routeMap
  new google.maps.Marker({position: latlng, map: routeMap, title: 'Current location'});
}

function setStartLocation(googleLatLng) {
  const latlng = {lat: googleLatLng.lat(), lng: googleLatLng.lng()};
  placeCurrentMarker(latlng);
  courseMap.setCenter(latlng);
  routeMap.setCenter(latlng);
}

function showWarning(msg) {
  // For now simple alert; in future show inline UI.
  console.warn(msg);
}

function safeInit() {
  if(window.google && google.maps && google.maps.places) {
    initMaps();
  } else if(window.google && google.maps) {
    // Maps loaded but not Places library
    initMaps();
    showWarning('Google Places library not loaded; autocomplete disabled.');
  } else {
    document.getElementById('course_map').innerText = 'Map library not loaded. Add your API key in index.html or .env.';
    document.getElementById('route_map').innerText = 'Map library not loaded.';
  }
}

document.addEventListener('DOMContentLoaded', function(){
  safeInit();

  document.getElementById('generate_course').addEventListener('click', function(){
    // Basic safe course visualization: draw a circle and simple polyline approximation
    const val = parseFloat(document.getElementById('course_value').value);
    if(isNaN(val) || val <= 0) return alert('Enter a positive number for distance or time.');
    const mode = document.getElementById('course_mode').value;
    // interpret mode: distance in km, time in min (assume 8 km/h for run/cycle variable)
    let distanceKm = mode === 'distance' ? val : (val / 60) * 8;
    const radiusMeters = distanceKm * 1000 / (2 * Math.PI) * 1.0; // rough conversion to radius for loop

    const center = currentPosMarker ? currentPosMarker.getPosition() : courseMap.getCenter();
    if(!center) return alert('No valid center location.');

    // Draw circle and approximate polyline
    new google.maps.Circle({center, radius: radiusMeters, map: courseMap, fillOpacity:0.06, strokeOpacity:0.6});
    const points = computeCirclePoints(center, radiusMeters, 48);
    new google.maps.Polyline({path: points, map: courseMap, strokeColor: '#1e40af', strokeOpacity: 0.9, strokeWeight: 3});
  });

  document.getElementById('generate_route').addEventListener('click', function(){
    alert('Generate route will be implemented in feature/route-gen. For now use destination input.');
  });
});

// Utility from original example
function computeCirclePoints(center, radius, numPoints) {
  var points = [];
  for (var i = 0; i < numPoints; i++) {
    var angle = i * (360 / numPoints);
    var point = google.maps.geometry.spherical.computeOffset(center, radius, angle);
    points.push(point);
  }
  return points;
}

