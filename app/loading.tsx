import Skeleton from "./components/Skeleton";
export default function Loading() {
    return (
        <div className="w-screen h-screen flex justify-center items-center">
            <Skeleton />
        </div>     
    )
}