import Title from "./components/ui/Title";
import Text from "./components/ui/Text";
import Button from "./components/ui/Button";
import { GetImageListUseCase } from "@/src/application/use-case/GetImageListUseCase";
import { GetImageListRepository } from "@/src/infrastructure/repositories/GetImageListRepositorie";
import { useQuery } from '@tanstack/react-query'

export default async function Home() {
  const useCase = new GetImageListUseCase(new GetImageListRepository());
  const { data, error, isPending } = useQuery({
    queryKey: ["random", 1],
    queryFn: () => useCase.execute(1),
  });
  console.log("data ", data);
  const apod = await useCase.execute(1);
  const imgLink = data ? data[0].hdurl : "";
  const imgTitle = data ? data[0].title : "";


  return (
    <div
      className="relative flex flex-col items-center justify-center h-screen bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65)), url(${data})` }}
    >
      <div
        className={`relative flex flex-col items-center justify-start h-[55%] w-[95%] md:w-[25%] rounded-sm bg-black/30 border-2`}>
        <div className="absolute top-0 flex flex-col items-center justify-center h-[50%]">
          <Title>Nasa - APOD</Title>
          <Text>Api oficial da Nasa</Text>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 w-full">
          <Text>Veja como a APOD pode te surpreender hoje</Text>
          <Button>Explorar</Button>
        </div>
      </div>
      <div className="absolute bottom-2">
        <Text>{data ? data[0].title : ""}</Text>
      </div>
    </div>
  );
}
