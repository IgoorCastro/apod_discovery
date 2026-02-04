type CardTextProps = React.ComponentProps<"p">;

export default function SubTitle({ children, ...rest }: CardTextProps) {
    return (
        <h4 {...rest}>
            { children }
        </h4>
    );
}