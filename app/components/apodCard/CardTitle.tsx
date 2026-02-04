import Title from "../ui/Title";

type CardTextProps = React.ComponentProps<"h1">;

export default function CardTitle({ children }: CardTextProps) {
    return (
        <Title className="text-md">
            { children }
        </Title>
    );
}