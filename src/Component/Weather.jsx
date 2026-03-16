import { useState } from "react";

const Weather=()=>{

    const [api,setApi]=useState(null);
 const [city,setCity]=useState("");
    function temp(){
                    // let city=document.getElementById("search").value;
        fetch(`https://api.weatherapi.com/v1/current.json?key=1eb42cd23c9f480cb1293941260103&q=${city}`)
        .then(res=>res.json())
    //    .then(data=>JSON.stringify(data))
       .then((data)=>{
        console.log(data)
        setApi(data)
       }).catch(err=>console.log(err))
    }
    return(
        <>
        <div className="
      bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 mx-auto mt-20 h-120 max-w-sm rounded-xl
        shadow-2xl shadow-blue-700 pt-5 px-3">
          <div className="flex items-center bg-white rounded-full shadow-xl overflow-hidden">
  <input
    type="text"
    placeholder="Search city..."
    value={city}
    onChange={(e) => setCity(e.target.value)}
    className="px-4 py-2 w-full outline-none text-black"
  />

  <button
    onClick={temp}
    className="bg-blue-600 hover:bg-blue-700 text-white p-3 transition cursor-pointer duration-200"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m1.85-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  </button>
</div> 
    { api?             
    
               (
                <div className="text-center mt-10 shadow-2xl">
                    <img src={`https:${api.current.condition.icon}`}   className="mx-auto h-35 shadow-2xl rounded-2xl" />
                    <div className="city">
                                    <h1 className="text-white font-bold text-5xl mt-3">{api.current.feelslike_c}
                                        <span className="font-light">°C</span> </h1>

                <h1 className="text-white font-medium text-2xl my-2    ">{api.location.name}</h1>
                </div>
                <div className="flex justify-around  py-10">
            <div className="humidity flex shadow-xl rounded-lg">
<img 
  src="https://cdn-icons-png.flaticon.com/512/414/414974.png" 
  alt="Humidity" 
  className="w-10 h-10"
/>
<div>
<h1 className="text-white font-medium text-md">{api.current.humidity}%</h1>    
<h1 className="text-white text-xs font-medium">Humidity</h1>
   </div>            
                </div>        
                    
           <div className="windspeed flex shadow-xl rounded-lg">
           <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-10 h-10 text-blue-200"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 8h13a3 3 0 100-6 3 3 0 00-3 3M2 12h15a3 3 0 110 6 3 3 0 01-3-3M4 16h9"
    />
  </svg>
  <div>
    <h1 className="text-white font-medium text-md ">{api.current.wind_kph}km/h</h1>
    <h1 className="text-white text-xs font-medium">Wind Speed</h1>
  </div>
            </div>  
                    
                    
         </div>
                 </div>
               ):(
                <div>
                
              <h1 className="text-center font-semibold text-3xl py-35 text-gray-200 shadow-2xl rounded-lg">Search City for Weather Forecast </h1>    
                </div>)}
             
             
         </div>
        </>
    )
}
export default Weather;