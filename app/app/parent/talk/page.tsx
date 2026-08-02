import { PageHeader, Panel } from "@/components/app/PageChrome";
import { conversationPrompts } from "@/lib/demo/data";

export default function ParentTalkPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Talk prompts"
        body="Short conversation starters tied to what showed up in practice this week."
      />

      <div className="grid gap-3">
        {conversationPrompts.map((item) => (
          <Panel key={item.id} title={item.topic.toUpperCase()}>
            <p className="text-sm leading-[1.65] text-ink">{item.prompt}</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}
