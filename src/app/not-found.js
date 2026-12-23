import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] place-content-center justify-items-center py-20 text-center">
      <p className="font-serif text-7xl text-gold">404</p>
      <h1 className="mt-3 font-serif text-3xl">This road leads nowhere</h1>
      <p className="mt-2 mb-6 text-muted">The page may have moved. Let&apos;s get you back on the map.</p>
      <Button href="/" arrow>Back to home</Button>
    </div>
  );
}
