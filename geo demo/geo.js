function start() {
  // console.log('here');

  // Geolocation API
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log(position);
      },
      (error) => {
        console.error("Error obtaining location", error);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 600000,
        timeout: 1000,
      }
    );
  }
}
