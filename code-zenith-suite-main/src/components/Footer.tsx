const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-accent/20">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Hariharan. Built with passion for quality.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
