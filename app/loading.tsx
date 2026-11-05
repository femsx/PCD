export default function Loading() {
  return (
    <div className="bg-pcd-purple-dark min-h-[60vh] flex items-center justify-center" role="status" aria-label="Loading">
      <div className="w-10 h-10 border-2 border-pcd-purple-light border-t-pcd-yellow rounded-full animate-spin" />
    </div>
  );
}
