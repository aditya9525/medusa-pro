import React from 'react'
import Journal from './Journal'

export const metadata = {
  title: "The Journal | Verdure Atelier",
  description:
    "Stories stitched in silence. Explore the inspirations, materials, and meditations behind each collection — a slow unraveling of craft and consciousness.",
}

const page = () => {
  return (
    <div>
        <Journal/>
    </div>
  )
}

export default page