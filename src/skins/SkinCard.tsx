import { Loader } from "../loader/Loader";
import { VideoCarousel } from "../video-carousel/VideoCarousel";
import { useRef, useState } from "react";

function weaponHasVideos(levels: any) {
    return levels[0].streamedVideo != null
}

function getListOfVideoLinks(skinLevels: any[]) {
    let videosList = [];

    for (let index = 0; index < skinLevels.length; index++) {
        videosList.push(skinLevels[index].streamedVideo);
    }

    return videosList;

}



export function SkinCard({ skin }: any) {

    const [isOpen, setIsOpen] = useState(false);

    let skinImg: any = useRef(null);

    return (
        <div className="w-50 sm:w-auto mb-12 rounded-lg">
            <p >{skin.displayName}</p>
            <img ref={skinImg} src={skin.displayIcon} />
            {weaponHasVideos(skin.levels) ? 
            <button className="mt-12 zoomAnimation" onClick={isOpen ? () => { setIsOpen(false) } : () => { setIsOpen(true) }}>Check levels</button> :
            <p className="mt-12">No levels available</p>
            }
            <dialog open={isOpen} className={`${isOpen ? "flex flex-col justify-center items-center" : ""} dialog-container fixed top-0 left-0 w-screen h-screen`}>
                <VideoCarousel isModalOpen={isOpen} videosList={getListOfVideoLinks(skin.levels)} />
                <button style={{backgroundColor: "red"}} className="bg-red-600 mt-4" onClick={() => { setIsOpen(false) }}>Close</ button>
            </dialog>
        </div>
    )
}