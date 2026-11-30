export function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const isPrivacy = kind === "privacy"
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-display font-bold mb-6">{isPrivacy ? "Privacy Policy" : "Terms of Service"}</h1>
        <p className="mb-6 inline-block rounded border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-mono text-primary">Prototype page, not a legal document.</p>
        {isPrivacy ? (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>This website is a front-end prototype. It has no accounts, no database and no server of its own, so the forms on it do not send or store anything.</p>
            <p>The Hire and Connect buttons open WhatsApp in a new tab. What you send there is handled by WhatsApp, not by this site.</p>
            <p>A real launch would need a full privacy policy written for the actual service.</p>
          </div>
        ) : (
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>This prototype is shown for demonstration. Developer names, ratings, prices and availability are sample data and do not describe real people or offers.</p>
            <p>Template previews are simple illustrations. The code snippets are short examples, not complete products.</p>
            <p>A real launch would need full terms written for the actual service.</p>
          </div>
        )}
      </div>
    </div>
  )
}
