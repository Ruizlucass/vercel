import React from 'react'
import PropTypes from 'prop-types'

function GifCard({gif}) {
  return (
    <div className='gif-card'>
        <img src={gif.images.fixex_height.url} alt={gif.title}/>
    <p>{gif.title}</p>
    </div>
  )
}



export default GifCard
