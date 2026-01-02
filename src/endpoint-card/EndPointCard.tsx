import { Link } from "react-router";

export function EndPointCard({ endPointInfo }) {
    return (
    <Link className="bg-black link-color flex justify-center flex-col content-center flex-wrap w-24" to="/weapons">
            <img className="mb-6" src={endPointInfo.imgSrc} />
            {endPointInfo.name}
    </Link>
    )
}