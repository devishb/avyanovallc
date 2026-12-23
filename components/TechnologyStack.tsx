const technologies = [
  ["Java", "java/java-original.svg"],
  ["Spring", "spring/spring-original.svg"],
  ["React", "react/react-original.svg"],
  ["Angular", "angular/angular-original.svg"],
  ["Next.js", "nextjs/nextjs-original.svg"],
  ["TypeScript", "typescript/typescript-original.svg"],
  ["JavaScript", "javascript/javascript-original.svg"],
  ["Node.js", "nodejs/nodejs-original.svg"],
  ["Python & AI", "python/python-original.svg"],
  ["AWS", "https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg"],
  ["Microsoft Azure", "azure/azure-original.svg"],
  ["Google Cloud", "googlecloud/googlecloud-original.svg"],
  ["PostgreSQL", "postgresql/postgresql-original.svg"],
  ["Docker", "docker/docker-original.svg"],
  ["Kubernetes", "kubernetes/kubernetes-original.svg"],
  [".NET", "dotnetcore/dotnetcore-original.svg"],
  ["GitHub", "github/github-original.svg"],
  ["Grafana", "grafana/grafana-original.svg"],
] as const;

export default function TechnologyStack() {
  return (
    <section id="work" className="technology-section" aria-labelledby="technology-title">
      <div className="container">
        <div className="technology-heading">
          <div><p className="eyebrow">Research to production</p><h2 id="technology-title">Technologies We Use</h2></div>
          <p>Tools for product research, software engineering, cloud delivery, and production monitoring. We choose the stack to fit the project.</p>
        </div>
        <div className="technology-logo-grid" aria-label="Technology ecosystem">
          {technologies.map(([name, file]) => <div className="technology-logo-item" key={name}>
            <img className={name === "AWS" ? "technology-logo-aws" : undefined} src={file.startsWith("https://") ? file : `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/${file}`} alt={`${name} logo`} loading="lazy" />
            <span>{name}</span>
          </div>)}
        </div>
      </div>
    </section>
  );
}
