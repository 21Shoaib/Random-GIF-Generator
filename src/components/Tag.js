import axios from 'axios'
import React, { useEffect, useState } from 'react'
import useGif from '../Hooks/useGif'

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY

const Tag = () => {
  const [tag, setTag] = useState('')
//   const [gif, setGif] = useState('')

//   async function fetchData() {
//     console.log('API KEY:', API_KEY) // ← check this in browser console
//     const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`
//     const output = await axios.get(url)
//     // const imageSource = data.data.images.downsized_large.url;
//     setGif(output.data.data.images.fixed_height.url)
//   }

//   useEffect(() => {
//     try{
//     setTimeout(() => {
//     fetchData();
//   }, 1000);
//     }
//     catch(error){
//       console.log(error)
//     }
//   }, [])

const {gif, fetchData} = useGif(tag);

  const Handler = (tag) => {
    fetchData()
  }

  function changeHandler(event){
    setTag(event.target.value)

  } 

  return (
    <div className='bg-blue-300 w-[500px] items-center flex justify-center flex-col rounded-lg h-[500px] gap-4'>
      <h2 className='text-1xl underline font-semibold'>A Random Gif</h2>
      <img src={gif} className='w-70 h-70 object-cover' alt="random gif" />
     <input
  onChange={changeHandler}
  value={tag}
  placeholder="Enter tag"
  className="bg-white text-gray-900 w-10/12 px-2 py-1 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
/>
      <button onClick={Handler} className='bg-white text-gray-900 w-10/12 opacity-30 hover:bg-black hover:text-white'>Generate Gif</button>
    </div>
  )
}


export default Tag
