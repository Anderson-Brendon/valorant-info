import { Link } from "react-router";

export function WeaponCard({ weapon }) {
    return (<section className="w-50 sm:w-auto mb-12">
        <p>{weapon.displayName}</p>
        <div>
            <img src={weapon.displayIcon} />
            <p>Number of skins: {weapon.skins.length}</p>
            <div className="flex flex-col">
                <Link to={`/weapon-info/${weapon.uuid}`} className="link-color zoomAnimation bg-gray-900 text-white rounded-lg mb-4">
                    Details
                </Link>
                <Link className="link-color zoomAnimation bg-gray-900 text-white rounded-lg mb-4" to={`/weapon/skins/${weapon.uuid}`} state={weapon.displayName}>
                    Skins list
                </Link>
            </div>
        </div>
    </section>)
}