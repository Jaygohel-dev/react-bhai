import React from 'react'

const Card = (props) => {
    console.log(props.age);
  return (
    <div>
        <div className="card">
       <img src="https://www.bugattipage.com/newspics14/brouillard-1b.jpg" alt="profile pic" />
      <h1>{props.user}</h1>
      <p>Lamet minima natus ullam officia nam sunt. unt sint libero iusto dolores culpa, eius numquam. Eaque voluptatum placeat iste excepturi natus cupiditate, accusantiu.</p>
      <button>View profile</button>
      
     </div>
    </div>
  )
}

export default Card