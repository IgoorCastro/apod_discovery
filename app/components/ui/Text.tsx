type CardTextProps = React.ComponentProps<"p">;

export default function Text({ children, ...rest }: CardTextProps) {
    return (
        <p {...rest}>
            { children }
        </p>
    );
}