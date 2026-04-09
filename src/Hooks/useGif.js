import axios from 'axios'
import { useState, useEffect } from 'react'

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY

const useGif = (tag) => {
  const [gif, setGif] = useState('')

  async function fetchData() {
    try {
      const url = tag
        ? `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`
        : `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`

      const output = await axios.get(url)
      setGif(output.data.data.images.fixed_height.url)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [tag])

  return { gif, fetchData }
}

export default useGif