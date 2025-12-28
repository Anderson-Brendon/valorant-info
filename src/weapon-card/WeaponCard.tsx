import { Link } from "react-router";

export function WeaponCard({ weapon }) {
   return (<section >
        <p>{weapon.displayName}</p>
        <div>
            <img src={weapon.displayIcon} />
            <p>Number of skins: {weapon.skins.length}</p>
            <Link to={`/weapon-info/${weapon.uuid}`} >
                <p>Details</p>
            </Link>
            <Link to={`/weapon/skins/${weapon.uuid}`} >
                <p>Skins list</p>
            </Link>
        </div>
    </section>)
}