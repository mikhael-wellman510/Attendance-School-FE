import Spinner from "@/modules/loader/Spinner";

export default function PageLoader() {
  return (
    <div className="flex h-full min-h-[400px] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <Spinner />

        <p className="text-sm text-muted-foreground">Loading page...</p>
      </div>
    </div>
  );
}
