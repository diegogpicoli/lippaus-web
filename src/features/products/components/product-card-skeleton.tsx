import { Skeleton } from "@/components/ui/skeleton";

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-3.5">
      <div className="flex items-start gap-3.5">
        <Skeleton className="size-16 shrink-0 rounded-md" />
        <div className="min-w-0 flex-1">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-1.5 h-4 w-3/5" />
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between">
        <Skeleton className="h-5 w-16 rounded-full" />
        <div className="flex items-center gap-1">
          <Skeleton className="size-7 rounded-md" />
          <Skeleton className="size-7 rounded-md" />
        </div>
      </div>
    </div>
  );
}
