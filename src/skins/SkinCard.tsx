import { VideoCarousel } from "../video-carousel/VideoCarousel";
import { useState } from "react";

function weaponHasVideos(levels: any) {
    return levels[0].streamedVideo != null
}

function getListOfVideoLinks(skinLevels: any[]){
    let videosList = [];

    for (let index = 0; index < skinLevels.length; index++) {
        videosList.push(skinLevels[index].streamedVideo);
    }

    return videosList;

}

export function SkinCard({ skin }: any) {

    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <div>
            <p >{skin.displayName}</p>
            <img src={skin.displayIcon} />
            {weaponHasVideos(skin.levels) ? <button onClick={ isOpen ? () => {setIsOpen(false)} : () => {setIsOpen(true)} }>Check levels</button> :
            <p>No video available</p>}
            <dialog open={isOpen} className="dialog-container">
                <VideoCarousel isModalOpen={isOpen} videosList={getListOfVideoLinks(skin.levels)} />
                <button onClick={() => {setIsOpen(false)}}>Close</ button>
            </dialog>
        </div>
    )
}