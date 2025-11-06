export default function Achievements() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Achievements</h1>
      
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-3">International Recognition</h2>
          <p className="text-muted-foreground">
            Recognized globally for outstanding contributions in various fields.
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-3">Published Works</h2>
          <p className="text-muted-foreground">
            Multiple publications and research papers in prestigious journals.
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-3">Awards & Honors</h2>
          <p className="text-muted-foreground">
            Recipient of numerous awards celebrating excellence and innovation.
          </p>
        </div>

        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-3">Leadership Roles</h2>
          <p className="text-muted-foreground">
            Led major initiatives and organizations towards success.
          </p>
        </div>
      </div>
    </div>
  );
}
