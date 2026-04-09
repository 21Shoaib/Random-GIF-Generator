import axios from 'axios'
import React, { useEffect, useState } from 'react'
import useGif from '../Hooks/useGif'

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY

const Random = () => {
  // const [gif, setGif] = useState('')

  // async function fetchData() {
  //   console.log('API KEY:', API_KEY) // ← check this in browser console
  //   const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
  //   const output = await axios.get(url)
  //   // const imageSource = data.data.images.downsized_large.url;
  //   setGif(output.data.data.images.fixed_height.url)
  // }

  // useEffect(() => {
  //   try{
  //   setTimeout(() => {
  //   fetchData();
  // }, 1000);
  //   }
  //   catch(error){
  //     console.log(error)
  //   }
  // }, [])

  const {gif, fetchData} = useGif();

  const Handler = () => {
    fetchData()
  }

  return (
    <div className='bg-green-300 w-[500px] items-center flex justify-center flex-col rounded-lg h-[400px] gap-3'>
      <h2 className='text-1xl underline font-semibold'>A Random Gif</h2>
      <img src={gif} className='w-70 h-70 object-cover' alt="random gif" />
      <button onClick={Handler} className='bg-white text-gray-900 w-10/12 opacity-30 hover:bg-black hover:text-white'>Generate Gif</button>
    </div>
  )
}

export default Random