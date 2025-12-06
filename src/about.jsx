import React from 'react'
import './about.css'

export default function About() {
  return (
    <div className="about-container">

      <div className="about-left">
        <h1 className="about-heading text-center text-md-start">
          <span className="red-line">'</span> ABOUT US <span className="red-line">'</span>
        </h1>

        <p className="about-text">
          The passage experienced a surge in popularity during the 1960s when Letraset used it on
          their dry-transfer sheets, and again during the 90s as desktop publishers bundled the text
          with their software. Today it's seen all around the web; on templates, websites, and stock
          designs. Use our generator to get your own, or read on for the authoritative history of lorem ipsum.
        </p>

        <button className="read-btn">Read More</button>
      </div>

     
      <div className="about-right">
        <img
          src="https://themewagon.github.io/keto/images/about.png"
          className="about-img"
          alt="about"
        />
      </div>
    </div>
  )
}

