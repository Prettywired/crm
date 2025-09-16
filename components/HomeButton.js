"use client";
import React, { use } from "react";
import { useState } from "react";


function HomeButton(){
    const [count, SetCount]= useState(0);
    return (
        <div className="flex flex-col gap-4 items-center p-4 rounded-lg shadow-lg">
    <h1 className="text-2xl font-bold">Counter: {count}</h1>
    <button onClick={()=> SetCount((prev)=> prev-1)}>-</button>
    <button onClick={()=>SetCount((prev)=> prev+1)}>+</button>
    

</div>
)}

export default HomeButton;