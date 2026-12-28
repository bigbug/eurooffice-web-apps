/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Application-wide event bus (Common.NotificationCenter) in the style of
 * Backbone.Events: components subscribe to named events and publish them
 * across module boundaries.
 *
 * Mirrors apps/common/main/lib/core/NotificationCenter.js.
 */
interface CommonNotificationCenter {
    /**
     * Registers a handler; `this` inside the handler is typed from the
     * context argument passed alongside it (Backbone passes that context as
     * `this` when invoking the handler).
     */
    on<T = any>(event: string, handler: (this: T, ...args: any[]) => void, context?: T): void;
    /** Fires an event, passing any extra args to the registered handlers. */
    trigger(event: string, ...args: any[]): void;
}
