/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Button (Common.UI.Button): a clickable toolbar button with an optional
 * icon, caption, tooltip and shortcut-hint badge.
 *
 * Mirrors apps/common/main/lib/component/Button.js; only the options read
 * by the typed call sites are listed (the component accepts many more).
 */

/** Options of Common.UI.Button as used by the checked call sites. */
interface UIButtonOptions {
    /** Element id of the button; a unique id is generated when omitted. */
    id?: string;
    /** Extra CSS class(es) applied to the button root. */
    cls?: string;
    /** CSS class selecting the icon shown on the button. */
    iconCls?: string;
    /** Text label displayed on the button. */
    caption?: string;
    /** Tooltip text shown when hovering the button; false (the prototype default) disables it. */
    hint?: string | false;
    /** Where the tooltip is placed relative to the button (e.g. 'top'); defaults to 'cursor'. */
    hintAnchor?: string;
    /** Text of the small shortcut-hint badge shown on the button. */
    dataHint?: string;
    /** Side of the button the shortcut-hint badge is attached to. */
    dataHintDirection?: string;
}

/** A Common.UI.Button instance, beyond the BaseView surface. */
interface UIButton extends UIViewBase<UIButtonOptions> {
    /**
     * Builds the button markup and appends it to the given parent element.
     * @param parentEl - jQuery-wrapped element to render into (the implementation calls .html() on it)
     * @returns this button for chaining
     */
    render(parentEl?: JQuery): UIButton;
}
