type ButtonProps = React.ComponentProps<"button">;

export default function Button({ children }: ButtonProps) {
    return (
        <button className="
            min-w-1/2
            bg-[#222]
            text-white
            border
            rounded
            font-sans
            text-base
            font-bold
            leading-6
            min-h-11
            px-5
            pt-2.25
            pb-2
            text-center
            select-none
            transition-opacity
            hover:bg-[#111]
            hover:border-0
            focus:opacity-75
            cursor-pointer
        ">
            <p>{children}</p>
        </button>
    )
}