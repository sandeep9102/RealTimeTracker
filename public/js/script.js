const socket=io();
if(navigator.geolocation){
    navigator.geolocation.watchPosition((position)=>{
        const{ lattitude,longitude} = position.coords;
        socket.emit("send-location",{lattitude,longitude});
    },
    (error)=>{
        console.error(error);
    },
    {
        enableHighAccuracy:true,
        timeout:5000,
        maximumAge:0,//such that caching will not happen
        

    }
    );
}

L.map("map").setView([0,0],10);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
   attribution:"OpenStreetMap"  
 }).addTo(map)