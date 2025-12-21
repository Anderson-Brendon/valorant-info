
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
            <h1>Weapon listing</h1>
            {weaponCardList}
        </>
    )
}

/*
this components fetch all the weapons from the API and list it using the 
component WeaponCard with pagination,
cliking on a weapon redirects the user to weapon-info component, 
which gives individual data about the weapon
 */

/*2 properties one have the entire list of skins/weapons etc the other one receives
the current pagination list, the onclick event calls the usestate which
calls the function to modify the current pagination on exibition
  */