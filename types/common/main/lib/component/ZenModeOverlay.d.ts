/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Zen mode overlay: the layer displayed over the editor while Zen mode is
 * active. It dims the surrounding UI and provides the exit button (plus an
 * optional one-time exit hint) that lets the user leave Zen mode.
 *
 * Mirrors the runtime module apps/common/main/lib/component/ZenModeOverlay.js.
 */
declare module "common/main/lib/component/ZenModeOverlay" {
    /** Options accepted by the overlay constructor. */
    export interface ZenModeOverlayOptions {
        /** Caption for the exit button; defaults to the localized textExitZenMode value. */
        exitButtonCaption?: string;
    }

    /** Runtime shape of the Zen mode overlay, including its private state. */
    export interface ZenModeOverlay {
        /** CSS class applied to the overlay root element ('zen-mode-overlay'). */
        className: string;
        /**
         * Initializes options, exit-hint state and preference, and the exit button.
         * @param options - optional overlay configuration, including the exit-button caption
         */
        initialize(options?: ZenModeOverlayOptions): void;
        /**
         * Builds the overlay markup and renders the exit button.
         * @returns this overlay instance for chaining
         */
        render(): ZenModeOverlay;
        /** Shows the overlay and, when enabled, creates and shows the exit hint. */
        show(): void;
        /** Hides the overlay and closes and clears any exit hint. */
        hide(): void;
        /**
         * Fires zenmode:exit so the controller can leave Zen mode.
         * @param e - click event that triggered the exit request
         */
        onExitClick(e?: any): void;

        // Runtime state, assigned in initialize().

        /** Normalized constructor options used to configure the exit button. */
        options?: ZenModeOverlayOptions;
        /** Exit button that requests Zen mode exit and anchors the exit hint. */
        exitButton?: UIButton;
        /** Exit-hint instance created by show(); cleared when the overlay hides. */
        _exitHint?: UISynchronizeTip;
        /** Whether show() may create the exit hint; false after "Don't show this message again" is selected. */
        _showExitHint?: boolean;
    }

    /**
     * Constructs the Zen mode overlay.
     * @param options - optional overlay configuration, including the exit-button caption
     * @returns the overlay instance
     */
    export const ZenModeOverlay: new (options?: ZenModeOverlayOptions) => ZenModeOverlay & UIViewBase<ZenModeOverlayOptions>;
}
