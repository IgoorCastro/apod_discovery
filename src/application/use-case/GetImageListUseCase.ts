import { Image } from "@/src/domain/entities/Image";
import { ImageRepository } from "@/src/domain/repositories/ImageRepository";

export class GetImageListUseCase {
    private useGetImageList: ImageRepository;

    constructor(props: ImageRepository) {
        this.useGetImageList = props;
    }

    // leng: length do array
    async execute(leng: number) {
        console.log("~GetImageList(uc): execute"); // LOG
        const imgList: Image[] = await this.useGetImageList.getImageList(leng);

        // criando um array com as validações de todos os items
        const validations = imgList.map(img => img.validate());
        // verificando se algum index possui !.valid e mapeando esse item em um novo array
        const isValid = validations.filter(v => !v.valid).map(item => item);
        // caso algum falhe, retorne os invalidos
        if(isValid.length > 0) throw new Error("Item invalido");

        console.log("~GetImageList(uc): validação: ", isValid.length > 0 ? isValid : true); // LOG
        return imgList;
    }
}