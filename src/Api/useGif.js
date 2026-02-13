import React, { useRef } from "react";
import { useState,useEffect } from "react";
import axios from "axios";

const apiKey=import.meta.env.VITE_GIPHY_API_KEY
function useGif(value){
  const [data,setData]=useState([])
  const lastQuery=useRef(null)
  useEffect(()=>{
    if(!value) return
    if(lastQuery.current===value) return
    lastQuery.current=value
    async function getData(){
      try{
        const response= await axios.get(`https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${value}&limit=12`)
        setData(response)  
      }
      catch(err){
        console.log("gify error",err?.response?.status)
      }
      
    }
    getData()
  },[value])
  return data
}

export default useGif