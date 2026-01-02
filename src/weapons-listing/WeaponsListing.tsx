
import { WeaponCard } from "../weapon-card/WeaponCard";

let apiResponse: Response;//represents the http response

let weaponArray: any = []

let weaponCardList: any = []


apiResponse = await fetch("https://valorant-api.com/v1/weapons");

weaponArray = await apiResponse.json();

weaponArray = weaponArray.data;//get all the weapons including their skins

export default function WeaponsListing() {

    weaponCardList = weaponArray.map((weapon: any) => 
        <WeaponCard  key={weapon.uuid} weapon={weapon}/>
    )

    return (
        <>
            <h1 className="mt-4 mb-12">Weapons</h1>
            <div className="flex flex-wrap justify-evenly items-end">
            {weaponCardList}
            </div>
        </>
    )
}

/*
this components fetch all the weapons from the API and list it using the 
component WeaponCard,cliking on a weapon redirects the user to weapon-info component, 
which gives individual data about the weapon
 */