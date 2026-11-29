import { ArrowRight, Bell, Inbox } from "lucide-react";

const examples = [
  { subject: "Project brief ready for review", category: "Needs action", action: "Review and share feedback" },
  { subject: "Team sync moved to Friday", category: "Meeting update", action: "Set a reminder for Friday" },
];

export default function InboxPreview() {
  return (
    <figure className="inbox-preview">
      <figcaption>
        <span><Inbox size={17} aria-hidden="true" /> Inbox Assistant</span>
        <span className="inbox-preview-sample">Sample workflow</span>
      </figcaption>
      <ul>
        {examples.map(({ subject, category, action }) => (
          <li key={subject}>
            <div>
              <p className="inbox-preview-category">{category}</p>
              <p>{subject}</p>
            </div>
            <ArrowRight className="inbox-preview-arrow" size={16} aria-hidden="true" />
            <p className="inbox-preview-action"><Bell size={14} aria-hidden="true" />{action}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}
