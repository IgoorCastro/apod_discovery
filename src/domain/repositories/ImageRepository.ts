import { Image } from "../entities/Image";

export interface ImageRepository {
    // retorna uma array de Image
    getImageList(leng?: number): Promise<Image[]>;
    getImage(): Promise<Image>;
}