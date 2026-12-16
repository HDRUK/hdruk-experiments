export const EXPERIMENT_EVENT = "hdruk-experiments:event";

export interface ExperimentEventDetail {
    event: string;
    target?: string;
}

export const emitExperimentEvent = (event: string, target?: string) => {
    window.dispatchEvent(
        new CustomEvent<ExperimentEventDetail>(EXPERIMENT_EVENT, {
            detail: { event, target },
        })
    );
};
