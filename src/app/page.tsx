import { CaseStatus } from "@/components/case-status";
import { CaseTimeline } from "@/components/case-timeline";
import { Chat } from "@/components/chat";
import { Container } from "@/components/ui/container";
import { displayAddress } from "@/lib/display";
import { getCaseProgress } from "@/lib/domain/queries/get-case-progress";
import { getCaseSummary } from "@/lib/domain/queries/get-case-summary";
import { getChatInitialState } from "@/lib/domain/queries/get-chat-initial-state";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [caseSummary, progress, chatInitialState] = await Promise.all([
    getCaseSummary(),
    getCaseProgress(),
    getChatInitialState(),
  ]);

  return (
    <div className="min-h-dvh md:h-dvh overflow-hidden flex flex-col bg-white py-4">
      <header className="pb-6">
        <Container className="flex flex-col md:flex-row md:items-start gap-4">
          <div className="grow space-y-1">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-stone-600">
              <span>Case</span>
              <span className="font-mono text-xs font-medium text-stone-700">
                {caseSummary.ref}
              </span>
            </div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-stone-900 md:text-4xl">
              {displayAddress(caseSummary.propertyAddress)}
            </h1>
          </div>

          <div className="shrink-0 md:text-right space-y-1">
            <div className="text-xs uppercase tracking-widest text-stone-600">
              Your conveyancer
            </div>
            <div className="space-y-0.5">
              <div className="text-sm font-medium leading-tight text-stone-900">
                {caseSummary.conveyancer.name}
              </div>
              <div className="text-xs leading-tight text-stone-600">
                {caseSummary.conveyancer.company}
              </div>
            </div>
          </div>
        </Container>
      </header>

      <main className="grow min-h-0 flex flex-col">
        <Container className="grow min-h-0 flex flex-col">
          <div className="min-h-0 flex-1 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-4 pr-1 lg:col-span-6 xl:col-span-4">
              <CaseStatus caseProgress={progress} />
              <CaseTimeline
                currentStage={progress.stage}
                statusType={progress.status}
              />
            </div>

            <div className="min-h-0 lg:col-span-6 xl:col-span-8">
              <Chat
                initialMessages={chatInitialState.initialMessages}
                suggestions={chatInitialState.suggestions}
              />
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}
