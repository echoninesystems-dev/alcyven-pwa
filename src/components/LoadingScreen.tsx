export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-bg flex flex-col items-center justify-center gap-4">
      <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin" />
      <span className="text-textSub text-sm tracking-widest uppercase">ALCYVEN</span>
    </div>
  );
}
