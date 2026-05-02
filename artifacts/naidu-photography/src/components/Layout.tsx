import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const whatsappUrl = "https://wa.me/919502004542?text=Hi%2C%20I%20found%20your%20website%20and%20I'm%20interested%20in%20your%20photography%20services!";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg shadow-green-900/40 hover:scale-110 active:scale-95 transition-transform duration-200"
        style={{ backgroundColor: "#25D366" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-8 h-8"
          fill="white"
        >
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.736 5.477 2.027 7.788L0 32l8.424-2.009A15.942 15.942 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.275 13.275 0 01-6.768-1.85l-.485-.29-5.003 1.194 1.216-4.874-.317-.5A13.26 13.26 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.891c-.398-.199-2.355-1.162-2.72-1.295-.365-.133-.631-.199-.897.2-.266.398-1.03 1.295-1.263 1.56-.232.265-.465.299-.863.1-.398-.2-1.682-.62-3.203-1.978-1.184-1.056-1.983-2.361-2.215-2.759-.232-.398-.025-.613.175-.811.18-.178.398-.465.597-.697.2-.232.266-.398.399-.664.132-.265.066-.498-.034-.697-.1-.2-.897-2.162-1.23-2.96-.323-.778-.651-.672-.897-.685l-.764-.013c-.266 0-.697.1-1.063.498-.365.398-1.395 1.362-1.395 3.324s1.429 3.854 1.628 4.12c.2.265 2.812 4.292 6.813 6.019.952.411 1.695.657 2.274.84.955.304 1.824.261 2.511.159.766-.115 2.355-.963 2.688-1.893.332-.93.332-1.727.232-1.893-.1-.166-.365-.265-.763-.464z" />
        </svg>

        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-40"
          style={{ backgroundColor: "#25D366" }}
        />
      </a>
    </div>
  );
}
