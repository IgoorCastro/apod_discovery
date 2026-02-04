type CardContentProps = React.ComponentProps<"div">;

export default function CardContent({ children }: CardContentProps) {
    return (
        <div className="flex w-full h-full">
            { children }
        </div>
    );
}