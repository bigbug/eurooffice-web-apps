/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * BaseView (Common.UI.BaseView): the base class every Common.UI component
 * derives from. It extends a plain Backbone view with visibility helpers
 * (setVisible, isVisible, show, hide) and event suspension (suspendEvents,
 * resumeEvents); show/hide/fireEvent are wired to the application event bus
 * in core/application.js. The same source file defines Common.UI.Keys, the
 * key-code constants used by shortcut handling.
 *
 * Mirrors apps/common/main/lib/component/BaseView.js.
 */

/** Key-code constants (Common.UI.Keys) as defined in BaseView.js. */
interface UIKeys {
    BACKSPACE: 8;
    TAB: 9;
    RETURN: 13;
    SHIFT: 16;
    CTRL: 17;
    ALT: 18;
    ESC: 27;
    LEFT: 37;
    UP: 38;
    RIGHT: 39;
    DOWN: 40;
    DELETE: 46;
    HOME: 36;
    END: 35;
    SPACE: 32;
    PAGEUP: 33;
    PAGEDOWN: 34;
    INSERT: 45;
    ZERO: 48;
    EQUALITY_FF: 61;
    META: 91;
    NUM_ZERO: 96;
    NUM_PLUS: 107;
    NUM_MINUS: 109;
    F1: 112;
    F2: 113;
    F3: 114;
    F4: 115;
    F5: 116;
    F6: 117;
    F7: 118;
    F8: 119;
    F9: 120;
    F10: 121;
    F11: 122;
    F12: 123;
    MINUS_FF: 173;
    EQUALITY: 187;
    MINUS: 189;
}

/**
 * Instance surface of a BaseView-derived component. The TOptions parameter
 * types `options` once a component declares its own options shape; it
 * defaults to `any`, matching the runtime, which passes any options object
 * through.
 */
interface UIViewBase<TOptions = any> {
    /** Constructor options, merged over the component's prototype defaults. */
    options: TOptions;
    /** Root DOM element of the component. */
    el: HTMLElement;
    /** Root element wrapped in jQuery. */
    $el: JQuery;
    /** Whether the component's events are currently suspended. */
    isSuspendEvents: boolean;
    /** Merges the constructor options over the prototype defaults. */
    initialize(options?: any): void;
    /** Builds the component markup; returns this for chaining. */
    render(): UIViewBase;
    /** Removes the component's element from the DOM. */
    remove(): UIViewBase;
    /** Shows or hides the component; returns the (empty) result of show()/hide(). */
    setVisible(visible: boolean): void;
    /** Whether the component is currently visible. */
    isVisible(): boolean;
    /** Stops the component from reacting to events. */
    suspendEvents(): void;
    /** Re-enables event handling after suspendEvents(). */
    resumeEvents(): void;
    /** Shows the component and clears its `hidden` flag (event-bus wiring). */
    show(): void;
    /** Hides the component and sets its `hidden` flag (event-bus wiring). */
    hide(): void;
    /**
     * Registers a handler; `this` inside the handler is typed from the
     * context argument passed alongside it (Backbone passes that context as
     * `this` when invoking the handler).
     */
    on<T = any>(event: string, handler: (this: T, ...args: any[]) => void, context?: T): any;
    /** Unregisters previously registered handler(s). */
    off(event?: string, handler?: (...args: any[]) => void, context?: any): any;
    /** Fires an event on the component, passing any extra args to handlers. */
    trigger(event: string, ...args: any[]): any;
    /** Routed to Backbone.EventBus by the view alias (core/application.js). */
    fireEvent(event: string, args?: any[]): void;
}

/** Common.UI.BaseView constructor/class. */
interface UIBaseViewStatic {
    /** The shared BaseView prototype. */
    prototype: UIViewBase;
    /**
     * Creates a subclass from the given prototype object; staticProps becomes
     * class-level properties. Each component's prototype is checked against
     * its own module contract at the call site; the result of extend() itself
     * is untyped.
     */
    extend(proto: any, staticProps?: any): any;
}
