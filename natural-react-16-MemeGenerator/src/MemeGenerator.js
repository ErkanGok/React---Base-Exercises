import React, {useState,useEffect} from 'react';
import './MemeGenerator.css';

export default function MemeGenerator() {

    const [topText, setTopText] = useState("");
    const [bottomText, setBottomText] = useState("");
    const [randomImage, setRandomImage] = useState("");
    const [allMemeImage, setAllMemeImage] = useState([]);

    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
        .then(res => res.json())
        .then(response => {
            const {memes} = response.data
            console.log(memes);
            setAllMemeImage(memes);
        })
    },[])

    function handleTopChange(e) {
        setTopText(e);
    }
    function handleBottomChange(e) {
        setBottomText(e);
    }
    function randomPhoto() {
        let randomNum = Math.floor(Math.random()*100);
        setRandomImage(allMemeImage[randomNum])
    }

  return (
    <div className='meme-form'>
        <div className='inputlar'>
            <input
            type='text'
            className='input'
            name='topText'
            placeholder='enter top text'
            value={topText}
            onChange={e => handleTopChange(e.target.value)}                  
            />
            <input
            type='text'
            className='input'
            name='bottomText'
            placeholder='enter bottom text'
            value={bottomText}
            onChange={e => handleBottomChange(e.target.value)}                  
            />
            <button onClick={() => randomPhoto()}>
                <div>
                    <span>
                        <p>
                            Generate Meme <p>: )</p>
                        </p>
                    </span>
                </div>
                <div>
                    <span>
                        <p>Thanks <p>:D</p></p>
                    </span>
                </div>
            </button>
            <div className='image'>
                <img src = {randomImage.url}/>
                <h2 className='top'>{topText}</h2>
                <h2 className='bottom'>{bottomText}</h2>
            </div>
        </div>
    </div>
  )
}
