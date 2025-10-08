export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-6 text-sm text-muted-foreground flex flex-col md:flex-row items-center justify-between gap-3">
        <p>
          © {new Date().getFullYear()} National Disaster Management Authority (NDMA), India
        </p>
        <p className="text-xs">
          Disaster360 • Secure • DPDPA-aligned • Real-time Monitoring
        </p>
      </div>
    </footer>
  );
}
