import { MuImage } from "@/components/layouts";

export function MuLoader() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <MuImage src="/assets/loader/muloader.webp" alt="Loader" width={400} height={225} />
    </div>
  );
}
