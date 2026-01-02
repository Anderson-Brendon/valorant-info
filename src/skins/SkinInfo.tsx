import { useLocation } from "react-router"

function weaponHasVideos(levels: any) {
    return levels[0].streamedVideo != null
}


export function SkinInfo() {

    const location = useLocation();

    const skin = location.state;

    let levelNumber: number = 1;

    let levels: any;

    if (weaponHasVideos(skin.levels)) {
        levels = skin.levels.map((level: any ) => {
            return (
            <li key={level.uuid}>
                <h3>Level: {levelNumber++}</h3>
                <video controls src={level.streamedVideo} ></video>
            </li>)
        })
    } else {
        levels = <h2>No videos available :/</h2>
    }
    console.log(skin);
    console.log(skin.levels[0].streamedVideo)
    return (<>
        <h1>{skin.displayName}</h1>
        {skin.displayIcon ? <img src={skin.displayIcon} /> : <p>I'm sorry but not even the image is available here, not my fault</p>} 
        <div>
            <ol>
                {levels}
            </ol>
        </div>
    </>)
}