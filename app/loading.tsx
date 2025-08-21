import { Skeleton } from "@/components/ui/skeleton";

export default function PageLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <Skeleton className="h-8 w-48 mb-4" />
      <Skeleton className="h-6 w-96 mb-2" />
      <Skeleton className="h-6 w-80 mb-2" />
      <Skeleton className="h-6 w-72" />
    </div>
  );
}
