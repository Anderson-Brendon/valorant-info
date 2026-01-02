import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { Loader } from "../loader/Loader";

let weapon: any;

//request the weapon by id and return a list of objects
function getWeapon(id: string | undefined) {
    return fetch(`https://valorant-api.com/v1/weapons/${id}`)
        .then(response => response.json())
        .then((r) => r.data);
}

export function WeaponInfo() {

    const { uuid } = useParams();

    let [loading, setLoading] = useState(true);

    const [weapon, setWeapon] = useState({});

    //only called when uuid value changes
    useEffect(() => {
        console.log("use effect");
        getWeapon(uuid).then(r => setWeapon(r)).finally(() => {setLoading(false)});
    }, [uuid])

    if (loading) return (<Loader />)

    return (<section className="flex flex-col justify-evenly h-screen">
        <header>
            <h1>{weapon.displayName}</h1>
            <img src={weapon.displayIcon} />
            <p>Gun type: {weapon.shopData.categoryText}</p>
            <p>In game cost: {weapon.shopData.cost}</p>
        </header>
        <div>
            <h2>Weapon stats</h2>
            <p>Fire rate: {weapon.weaponStats.fireRate}</p>
            <p>Magazine size: {weapon.weaponStats.magazineSize}</p>
            <p>Fire mode: {weapon.weaponStats.fireMode ?? "Single mode only"}</p>
            <p>First bullet accuracy: {weapon.weaponStats.firstBulletAccuracy}</p>
        </div>
    </section>)
}

//show individual information about a weapon using route parameter

/*async function fetchWeapon(id: string | undefined) {
    await fetch(`https://valorant-api.com/v1/weapons/${id}`).then(response =>
        response.json().then(weaponObject => {
            console.log(weaponObject.data)
            return weaponObject.data;
        })
    );
} */

/**<header>
        <h1>{weapon.displayName}</h1>
        <img src={weapon.displayIcon} />
        <p>Gun type: {weapon.shopData.category}</p>
        <p>In game cost: {weapon.shopData.cost}</p>
    </header>
    <div>
        <h2>Weapon stats</h2>
        <p>Fire rate: {weapon.weaponStatus.fireRate}</p>
        <p>Magazine size: {weapon.weaponStatus.magazineSize}</p>
        <p>Fire mode: {weapon.weaponStatus.fireMode ?? "Single mode only"}</p>
        <p>First bullet accuracy: {weapon.weaponStatus.firstBulletAccuracy}</p>
        <p>Wall penetration: {weapon.weaponStatus.wallPenetration}</p>
    </div> */