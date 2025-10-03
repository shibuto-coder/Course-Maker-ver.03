// Minimal app skeleton for Course Maker MVP
let courseMap, routeMap, currentPos;

function initMapsFallback() {
  const defaultCenter = {lat: 35.6895, lng: 139.6917};
  courseMap = new google.maps.Map(document.getElementById('course_map'), {center: defaultCenter, zoom: 13});
  routeMap = new google.maps.Map(document.getElementById('route_map'), {center: defaultCenter, zoom: 13});
}

function safeInit() {
  if(window.google && google.maps) initMapsFallback();
  else {
    document.getElementById('course_map').innerText = 'Map library not loaded. Add your API key in index.html or .env.';
    document.getElementById('route_map').innerText = 'Map library not loaded.';
  }
}

document.addEventListener('DOMContentLoaded', function(){
  safeInit();

  document.getElementById('generate_course').addEventListener('click', function(){
    alert('Generate course clicked (skeleton).');
  });

  document.getElementById('generate_route').addEventListener('click', function(){
    alert('Generate route clicked (skeleton).');
  });
});
