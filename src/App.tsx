import './App.css'
import {useRef, useState} from "react";
import flowerCat from './assets/images/flowerCat.gif';
import sittingCat from './assets/images/secondGif.gif';
import beggingCat from './assets/images/thirdGif.gif';
import pleaseCat from './assets/images/forthGif.gif';
import cryingCat from './assets/images/cryingCat.gif';
import loveCat from './assets/images/loveCat.gif';

function App() {

    const [title, setTitle] = useState("Hey Cutie!");
    const[msgIndex, setMsgIndex] = useState(0);
    const[imageIndex, setImageIndex] = useState(0);
    const[noPos, setNoPos] = useState(null);

    const[accepted, setAccepted] = useState(false)

    const cardRef = useRef(null);
    const noRef = useRef(null);
    const moveRandomly = () => {
        const card = cardRef.current;
        const noBtn = noRef.current;

        if(!card || !noBtn) return;

        const cardRect = card.getBoundingClientRect();

        const btnW = noBtn.offsetWidth;
        const btnH = noBtn.offsetHeight;

        const padding = 16;

        const maxX = cardRect.width - btnW - padding;
        const maxY = cardRect.height - btnH - padding;

        const left = Math.floor(Math.random() * maxX) + padding;
        const top = Math.floor(Math.random() * maxY) + padding;

        setNoPos({left,top})
    }

    const messages = [
        "Will you be my Valentine ?",
        "Are you sure ?",
        "Please baby...",
        "Don't do this to me",
        "You are breaking my heart...",
        "You have no choice now!"
    ]

    const images = [
        flowerCat,
        sittingCat,
        beggingCat,
        pleaseCat,
        cryingCat,
        loveCat
    ]


    const [yesScale, setYesScale] = useState(1);
    const [escapeCount, setEscapeCount] = useState(0)

    const isFinal = msgIndex === messages.length - 1;
    const handleNoClick = () => {
        setTitle("Wait...")


        setMsgIndex((i) => Math.min(i + 1, messages.length - 1));

        setImageIndex((i) => Math.min(i + 1, images.length - 1));

        setYesScale((s) => Math.min(s + 0.18, 2.2));

        if(msgIndex < messages.length - 1) {
            setMsgIndex(msgIndex + 1);
            setImageIndex(imageIndex + 1)
        }

        moveRandomly();
    }
    const handleYesClick = () => {
        setTitle("YAY! Happy Valentine's day!")
        setAccepted(true)
    }
    const handleMouseHover = () => {
        if (escapeCount < 2) {
            moveRandomly();
            setEscapeCount(c => c + 1);
            return; // stop actual click logic
        }

        // Reset counter after successful click
        setEscapeCount(0);

    }
    return (
        <div className="bg-[url('assets/images/three_delicate_and_precious_pink_roses.gif')] bg-center h-screen w-full flex justify-center items-center">

            <div
                ref={cardRef}
                className="w-1/3 bg-[#ffe5ea] rounded-2xl h-1/2 flex justify-center text-center flex-col p-6 relative overflow-hidden"
            >

                {/* TITLE */}
                <h1 className="text-4xl">
                    {title}
                </h1>

                {/* MESSAGE */}
                <p className="p-2 text-2xl font-extrabold">
                    {accepted ? "I love you so much ❤" : messages[msgIndex]}
                </p>

                {accepted && (
                    <div className= "bg-[url('assets/images/yesMessage.gif')] h-2/3 bg-no-repeat bg-center ">

                    </div>
                )}
                {/* BUTTON ROW */}
                {!accepted && (
                    <>
                        <div
                            className="h-2/3 bg-no-repeat bg-center bg-contain"
                            style={{ backgroundImage: `url(${images[imageIndex]})` }}
                        ></div>
                        {/* BEFORE FINAL: show the normal row with YES (+ NO/placeholder) */}
                        {!isFinal && (
                            <div className="flex justify-center gap-6 mt-10 relative w-full">
                                <button
                                    onClick={handleYesClick}
                                    className="py-3 bg-green-500 rounded-full text-white font-extrabold shadow-black shadow-sm transition-all duration-200 px-8"
                                    style={{ transform: `scale(${yesScale})` }}
                                >
                                    Yes
                                </button>

                                {!noPos ? (
                                    <button
                                        ref={noRef}
                                        onClick={handleNoClick}
                                        onMouseEnter={handleMouseHover}
                                        className="px-8 py-3 bg-red-500 rounded-full text-white font-extrabold shadow-black shadow-sm transition-all duration-300 ease-in-out"
                                    >
                                        No
                                    </button>
                                ) : (
                                    <div className="px-8 py-3 opacity-0 pointer-events-none select-none">
                                        No
                                    </div>
                                )}
                            </div>
                        )}

                        {/* MOVING NO (only before final) */}
                        {!isFinal && noPos && (
                            <button
                                ref={noRef}
                                onClick={handleNoClick}
                                onMouseEnter={handleMouseHover}
                                className="px-8 py-3 bg-red-500 rounded-full text-white font-extrabold shadow-black shadow-sm transition-all duration-300 ease-in-out"
                                style={{
                                    position: "absolute",
                                    left: noPos.left,
                                    top: noPos.top,
                                }}
                            >
                                No
                            </button>
                        )}

                        {/* FINAL: show ONLY the bottom full-width YES */}
                        {isFinal && (
                            <div className="absolute bottom-6 left-6 right-6">
                                <button
                                    onClick={handleYesClick}
                                    className="w-full py-4 bg-green-500 rounded-2xl text-white font-extrabold shadow-black shadow-sm"
                                >
                                    Yes
                                </button>
                            </div>
                        )}
                    </>
                )}

            </div>
        </div>
    );
}

export default App;