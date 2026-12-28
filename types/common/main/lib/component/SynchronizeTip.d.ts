/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * SynchronizeTip (Common.UI.SynchronizeTip): a small popup tip anchored to
 * a target element, with an optional header, link ("Don't show this message
 * again"), button ("Got it") and close icon. Used, among others, for the
 * Zen mode exit hint.
 *
 * Mirrors apps/common/main/lib/component/SynchronizeTip.js.
 */

/**
 * Where the tip is placed relative to its target: '<edge>' centers the tip
 * along that side of the target, '<edge>-<align>' shifts it to a corner, and
 * 'target' places the tip at the target's top-left corner (no arrow styling).
 */
type UISynchronizeTipPlacement =
    | 'target'
    | 'top' | 'top-left' | 'top-right'
    | 'bottom' | 'bottom-left' | 'bottom-right'
    | 'left' | 'left-top' | 'left-bottom'
    | 'right' | 'right-top' | 'right-bottom';

/**
 * Options of Common.UI.SynchronizeTip. All are optional: the component
 * declares defaults on its prototype, which the constructor options override.
 */
interface UISynchronizeTipOptions {
    /** Element the tip anchors to; defaults to the document body. */
    target?: JQuery | HTMLElement;
    /** Side of the target the tip appears on; defaults to 'right-bottom'. */
    placement?: UISynchronizeTipPlacement;
    /** Main tip text; defaults to the synchronization message. */
    text?: string;
    /** Label of the optional link; defaults to "Don't show this message again". */
    textLink?: string;
    /** Header line shown above the text; empty by default. */
    textHeader?: string;
    /** Label of the optional button; defaults to "Got it". */
    textButton?: string;
    /** Whether the link row is shown; defaults to true. */
    showLink?: boolean;
    /** Whether the button is shown; defaults to false. */
    showButton?: boolean;
    /** Whether the close icon is shown; defaults to true. */
    closable?: boolean;
    /** Extra CSS class(es) added to the tip root. */
    extCls?: string;
    /** Explicit position relative to the target, taking precedence over placement. */
    position?: {
        top?: number;
        left?: number;
        bottom?: number;
        right?: number;
    };
    /** Pixel shift applied to the computed position. */
    offset?: { x: number; y: number };
    /** Inline CSS applied to the tip root. */
    style?: string;
    /** Reposition the tip when the window is resized. */
    automove?: boolean;
}

/** A Common.UI.SynchronizeTip instance. */
interface UISynchronizeTip extends UIViewBase<UISynchronizeTipOptions> {
    /** Renders the tip if needed and shows it at its target. */
    show(): void;
    /** Hides the tip without removing it. */
    hide(): void;
    /** Removes the tip from the DOM. */
    close(): void;
}
