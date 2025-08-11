import Image, { type ImageProps } from "next/image";
import prismaClient from '@repo/db/db'




export default async function Home() {
  const user=await prismaClient.user.findMany();

  return (
    <div>
      {user.map((e)=>(e.username))}
    </div>
  );
}
