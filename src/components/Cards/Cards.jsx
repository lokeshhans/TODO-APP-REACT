import React from 'react'
import "./Card.css"
import Icon from '../Icon/Icon'
function Cards({onPlay, player, index, gameEnded}) {
  let icon = <Icon />
  if(player == "X"){
    icon = <Icon name ={"cross"} />
  }else if(player == "O"){
    icon = <Icon name ={"circle"} />
  }

  return (
    <div className='card'  onClick={()=>!gameEnded && player == "" && onPlay(index)}>
        {icon}
    </div>
  )
}

export default Cards