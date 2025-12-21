import { EndPointCard } from '../endpoint-card/EndPointCard';

let endPointsList = [
    { name: "Weapons", description: "Data about available in-game guns", imgSrc: "/icons/rifle.png", route:"" },
    { name: "Skins", description: "Check info about weapon skin", imgSrc: "/icons/rifle.png", route: "" }
]

let endPointcards = endPointsList.map(e =>
    <EndPointCard key={e.name} endPointInfo={e} />
)

export function Home() {

    return (<>
        <header>
            <h1>Valorant info</h1>
        </header>
        <section className='flex flex-col justify-center m-12'>
            {endPointcards}
        </section>
    </>)
}

//<EndPointCard endPointInfo={endPointsList[0]} />