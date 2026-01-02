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
        <section className="w-screen flex flex-col justify-center items-center sm:w-auto sm:h-auto">
            <h2>Level {currentIndex + 1}</h2>
            {currentIndex > 0 && (<button style={{backgroundColor: "green"}} className="bg-green-800 mt-12 mb-12" onClick={previousIndex}>Previous</button> )}
            {currentIndex < videosList.length - 1 &&
             (<button style={{backgroundColor: "green"}} className="mt-12 mb-12" onClick={nextIndex}>Next</button> )}
            <video className="md:w-4/5 lg:w-3/5 xl:w-[50%]" autoPlay={false} ref={videoRef} controls={true} src={videosList[currentIndex]}></video>
        </section>
    </>)
}