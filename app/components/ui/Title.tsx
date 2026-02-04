type CardTextProps = React.ComponentProps<"p">;

export default function Title({ children, ...rest }: CardTextProps) {
    return (
        <h1 {...rest}>
            { children }
        </h1>
    );
}