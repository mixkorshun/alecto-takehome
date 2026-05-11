import { Stepper, StepperStep } from "@/components/ui/stepper";
import { Widget, WidgetContent } from "@/components/ui/widget";
import { getCaseStages } from "@/lib/domain/queries/get-case-stages";
import type { CaseStage, Status } from "@/types";

export interface CaseTimelineProps {
  currentStage: CaseStage;
  statusType: Status;
  className?: string;
}

export function CaseTimeline({
  currentStage,
  statusType,
  className,
}: CaseTimelineProps) {
  const stages = getCaseStages();
  const currentIdx = stages.findIndex(({ stage }) => stage === currentStage);

  return (
    <Widget className={className}>
      <WidgetContent>
        <Stepper>
          {stages.map(({ stage, details }, idx) => {
            return (
              <StepperStep
                key={stage}
                state={
                  idx < currentIdx
                    ? "done"
                    : idx > currentIdx
                      ? "todo"
                      : statusType === "action_required"
                        ? "action"
                        : "current"
                }
                title={details.label}
                description={details.description}
                isLast={idx === stages.length - 1}
              />
            );
          })}
        </Stepper>
      </WidgetContent>
    </Widget>
  );
}
