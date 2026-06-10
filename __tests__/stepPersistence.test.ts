// Regression tests for the LessonScreen step-persistence bug found by manual
// QA (completed steps lost after leaving and reopening a lesson).
//
// ROOT CAUSE (old code): toggleStep assigned the next steps array inside a
// useState updater and read it synchronously to AsyncStorage.setItem. React
// defers updaters, so whenever another state update was batched first (the
// step-modal close flow — the app's primary completion path), the persisted
// value was stale "[]" while the UI showed the step completed.
//
// FIX: functional state update + persistence as a useEffect reaction to the
// state change, gated on the loaded day so the mount-time "[]" can never
// overwrite stored progress before the initial read completes.
//
// These tests exercise the fixed pattern in a minimal harness (the logic
// shape of screens/LessonScreen.tsx) and assert storage always matches the
// UI state — exactly what the old pattern violated.

import React, { useState, useEffect, useCallback } from "react";
import TestRenderer, { act } from "react-test-renderer";

let savedValue: string | null = null;
let latestState: number[] = [];
let toggleStep: (id: number) => void;
let closeModalAndComplete: (id: number) => void;
let finishLoading: () => void;

const persist = async (value: string) => {
  savedValue = value; // stand-in for AsyncStorage.setItem
};

const CURRENT_DAY = 1;

function Harness({ startLoaded }: { startLoaded: boolean }) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [loadedStepsDay, setLoadedStepsDay] = useState<number | null>(
    startLoaded ? CURRENT_DAY : null,
  );
  const [, setModalVisible] = useState(true);

  latestState = completedSteps;
  finishLoading = () => setLoadedStepsDay(CURRENT_DAY);

  // Fixed toggleStep: pure functional update, no side effects in the updater.
  toggleStep = useCallback((stepId: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId],
    );
  }, []);

  // The app's primary completion flow: StepModal closes (its own setState in
  // the same batch), then the step is marked complete. This is the flow that
  // silently dropped the save under the old pattern.
  closeModalAndComplete = useCallback((stepId: number) => {
    setModalVisible(false);
    toggleStep(stepId);
  }, []);

  // Fixed persistence: react to state changes, gated on the loaded day.
  useEffect(() => {
    if (loadedStepsDay !== CURRENT_DAY) return;
    void persist(JSON.stringify(completedSteps));
  }, [completedSteps, loadedStepsDay]);

  return null;
}

const mount = async (startLoaded: boolean) => {
  savedValue = null;
  await act(async () => {
    TestRenderer.create(React.createElement(Harness, { startLoaded }));
  });
};

describe("LessonScreen step persistence (fixed pattern)", () => {
  it("persists the completed step through the modal-close flow (the QA bug)", async () => {
    await mount(true);

    await act(async () => {
      closeModalAndComplete(1);
    });

    expect(latestState).toEqual([1]);
    expect(savedValue).toBe(JSON.stringify(latestState)); // storage matches UI
  });

  it("persists all steps when several toggles land in one batch", async () => {
    await mount(true);

    await act(async () => {
      toggleStep(1);
      toggleStep(2);
      toggleStep(3);
    });

    expect(latestState).toEqual([1, 2, 3]);
    expect(savedValue).toBe(JSON.stringify(latestState));
  });

  it("persists un-toggling a step", async () => {
    await mount(true);

    await act(async () => {
      toggleStep(1);
      toggleStep(2);
    });
    await act(async () => {
      toggleStep(1);
    });

    expect(latestState).toEqual([2]);
    expect(savedValue).toBe(JSON.stringify(latestState));
  });

  it("never writes before the initial load completes (guard against clobbering stored progress)", async () => {
    await mount(false); // load still in flight

    expect(savedValue).toBeNull(); // mount-time [] was NOT persisted

    await act(async () => {
      finishLoading();
    });
    await act(async () => {
      toggleStep(1);
    });

    expect(latestState).toEqual([1]);
    expect(savedValue).toBe(JSON.stringify(latestState));
  });
});
