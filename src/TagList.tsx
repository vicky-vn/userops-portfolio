import { publicFileUrl } from './data/portfolio'

const marks: Record<string, string> = {
  Python: 'python', 'C#/.NET': 'dotnet', FastAPI: 'fastapi', Flask: 'flask', React: 'react',
  Postman: 'postman', cURL: 'curl', Grafana: 'grafana', Datadog: 'datadog', Jira: 'jira',
  PostgreSQL: 'postgresql', MongoDB: 'mongodb', Docker: 'docker', Git: 'git', Linux: 'linux',
  'Apache Airflow': 'apacheairflow',
}

export function TagList({ tags, label }: { tags: string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {tags.map((tag) => (
        <li
          key={tag}
          onPointerDown={(event) => {
            if (event.pointerType === 'touch') event.currentTarget.dataset.pressed = 'true'
          }}
          onLostPointerCapture={(event) => { delete event.currentTarget.dataset.pressed }}
        >
          {marks[tag] && (
            <img src={publicFileUrl(`skills/${marks[tag]}.svg`)} width={15} height={15} loading="lazy" alt="" />
          )}
          {tag}
        </li>
      ))}
    </ul>
  )
}
