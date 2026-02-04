export default function Skeleton() {
    return (
        <div className={`relative flex justify-center items-center overflow-hidden h-14 aspect-square`}>
            <div className={`absolute inset-0 rounded-full border-4 border-black-300 border-t-blue-500 animate-spin `} />
        </div>
    );
}