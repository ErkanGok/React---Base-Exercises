import React, { useState } from 'react'
import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";
import people from './data'


function Review() {
    const [index, setIndex] = useState(0);
    const { name, job, image, text } = people[index];

    const nextPerson = () => {
        setIndex((index) => {
            let newIndex = index + 1;
            if (newIndex > people.length - 1) {
                newIndex = 0;
            }
            return newIndex;
        })
    }

    const prevPerson = () => {
        setIndex((index) => {
            let newIndex = index - 1;
            if (newIndex < 0) {
                newIndex = 4;
            }
            return newIndex;
        })
    }

    const randomPerson = () => {
        let randomNumber = Math.floor(Math.random() * people.length);
        setIndex(randomNumber);
    }

    return (
        <article className='rewiew'>
            <div className='img-container'>
                <img src={image} alt={name} />
            </div>
            <div className='name-job'>
                <h4 className='name'>{name}</h4>
                <p className='job'> {job} </p>
            </div>
            <p className='info'>{text}</p>
            <div className='button-container'>
                <button className='prev-btn'>
                    <FaChevronCircleLeft onClick={prevPerson} />
                </button>
                <button className='next-btn'>
                    <FaChevronCircleRight onClick={nextPerson} />
                </button>
            </div>
            <button className='random-btn' onClick={randomPerson}>
                Random Character
            </button>
        </article>
    )
}

export default Review
