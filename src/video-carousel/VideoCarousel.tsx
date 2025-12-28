import { useEffect, useRef, useState } from "react"


export function VideoCarousel( {videosList, isModalOpen}:any ) {


    const [currentIndex, setCurrentIndex] = useState(0);

    const videoRef = useRef<HTMLVideoElement | null>(null);

    useEffect(() => {
        if(isModalOpen){
            videoRef.current.play();
        }else{
            videoRef.current.pause();
        }
    }, [isModalOpen, currentIndex])

    //if on highest position dont go above that
    function nextIndex() {
        if(currentIndex == videosList.length - 1){
            return;
        }else{
            setCurrentIndex(currentIndex + 1)
        }
    }

    //if on position 0 dont go below that
    function previousIndex() {
        if(currentIndex == 0){
            return;
        }else{
            setCurrentIndex(currentIndex - 1);
        }
    }

    return (<>
        <section>
            <h2>Level {currentIndex + 1}</h2>
            {currentIndex > 0 && (<button onClick={previousIndex}>Previous</button> )}
            {currentIndex < videosList.length - 1 && (<button onClick={nextIndex}>Next</button> )}
            <video autoPlay={false} ref={videoRef} controls={true} src={videosList[currentIndex]}></video>
        </section>
    </>)
}