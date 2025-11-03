import React from 'react'
import "../styles/amazon.css"
import list from '../data';
import Cards from './card';

export default function amazon({handleClick}) {
  return (
    <section>
        {list.map((item) => (
            <Cards key = {item.id} item={item} handleClick={handleClick}/>
        ))}
    </section>
  )
}
