"use client";
import { useParams } from "next/navigation";
import CHATwholePage from "@/component/ModelCHAT/Chatpage";


export default function Page() {

  const params = useParams<{ modelId: string }>();
  
  return <CHATwholePage ModelId={params.modelId} />;
}
