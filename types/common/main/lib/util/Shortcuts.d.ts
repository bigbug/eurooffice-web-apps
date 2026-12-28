/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * SPDX-FileCopyrightText: Euro-Office contributors
 */

/**
 * Keyboard shortcut manager (Common.util.Shortcuts): binds the editor's
 * shortcuts on top of the keymaster library.
 *
 * Mirrors apps/common/main/lib/util/Shortcuts.js.
 */
interface CommonUtilShortcuts {
    /**
     * Registers a set of shortcuts at once. Calling it without a config or
     * without shortcuts is a no-op (the implementation returns early).
     * @param config - the shortcut map and the methods it may reference
     */
    delegateShortcuts(config?: CommonUtilShortcutsConfig): void;
}

/** Configuration for CommonUtilShortcuts.delegateShortcuts. */
interface CommonUtilShortcutsConfig {
    /**
     * Maps keymaster binding strings ('ctrl+shift+z', optionally followed by
     * a scope) to their handlers. A value may also be the name of a method on
     * this same config object, which is then used as the handler.
     */
    shortcuts?: Record<string, ((...args: any[]) => any) | string>;
}
