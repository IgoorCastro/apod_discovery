// retorna uma imagem, monta-la em um container relativo
import Image, { ImageProps } from "next/image";

export default function CardImage({ src, alt, ...rest }: ImageProps) {
    return (
        <Image src={src} alt={alt} fill {...rest}  />
    );
}