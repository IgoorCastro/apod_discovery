'use client'

import { Image } from "@/src/domain/entities/Image";
import { useEffect, useState } from "react";

export default function Page() {
    const [apodList, setApodList] = useState<Image[]>([]);
      const [error, setError] = useState(null);
      const fetchData = async () => {
        fetch("/api/apod")
          .then(data => data.json())
          .then(json => setApodList(json))
          .catch(er => setError(er));
      };
    
      useEffect(() => {
        fetchData();
      }, []);
    
      return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
          <div className="flex flex-col text-center">
            {apodList.map((item) => (
              <p key={item.title}>{item.title}</p>
            ))}
          </div>
        </div>
      );
}