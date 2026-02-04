import { Image } from "@/src/domain/entities/Image";
import { ImageRepository } from "@/src/domain/repositories/ImageRepository";

// https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&count=5
const API_KEY = "iMifiZufeZxaQMRChNaCC0uzhUnHGFZPpFsbOZ87";
const API_DEMOKEY = "iMifiZufeZxaQMRChNaCC0uzhUnHGFZPpFsbOZ87";
const API_URL = "https://api.nasa.gov/planetary/apod";

export class GetImageListRepository implements ImageRepository {

    // retorna um Array de Image
    async getImageList(leng: number = 5): Promise<Image[]> {
        console.log("~GetImageList(rep): iniciando fetch.."); // LOG
        const res = await fetch(`${API_URL}?api_key=${API_DEMOKEY}&count=${leng}`, { cache: "no-store" });
        if (!res.ok) {
            const text = await res.text(); // DRENA STREAM
            console.error("NASA ERROR:", text.slice(0, 200));
            throw new Error(`NASA API ERROR ${res.status}`);
        }

        const resJSON = await res.json();

        console.log("~GetImageList(rep): Numero de objetos recebidos: ", resJSON); // LOG

        const imageList: Image[] = resJSON.map((img: any) => new Image(img));

        return imageList;
    };

    // retorna um unico Image
    async getImage(): Promise<Image> {
        console.log("~getImage(rep): iniciando fetch.."); // LOG
        try {
            const res = await fetch(`${API_URL}?api_key=${API_KEY}`, { cache: 'no-store' });
            console.log("RES: ", res)
            if (!res.ok) throw new Error("Erro durante fetch!\n");
            const resJSON = await res.json();

            console.log("~getImage(rep): fetch finalizado"); // LOG

            const imageList: Image = resJSON;

            return imageList;
        } catch (er) {
            throw new Error("Erro getImage(res)");
        }
    }
}