import { Skeleton } from "@/components/ui/skeleton";

export function ProductFormSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
      <div>
        <Skeleton className="mb-3 h-4 w-40" />
        <Skeleton className="h-8 w-44" />
        <Skeleton className="mt-2 h-4 w-80 max-w-full" />
      </div>

      <div className="flex max-w-2xl flex-col gap-5 rounded-lg border bg-card p-6">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-3 w-48" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
        </div>

        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-28 w-full rounded-lg" />
        </div>

        <Skeleton className="h-18 w-full rounded-lg" />

        <div className="flex justify-end gap-2 border-t pt-4">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-32" />
        </div>
      </div>
    </div>
  );
}
