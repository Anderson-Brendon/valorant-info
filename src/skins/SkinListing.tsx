import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { SkinCard } from "./SkinCard";
import { Loader } from "../loader/Loader";

//receives uuid from weapon to find skins
async function getSkinsFromWeapon(uuid: string | undefined) {
    let response: Response = await fetch(`https://valorant-api.com/v1/weapons/${uuid}`);
    let weaponsList: any = await response.json();
    weaponsList = weaponsList.data;
    return weaponsList.skins
}

let skins: any;



export function SkinListing() {
    const { uuid } = useParams();

    const [skinList, setSkinList] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSkinsFromWeapon(uuid).then(s => setSkinList(s)).finally(() => { setLoading(false) })
    }, [uuid])

    if (loading) return (<Loader />)

    skins = skinList.map((s: any) =>
        <SkinCard key={s.uuid} skin={s} />
    )

    return (<>
        <h1>skins listing</h1>
        <section>
            {skins}
        </section>
    </>
    )
}

//shows a list of skins from specific weapon