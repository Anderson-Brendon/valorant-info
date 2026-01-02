import { EndPointCard } from '../endpoint-card/EndPointCard';

let endPointsList = [
    { name: "Weapons and Skins", description: "Data about available in-game guns", imgSrc: "/icons/rifle.png", route:"" }
    //{ name: "Bundles", description: "Check info about weapon skin", imgSrc: "/icons/rifle.png", route: "" },
    //{ name: "Agents", description: "Check info about weapon skin", imgSrc: "/icons/rifle.png", route: "" },
    //{ name: "Maps", description: "Check info about weapon skin", imgSrc: "/icons/rifle.png", route: "" },
    //{ name: "Buddies", description: "Check info about weapon skin", imgSrc: "/icons/rifle.png", route: "" },
]

let endPointcards = endPointsList.map(e =>
    <EndPointCard key={e.name} endPointInfo={e} />
)

export function Home() {

    return (<div className='grow w-full'>
        <header className='absolute mt-12 top-0 right-0 left-0'>
            <h1>Valorant info</h1>
        </header>
        <section className='flex justify-around m-12'>
            {endPointcards}
        </section>
    </div>)
}

//<EndPointCard endPointInfo={endPointsList[0]} />