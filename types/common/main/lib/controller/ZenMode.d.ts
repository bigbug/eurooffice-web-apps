/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Zen mode controller: toggles the distraction-free Zen mode, which hides
 * the toolbars and rulers and shows the ZenModeOverlay. Zen mode is entered
 * from the View tab or its keyboard shortcut and left via the overlay's exit
 * button or Escape; the previous UI state is restored on exit.
 *
 * Mirrors the runtime module apps/common/main/lib/controller/ZenMode.js.
 */
declare module "common/main/lib/controller/ZenMode" {
    /** Editor API surface used by the Zen mode controller. */
    export interface ZenModeApi {
        /**
         * Gets the current ruler visibility so it can be restored after Zen mode.
         * @returns true when the rulers are visible, false otherwise
         */
        asc_GetViewRulers?(): boolean;
        /**
         * Shows or hides the rulers; used to hide them on enter and restore them on exit.
         * @param show - true to show the rulers, false to hide them
         */
        asc_SetViewRulers?(show: boolean): void;
    }

    /** Runtime shape of the Zen mode controller, including its private state. */
    export interface ZenModeController {
        /** Initializes state, event subscriptions, shortcut registration, and the Escape handler. */
        initialize(): void;
        /**
         * Supplies the editor API used to hide and restore ruler visibility.
         * @param api - editor API used for ruler visibility
         */
        setApi(api: ZenModeApi): void;

        /** Private single source of truth for the shortcut used by keymaster and the ViewTab hint. */
        _toggleShortcut: string;
        /**
         * Derives the keymaster binding from _toggleShortcut.
         * @returns keymaster key string(s), including Command and Ctrl variants on macOS
         */
        _getToggleShortcutKeys(): string;
        /**
         * Formats _toggleShortcut for display in the ViewTab button hint.
         * @returns the platform-formatted shortcut suffix
         */
        getToggleShortcutHint(): string;

        /** Creates, renders, and appends the overlay, and wires its exit event. */
        onLaunch(): void;
        /**
         * Routes a Zen mode request to enter() or exit().
         * @param active - true to enter, false to exit
         */
        _onZenModeRequest(active: boolean): void;
        /**
         * Handles the toggle shortcut unless a guard requires native browser handling.
         * @param e - native keydown event from keymaster (Common.util.Shortcuts)
         * @returns true to leave the event to the browser, false after handling it
         */
        _onToggleShortcut(e?: ZenModeKeyboardEvent): boolean;
        /** Enters Zen mode, hides rulers/toolbars, shows the overlay, and announces the change. */
        enter(): void;
        /** Exits Zen mode, restores saved settings, hides the overlay, and announces the change. */
        exit(): void;
        /**
         * Speaks the localized state-change message when ScreenReaderHelper is available.
         * @param active - true when entering, false when leaving
         */
        _announceScreenReader(active: boolean): void;
        /** Handles the overlay exit request and returns focus to the document. */
        _onOverlayExit(): void;
        /**
         * Handles document keydown while Zen mode is active, exiting on an unhandled Escape.
         * @param e - jQuery keydown event (document-level handler)
         */
        _onKeyDown(e: JQuery.TriggeredEvent): void;

        // Runtime state, assigned in initialize(). Empty states are undefined, never null.

        /** Whether Zen mode is currently active; initialized to false. */
        _isZenMode?: boolean;
        /** Overlay created in onLaunch(); undefined before the controller launches. */
        _overlay?: InstanceType<typeof import("common/main/lib/component/ZenModeOverlay").ZenModeOverlay>;
        /** Editor API supplied by setApi(); undefined until the editor provides it. */
        _api?: ZenModeApi;
        /** Ruler visibility saved on enter() and restored on exit(); undefined when no value is saved. */
        _rulersShownBeforeZenMode?: boolean;
        /** Previous 'de-hidden-rulers' value saved on enter() and restored on exit(). */
        _hiddenRulersSetting?: unknown;
    }

    /**
     * Constructs the Zen mode controller.
     * @returns the controller instance
     */
    export const ZenMode: new () => ZenModeController & BackboneControllerBase;
}
