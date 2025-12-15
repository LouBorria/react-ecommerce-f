import React from 'react'
import { Link } from 'react-router-dom'

function Servicios() {
  return (
    <>
    <h1>Servicios</h1>
            <hr />
    <div style={{ width: '85%', margin: '0 auto' }}>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae deleniti animi quibusdam laudantium deserunt voluptatem culpa praesentium ab aut, ratione labore quam nam. Rerum esse est eveniet facere dolore? Recusandae..</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea velit dolore, eligendi animi, minus voluptate illum libero placeat enim qui incidunt vitae aliquam repellendus quisquam quaerat consectetur recusandae? Itaque, veritatis.</p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta totam inventore rem saepe voluptatibus consequatur beatae quo quaerat similique architecto velit expedita, ut excepturi aliquam. Cumque dolorum ipsa est! Veniam?Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate rem sit tenetur porro dicta sint ipsa. Dolor quis animi labore fuga nostrum at libero explicabo deleniti expedita, consequatur ab praesentium!Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta totam inventore rem saepe voluptatibus consequatur beatae quo quaerat similique architecto velit expedita, ut excepturi aliquam. Cumque dolorum ipsa est! Veniam?Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate rem sit tenetur porro dicta sint ipsa. Dolor quis animi labore fuga nostrum at libero explicabo deleniti expedita, consequatur ab praesentium!</p>
        <Link to="/"><button>Volver al Inicio</button></Link>
    </div>
    </>
  )
}

export default Servicios