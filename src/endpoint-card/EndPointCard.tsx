import { Link } from "react-router";

export function EndPointCard({ endPointInfo }) {
    return (<>
        <div className="flex justify-center flex-col content-center flex-wrap w-24">
            <img src={endPointInfo.imgSrc} />
            <Link to="/weapons">{endPointInfo.name}</Link>
        </div>
    </>)
}